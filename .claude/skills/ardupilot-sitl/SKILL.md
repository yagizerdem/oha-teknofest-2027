---
name: ardupilot-sitl
description: Run reproducible ArduPilot SITL scenarios, connect MAVProxy or pymavlink, isolate ports, and collect logs before touching real flight hardware.
---

# ArduPilot SITL

Reproduce every control, mission, and parameter workflow in SITL before using real hardware.

## Start a clean scenario

From the relevant vehicle directory or with a resolved `sim_vehicle.py` path:

```bash
sim_vehicle.py -v ArduCopter --console --map --wipe
```

Use `--wipe` only when resetting simulated state is intentional. For repeat runs, use unique instance numbers and ports to avoid collisions:

```bash
sim_vehicle.py -v ArduCopter -I1 --out=udp:127.0.0.1:14560
```

## Scenario discipline

1. Record vehicle, frame, home location, defaults file, instance, and output endpoints.
2. Wait for heartbeat and estimator readiness before sending commands.
3. Check mode and armability before arming.
4. Use bounded waits for altitude, waypoint, and landing conditions.
5. Always disarm or terminate SITL in cleanup.
6. Preserve `.tlog`, dataflash logs, parameters, and console output for failures.

## Safe progression

Run smoke tests in this order: boot, heartbeat, mode change, arm/disarm, takeoff/hold/land, then missions and injected failures. A SITL success is necessary but does not authorize equivalent real-hardware actions.
