const express = require("express");
const path = require("path");
const config = require("./config");
const { createPairing, restoreAll, sockets } = require("./lib/session");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// very small per-IP rate limit for pairing
const hits = new Map();
function rateLimit(req, res, next) {
  const ip = req.headers["x-forwarded-for"]?.split(",")[0] || req.ip;
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (list.length >= 4) {
    return res.status(429).json({ ok: false, error: "ටිකක් ඉන්න, පස්සේ උත්සාහ කරන්න." });
  }
  list.push(now);
  hits.set(ip, list);
  next();
}

app.get("/api/info", (_req, res) => {
  res.json({
    bot: config.BOT_NAME,
    owner: config.OWNER_NAME,
    ownerNumber: config.OWNER_NUMBER,
    active: sockets.size,
  });
});

app.post("/api/pair", rateLimit, async (req, res) => {
  try {
    const { number, code } = await createPairing(req.body?.number);
    res.json({ ok: true, number, code });
  } catch (e) {
    res.status(400).json({ ok: false, error: e.message || "Error" });
  }
});

app.get("/health", (_req, res) => res.send("OK"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`👑 ${config.BOT_NAME} web server on :${PORT}`);
  restoreAll().catch((e) => console.error(e));
});

process.on("uncaughtException", (e) => console.error("uncaught:", e.message));
process.on("unhandledRejection", (e) => console.error("unhandled:", e?.message || e));
