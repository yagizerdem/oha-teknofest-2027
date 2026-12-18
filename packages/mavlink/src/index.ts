import { connect } from "net";
import {
  MavLinkPacketSplitter,
  MavLinkPacketParser,
  MavLinkProtocolV2,
  send,
  common,
} from "node-mavlink";

// substitute 192.168.4.1 with the IP address of your module
const port = connect({ host: "localhost", port: 5761 });

port.on("connect", async () => {
  console.log("Connected!");

  const command = new common.CommandInt();
  command.targetSystem = 1;
  command.targetComponent = 1;
  command.command = common.MavCmd.DO_REPOSITION; // 192
  command.frame = common.MavFrame.GLOBAL_RELATIVE_ALT_INT; // 6

  command._param1 = -1; // Speed: default
  command._param2 = 1; // Switch to GUIDED mode
  command._param3 = 0; // Loiter radius
  command._param4 = NaN; // Yaw: keep current
  command._param5 = Math.round(-35.362227 * 1e7); // Latitude (degE7)
  command._param6 = Math.round(149.166 * 1e7); // Longitude (degE7)
  command._param7 = 20; // Altitude: 20 m (relative to home)

  await send(port, command, new MavLinkProtocolV2());

  await send(port, command, new MavLinkProtocolV2());
});
const reader = port
  .pipe(new MavLinkPacketSplitter())
  .pipe(new MavLinkPacketParser());

reader.on("data", (packet) => {
  console.log(packet);
});
