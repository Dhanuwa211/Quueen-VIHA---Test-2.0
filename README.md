# 👑 Queen VIHA - WhatsApp Bot

- **Owner:** Dhanka Shenak
- **Contact:** wa.me/94742967661 (0742967661)

Multi-user WhatsApp bot (Baileys). Users open the website, enter their number, get a pairing code, and link it in WhatsApp → their number runs Queen VIHA.

## Render ekata deploy kirima
1. Me folder eka GitHub repo ekakata upload karanna (`sessions/` & `node_modules/` upload karanna epa).
2. Render → **New +** → **Web Service** → repo eka select karanna.
3. Settings:
   - Runtime: **Node**
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Deploy. Ita passe Render dena URL ekata gihin number eka dala **Get Pairing Code** ottanna.

## Local run
```bash
npm install
npm start
# http://localhost:3000
```

## Commands (prefix `.`)
`.menu .alive .ping .runtime .owner .pair .joke .fact .dice .flip .say .groupinfo .tagall .jid`

## Config
`config.js` ekata gihin owner name / number / prefix wenas karanna puluwan.

## Note (Render Free plan)
Free plan eke disk eka temporary. Redeploy / restart unama `sessions/` folder eka delete wenawa, ethakota users la ayeth pair karanna wenawa. Eka nawathanna Render **Persistent Disk** (paid) eka `/opt/render/project/src/sessions` ekata mount karanna.
Free plan eka 15min idle unama sleep wenawa - UptimeRobot walin `/health` ping karanna.
