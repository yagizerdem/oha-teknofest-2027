---
name: flight-diagnostics
description: Diagnose ArduPilot startup, estimator, vibration, control, power, failsafe, MAVLink, SITL, and Gazebo faults from evidence without speculative tuning.
---

# Flight Diagnostics

Diagnose from logs and reproducible observations. Do not begin with parameter changes.

## Evidence bundle

Collect the vehicle and firmware version, board, frame, parameter file, dataflash log, telemetry log, console output, exact timeline, and expected versus observed behavior. Preserve originals.

## Triage order

1. Boot, watchdog, internal errors, and hardware health.
2. Power, brownout, and current/voltage consistency.
3. Sensor health, calibration, EKF innovations, lane switching, and origin.
4. Vibration, clipping, frame orientation, and mechanical coupling.
5. RC, GCS, battery, geofence, and estimator failsafes.
6. Mode transitions, command acknowledgements, and pilot/autopilot inputs.
7. Control tracking, motor saturation, and only then tuning.

## Reporting

Separate observed facts, hypotheses, evidence for and against each hypothesis, and the next discriminating test. Recommend one reversible change at a time. Re-run the same scenario and compare the same signals.

Never suggest disabling a failsafe merely to hide its trigger. Bench actuator tests require propellers removed, a restrained airframe, and explicit confirmation.
