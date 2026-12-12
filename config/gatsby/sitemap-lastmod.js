const fs = require("fs");
const path = require("path");

// In-memory map is populated during page creation in gatsby-node (same
// process), then flushed to disk at onPostBootstrap. The gatsby-config bundle
// is compiled separately by Parcel, so consumers read the JSON file instead
// of sharing module state.
const outFile = () => path.join(process.cwd(), ".cache", "sitemap-lastmod.json");
const map = new Map();

exports.recordLastmod = (pagePath, isoDate) => {
  if (pagePath && isoDate) {
    map.set(pagePath, isoDate);
  }
};

exports.writeLastmodFile = () => {
  try {
    fs.mkdirSync(path.dirname(outFile()), { recursive: true });
    // Incremental builds only re-create changed pages, so merge with the
    // previous sidecar instead of overwriting it.
    let existing = {};
    try {
      existing = JSON.parse(fs.readFileSync(outFile(), "utf8"));
    } catch (e) {
      /* first build */
    }
    fs.writeFileSync(
      outFile(),
      JSON.stringify(Object.assign(existing, Object.fromEntries(map))),
    );
  } catch (e) {
    /* non-fatal: sitemap simply emits no lastmod */
  }
};

let cache = null;
exports.getLastmod = (pagePath) => {
  if (!cache) {
    try {
      cache = JSON.parse(fs.readFileSync(outFile(), "utf8"));
    } catch (e) {
      cache = {};
    }
  }
  return cache[pagePath] || null;
};
