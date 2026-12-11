const config = require("../config");

const startedAt = Date.now();
const { BOT_NAME, OWNER_NAME, OWNER_NUMBER, PREFIX, FOOTER } = config;

const jokes = [
  "ඩොක්ටර්: ඔයාට නිදිමත ද? රෝගියා: නෑ සර්, මම ඉතින් ඔෆිස් එකේ වැඩ කරන්නේ 😴",
  "Teacher: 1+1 කීයද? Student: ඔයාගේ phone එකේ calculator බලන්න සර් 😂",
  "WiFi password අහපුවම හැමෝම පවුල් ගැන අහනවා වගේ 😅",
  "Exam එකට කලින් රෑ: 'හෙට පටන් ගන්නවා' - ඒ රෑම 12 යි 🤣",
];
const facts = [
  "මීයෙකුට ඇඟිලි 4ක් ඉදිරිපස පාදවල ඇති, පසුපස පාදවල 5ක් ඇත 🐭",
  "මී පැණි කවදාවත් නරක් වෙන්නේ නැහැ 🍯",
  "සාගර පතුලේ තවමත් අනාවරණය නොකළ ප්‍රදේශ බොහොමයක් තියෙනවා 🌊",
  "ඔක්ටෝපස් කෙනෙකුට හදවත් 3ක් තියෙනවා 🐙",
];

const pick = (a) => a[Math.floor(Math.random() * a.length)];

function runtime() {
  let s = Math.floor((Date.now() - startedAt) / 1000);
  const d = Math.floor(s / 86400); s %= 86400;
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60); s %= 60;
  return `${d}d ${h}h ${m}m ${s}s`;
}

const menuText = (pushName) => `╭━━━〔 👑 *${BOT_NAME}* 👑 〕━━━╮
┃ 👋 Hi ${pushName || "there"}!
┃ 👤 Owner : ${OWNER_NAME}
┃ ⚙️ Prefix : ${PREFIX}
┃ ⏱️ Runtime : ${runtime()}
╰━━━━━━━━━━━━━━━━━━━━━━╯

╭─「 📌 *MAIN* 」
│ ${PREFIX}menu  - මෙම මෙනුව
│ ${PREFIX}alive - බොට් ඇක්ටිව් ද?
│ ${PREFIX}ping  - වේගය බලන්න
│ ${PREFIX}runtime - ධාවන කාලය
│ ${PREFIX}owner - Owner contact
│ ${PREFIX}pair  - ඔයාගේම බොට් හදාගන්න
╰───────────────

╭─「 🎉 *FUN* 」
│ ${PREFIX}joke  - විහිළුවක්
│ ${PREFIX}fact  - රසවත් කරුණක්
│ ${PREFIX}dice  - දාදු කැටය
│ ${PREFIX}flip  - කාසියක් උඩ දාන්න
│ ${PREFIX}say <text> - ටෙක්ස්ට් repeat
╰───────────────

╭─「 👥 *GROUP* 」
│ ${PREFIX}groupinfo - ගෘප් විස්තර
│ ${PREFIX}tagall    - සියල්ලන්ව tag
│ ${PREFIX}jid       - Chat JID
╰───────────────

${FOOTER}`;

async function sendOwner(sock, jid, quoted) {
  const vcard =
    "BEGIN:VCARD\nVERSION:3.0\n" +
    `FN:${OWNER_NAME}\n` +
    `ORG:${BOT_NAME} Owner;\n` +
    `TEL;type=CELL;type=VOICE;waid=${OWNER_NUMBER}:+${OWNER_NUMBER}\n` +
    "END:VCARD";
  await sock.sendMessage(
    jid,
    { contacts: { displayName: OWNER_NAME, contacts: [{ vcard }] } },
    { quoted }
  );
  await sock.sendMessage(
    jid,
    {
      text: `👑 *${BOT_NAME} Owner*\n\n👤 Name : ${OWNER_NAME}\n📞 Number : +${OWNER_NUMBER}\n🔗 wa.me/${OWNER_NUMBER}\n\nබොට් එක ගැන ප්‍රශ්න තියෙනවා නම් Owner ව contact කරන්න.\n\n${FOOTER}`,
    },
    { quoted }
  );
}

function getText(msg) {
  const m = msg.message || {};
  return (
    m.conversation ||
    m.extendedTextMessage?.text ||
    m.imageMessage?.caption ||
    m.videoMessage?.caption ||
    m.ephemeralMessage?.message?.extendedTextMessage?.text ||
    m.ephemeralMessage?.message?.conversation ||
    ""
  );
}

async function handleMessage(sock, msg) {
  if (!msg.message || msg.key.remoteJid === "status@broadcast") return;

  const text = getText(msg).trim();
  if (!text.startsWith(PREFIX)) return;

  const jid = msg.key.remoteJid;
  const isGroup = jid.endsWith("@g.us");
  const [cmdRaw, ...args] = text.slice(PREFIX.length).trim().split(/\s+/);
  const cmd = (cmdRaw || "").toLowerCase();
  const arg = args.join(" ");
  const reply = (t) => sock.sendMessage(jid, { text: t }, { quoted: msg });

  try {
    switch (cmd) {
      case "menu":
      case "help":
      case "list":
        await reply(menuText(msg.pushName));
        break;

      case "alive":
        await reply(
          `👑 *${BOT_NAME}* is alive!\n\n⏱️ Runtime : ${runtime()}\n👤 Owner : ${OWNER_NAME}\n\n${PREFIX}menu ගහලා commands බලන්න.\n\n${FOOTER}`
        );
        break;

      case "ping": {
        const t = Date.now();
        const sent = await sock.sendMessage(jid, { text: "🏓 Pinging..." }, { quoted: msg });
        await sock.sendMessage(jid, { text: `🏓 Pong! ${Date.now() - t}ms`, edit: sent.key });
        break;
      }

      case "runtime":
      case "uptime":
        await reply(`⏱️ Runtime : ${runtime()}`);
        break;

      case "owner":
      case "creator":
      case "dev":
        await sendOwner(sock, jid, msg);
        break;

      case "pair":
      case "getbot":
      case "script":
        await reply(
          `🤖 *${BOT_NAME}* ඔයාගේම WhatsApp number එකට හදාගන්න ඕනේ නම්:\n\n` +
            `📞 Owner ව contact කරන්න (pair කරන ලින්ක් එක ඔහු දෙයි)\n👤 ${OWNER_NAME}\n🔗 wa.me/${OWNER_NUMBER}\n\n${FOOTER}`
        );
        break;

      case "joke":
        await reply(`😂 ${pick(jokes)}`);
        break;

      case "fact":
        await reply(`💡 ${pick(facts)}`);
        break;

      case "dice":
        await reply(`🎲 ඔයාට ලැබුනේ: *${1 + Math.floor(Math.random() * 6)}*`);
        break;

      case "flip":
        await reply(`🪙 ${Math.random() < 0.5 ? "Heads (සිරස)" : "Tails (අගය)"}`);
        break;

      case "say":
        if (!arg) return reply(`උදාහරණය: ${PREFIX}say Hello`);
        await reply(arg);
        break;

      case "jid":
        await reply(`🆔 ${jid}`);
        break;

      case "groupinfo": {
        if (!isGroup) return reply("❌ මෙය ගෘප් එකක පමණක් වැඩ කරයි.");
        const meta = await sock.groupMetadata(jid);
        await reply(
          `👥 *${meta.subject}*\n\n🆔 ${meta.id}\n👤 Members : ${meta.participants.length}\n📝 ${meta.desc || "No description"}`
        );
        break;
      }

      case "tagall": {
        if (!isGroup) return reply("❌ මෙය ගෘප් එකක පමණක් වැඩ කරයි.");
        const meta = await sock.groupMetadata(jid);
        const sender = msg.key.participant || msg.participant;
        const isAdmin = meta.participants.some(
          (p) => p.id === sender && (p.admin === "admin" || p.admin === "superadmin")
        );
        if (!isAdmin && !msg.key.fromMe) return reply("❌ Admin ලාට පමණක්.");
        const ids = meta.participants.map((p) => p.id);
        const body =
          `📢 *Tag All*\n${arg ? arg + "\n" : ""}\n` +
          ids.map((id) => `• @${id.split("@")[0]}`).join("\n");
        await sock.sendMessage(jid, { text: body, mentions: ids }, { quoted: msg });
        break;
      }

      default:
        break;
    }
  } catch (e) {
    console.error(`[handler:${cmd}]`, e.message);
  }
}

module.exports = { handleMessage };
