const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const restricted = /(^|\/)(documents|private|private-records|resumes?|transcripts?|submission-ready)(\/|$)/i;
const records = /transcript|dd[\s_.-]*214|military.separation|diploma|r[eé]sum[eé]|cover.letter|personal.reference|interview.prep|medical.record|student.id|background.check|disability|benefit.letter/i;
const office = /\.(pdf|docx?|odt|rtf|xlsx?|pptx?)$/i;
const text = /\.(html?|js|mjs|css|json|xml|txt|md|svg|map|csv|webmanifest)$/i;
const hash = value => createHash("sha256").update(value).digest("hex");

function hasLocation(data) {
  const marker = data.indexOf("Exif\0\0");
  if (marker < 0) return false;
  const start = marker + 6;
  const little = data.toString("ascii", start, start + 2) === "II";
  const short = offset => little ? data.readUInt16LE(offset) : data.readUInt16BE(offset);
  const offset = little ? data.readUInt32LE(start + 4) : data.readUInt32BE(start + 4);
  const directory = start + offset;
  const entries = short(directory);
  for (let i = 0; i < entries; i++) {
    // GPSInfoIFDPointer in the primary TIFF directory.
    if (short(directory + 2 + 12 * i) === 0x8825) return true;
  }
  return false;
}

function check(root, hashes = new Set()) {
  let count = 0;
  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      const name = path.relative(root, file).split(path.sep).join("/");
      if (entry.isSymbolicLink() || restricted.test(name)) {
        count++;
        continue;
      }
      if (entry.isDirectory()) {
        visit(file);
        continue;
      }
      // Customer fulfillment is server-side. Public product samples live separately.
      const sample = name.startsWith("product-samples/");
      if (!entry.isFile() || (records.test(name) && !/\.(js|css|map)$/i.test(name)) ||
          (!sample && office.test(name))) {
        count++;
        continue;
      }
      const data = fs.readFileSync(file);
      if (/\.(jpe?g|webp|png)$/i.test(name) && hasLocation(data)) {
        count++;
        continue;
      }
      if (!sample && data.subarray(0, 5).toString() === "%PDF-") {
        count++;
        continue;
      }
      if (!text.test(name)) continue;
      const body = data.toString("utf8").replace(/%2f|\\u002f|\\\//gi, "/");
      if (/\/documents\/(?:resumes|education|transcripts)\/|data:application\/pdf;base64,/i.test(body)) count++;
      if (!hashes.size) continue;
      for (const match of body.matchAll(/[\w.+-]+@[\w.-]+\.[a-z]{2,}|\b(?:1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}\b/gi)) {
        const value = match[0].includes("@") ? match[0].toLowerCase() : match[0].replace(/\D/g, "").slice(-10);
        if (hashes.has(hash(value))) {
          count++;
          break;
        }
      }
    }
  }
  visit(root);
  return count;
}

if (require.main === module) {
  const hashes = new Set((process.env.PRIVACY_CONTACT_HASHES || "").split(",").filter(v => /^[a-f0-9]{64}$/.test(v)));
  try {
    if (process.env.CONTEXT === "production" && hashes.size < 2) throw Error();
    if (check(process.argv[2], hashes)) throw Error();
    console.log("Public asset privacy check passed.");
  } catch {
    console.error("Privacy validation failed. Check restricted assets and private build configuration locally.");
    process.exitCode = 1;
  }
}
module.exports = check;
