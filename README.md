# voroa-healthcheck

Tiny, guaranteed-healthy Express app used to test Voroa (Coolify-backed) deploys end-to-end.

- Reads `PORT` from the environment (fallback `3000`)
- Listens on `0.0.0.0` so container health checks can reach it
- `GET /` → `Voroa healthcheck OK ✅`

## Run locally

```bash
npm install
npm start
```
