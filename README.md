# ArduPilot Docker SITL

Docker-based ArduPilot SITL has been added to this project.

## Start SITL

```bash
docker compose up --build -d copter-1
```

To start all vehicles:

```bash
docker compose up --build -d
```

## QGroundControl connection

SITL containers expose a TCP endpoint. You can connect by adding a manual link in QGroundControl:

1. **QGroundControl → Application Settings → Comm Links**
2. Click **Add** to create a new connection
3. Type: **TCP**
4. Server: **127.0.0.1**
5. Port:
   - `5760` → `copter-1`
   - `5770` → `copter-2`
   - `5780` → `copter-3`
6. Click **Connect** on the link

## Stop

```bash
docker compose down
```
