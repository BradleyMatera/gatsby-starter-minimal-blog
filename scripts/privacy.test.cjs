const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createHash } = require("node:crypto");
const check = require("./privacy.cjs");

test("blocks private records, renamed PDFs and stale links, not legitimate samples", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "privacy-"));
  t.after(() => fs.rmSync(root, { recursive: true }));
  const put = (name, data) => {
    const file = path.join(root, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, data);
  };
  put("product-samples/guide.pdf", "%PDF-");
  put("assets/cover.webp", "sample");
  assert.equal(check(root), 0);
  put("documents/education/scan.jpg", "sample");
  put("assets/DD-214.png", "sample");
  put("product-samples/resume.pdf", "%PDF-");
  put("assets/test.bin", "%PDF-");
  put("page-data/index.json", '"/documents/transcripts/example"');
  put("assets/transcript.jpeg", "sample");
  put("misc/unknown.docx", "sample");
  put("assets/cover-letter.txt", "sample");
  put("assets/photo.jpg", Buffer.from("45786966000049492a0008000000010025880400010000001a00000000000000", "hex"));
  assert.equal(check(root), 9);
  const hashes = new Set(["example@example.invalid", "2025550142"].map(v => createHash("sha256").update(v).digest("hex")));
  put("feed.xml", "Example@example.invalid");
  put("contact.html", "tel:+12025550142");
  assert.equal(check(root, hashes), 11);
});
