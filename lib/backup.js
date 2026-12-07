/* Sauvegarde chiffrée de la base (AES-256-GCM).
   La clé vient de DISCORD_CLIENT_SECRET : elle n'est jamais stockée avec la sauvegarde. */
const crypto = require("crypto");
const keyOf = secret => crypto.createHash("sha256").update("masterclass-backup:" + secret).digest();
function seal(obj, secret) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", keyOf(secret), iv);
  const body = Buffer.concat([c.update(JSON.stringify(obj), "utf8"), c.final()]);
  return Buffer.concat([Buffer.from("MCB1"), iv, c.getAuthTag(), body]);
}
function open(buf, secret) {
  if (buf.subarray(0, 4).toString() !== "MCB1") throw new Error("format de sauvegarde inconnu");
  const iv = buf.subarray(4, 16), tag = buf.subarray(16, 32), body = buf.subarray(32);
  const d = crypto.createDecipheriv("aes-256-gcm", keyOf(secret), iv); d.setAuthTag(tag);
  return JSON.parse(Buffer.concat([d.update(body), d.final()]).toString("utf8"));
}
module.exports = { seal, open };
