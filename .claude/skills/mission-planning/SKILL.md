---
name: mission-planning
description: Design, validate, upload, and exercise ArduPilot MAVLink missions through SITL-first workflows with coordinate, altitude, frame, and failsafe checks.
---

# Mission Planning

Treat a mission as safety-critical structured data. Validate it before upload and execute it in SITL before considering real hardware.

## Mission review

- Confirm vehicle type and supported command set.
- Identify every coordinate frame and altitude datum.
- Check latitude, longitude, altitude, acceptance radius, speed, and loiter units.
- Ensure takeoff and terminal behavior are explicit.
- Check geofence, rally, battery, RC/GCS loss, and navigation failsafes.
- Detect impossible ordering, discontinuities, duplicate sequence numbers, and unsafe terrain clearance.

## Protocol workflow

1. Download and archive the current mission when connected to real hardware.
2. Clear or replace missions only after explicit confirmation.
3. Follow the MAVLink mission handshake and require accepted acknowledgements.
4. Download the uploaded mission and compare structured items.
5. Run the complete mission in SITL, including abort and return-to-launch behavior.

Mission upload to real hardware and switching to an autonomous mode are separate confirmation-gated actions.
