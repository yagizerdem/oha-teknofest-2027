---
name: ardupilot-direct
description: Work directly with ArduPilot source, waf builds, parameters, MAVLink, logs, and vehicle configuration without ROS. Use for ArduPilot development, configuration, builds, and direct flight-stack workflows.
---

# ArduPilot Direct

Use ArduPilot's native tools and MAVLink interfaces. Do not introduce ROS, ROS 2, MAVROS, DDS, or `ros_gz`.

## Establish context

1. Identify the vehicle target: Copter, Plane, Rover, Sub, or Tracker.
2. Locate the ArduPilot checkout and read its local contributor instructions.
3. Inspect the active branch, local changes, submodule state, Python environment, and compiler before changing anything.
4. Prefer repository-provided commands and upstream documentation over remembered command lines.

## Build workflow

Run commands from the ArduPilot repository root:

```bash
./waf configure --board sitl
./waf copter
```

For hardware, configure only after the exact board target is confirmed. Never infer a board from a retail product name.

## Parameter workflow

- Read current values before proposing changes.
- Explain units, valid ranges, dependencies, and reboot requirements.
- Keep a parameter backup before bulk changes.
- Apply the smallest coherent parameter set and record the before/after values.
- Never write parameters to real hardware without explicit confirmation in the current conversation.

## Safety boundary

Simulation builds, source inspection, log parsing, and read-only telemetry are safe to run. Firmware upload, parameter writes, arming, actuator tests, calibration, and motor output are hardware-affecting actions and require explicit confirmation. For bench work, require propellers removed and the vehicle restrained.
