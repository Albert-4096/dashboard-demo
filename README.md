# 🔒 Privileged Insights Dashboard

A Palantir-style, personal SOC Dashboard.
Designed as a **professional, government-grade, SOC-style interface** that consolidates system telemetry, location intelligence, torrent stats, traffic analytics, and portfolio data into one **insight dashboard**.

**Treat this project as a work-in-progress and DO NOT use in production-ready scenarios!**

Live demo available at: https://dash-demo.alberyt.xyz/

---
## How to setup on your own environment

```bash
# Clone the repo locally
git clone https://github.com/Albert-4096/dashboard-demo.git

# Change the active directory
cd dashboard-demo

# Install npm dependencies & create the dist directory
npm i && npm run build

# Initiate the docker container (you only need to do this once)
docker compose up -d

# Whenever you want to restart the container and rebuild the dashboard, run
./restart.sh
```

---

## ✨ Features

- **Location Intelligence**
  Live geolocation, distance tracking, place timelines, and accuracy heatmaps.  
  _(Fallback: static map & mock data if no webhook or MapTiler key is available.)_

- **Torrent Panel**
  Real-time torrent stats: ratio, all-time UL/DL, disk usage, connection state.

- **Server Traffic**
  Request volumes, unique visitors, bandwidth consumption, heatmaps by hour & country.

- **Music Panel**
  Now playing, library stats, and play history.

- **System Health**
  Disk SMART monitoring, CPU load/temperature gauges, uptime, IP display.

- **Portfolio**
  Portfolio performance, cron jobs, and system insights. This panel has not yet been configured for webhook usage.

---

## 🗄️ Data Sources

The dashboard integrates with **n8n workflows** via simple JSON webhooks:

- Location
- Torrent (qBittorrent)
- Server Traffic
- Music
- Portfolio (not yet implemented)
- System Health

Webhooks are configured through environment variables (`.env`).
The following are required for real usage:
- `VITE_N8N_WEBHOOK_BASE={your-n8n-webhook-url-base}`
- `VITE_MAPTILER_KEY={your-api-key}`

The webhook should look something like this:
`https://your-n8n-instance.com/webhook/12345678-1234-1234-1234-123456789012`

You can create your own Maptiler API Key here: https://cloud.maptiler.com/account/keys/

If no webhook is reachable, the dashboard transparently falls back to **mock data**.

📂 Mock examples live in `src/data/mockData/`
These are also what visitors see by default.

---

## ⚠️ Notes

- Without valid webhooks or MapTiler API key, maps will not render and panels show mock data.
- This project is intended as both a **personal SOC interface** and a **portfolio demo**, showcasing the fusion of data, automation, and modern aesthetics.

---

## 📜 License

MIT © 2025 — Developed as part of a personal portfolio & automation project.

Made by [Albert Gabor](https://alberyt.xyz/).
