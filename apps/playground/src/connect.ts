import {
  MavTCP,
  minimal,
  common,
  ardupilotmega,
  type MavLinkPacket,
  type MavLinkPacketRegistry,
} from "@oha/mavlink";

const host = process.env.SITL_HOST ?? "127.0.0.1";
const port = Number(process.env.SITL_PORT ?? 5762);

const gcsSystemId = 255;
const gcsComponentId = 190;
const globalPositionIntId = 33;

const registry: MavLinkPacketRegistry = {
  ...minimal.REGISTRY,
  ...common.REGISTRY,
  ...ardupilotmega.REGISTRY,
};

const copterModes: Record<number, string> = {
  0: "STABILIZE",
  2: "ALT_HOLD",
  3: "AUTO",
  4: "GUIDED",
  5: "LOITER",
  6: "RTL",
  9: "LAND",
};

const link = new MavTCP();
let vehicleSystemId: number | undefined;

async function sendGcsHeartbeat() {
  const heartbeat = new minimal.Heartbeat();
  heartbeat.type = minimal.MavType.GCS;
  heartbeat.autopilot = minimal.MavAutopilot.INVALID;
  heartbeat.baseMode = 0 as minimal.MavModeFlag;
  heartbeat.customMode = 0;
  heartbeat.systemStatus = minimal.MavState.ACTIVE;
  await link.send(heartbeat, gcsSystemId, gcsComponentId);
}

async function requestMessageInterval(targetSystem: number, messageId: number, hz: number) {
  const command = new common.CommandLong();
  command.targetSystem = targetSystem;
  command.targetComponent = 1;
  command.command = common.MavCmd.SET_MESSAGE_INTERVAL;
  command.confirmation = 0;
  command._param1 = messageId;
  command._param2 = 1_000_000 / hz;
  await link.send(command, gcsSystemId, gcsComponentId);
}

link.on("data", (packet: MavLinkPacket) => {
  const clazz = registry[packet.header.msgid];
  if (!clazz) return;
  const data = packet.protocol.data(packet.payload, clazz);

  if (data instanceof minimal.Heartbeat && data.type !== minimal.MavType.GCS) {
    const armed = (data.baseMode & minimal.MavModeFlag.SAFETY_ARMED) !== 0;
    const mode = copterModes[data.customMode] ?? `mode ${data.customMode}`;
    console.log(`HEARTBEAT sys=${packet.header.sysid} mode=${mode} armed=${armed}`);

    if (vehicleSystemId === undefined) {
      vehicleSystemId = packet.header.sysid;
      void requestMessageInterval(vehicleSystemId, globalPositionIntId, 2);
    }
  }

  if (data instanceof common.GlobalPositionInt) {
    const lat = data.lat / 1e7;
    const lon = data.lon / 1e7;
    const relativeAlt = data.relativeAlt / 1000;
    console.log(`POSITION lat=${lat.toFixed(7)} lon=${lon.toFixed(7)} alt=${relativeAlt.toFixed(2)} m`);
  }

  if (data instanceof common.StatusText) {
    console.log(`STATUSTEXT ${data.text}`);
  }
});

await link.start(host, port);
console.log(`Connected to ${host}:${port}`);

const heartbeatTimer = setInterval(() => void sendGcsHeartbeat(), 1000);

process.on("SIGINT", async () => {
  clearInterval(heartbeatTimer);
  await link.close();
  process.exit(0);
});
