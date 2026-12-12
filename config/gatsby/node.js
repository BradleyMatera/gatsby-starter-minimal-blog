const ESLINT_PLUGIN_NAME = "ESLintWebpackPlugin";
const fs = require("fs");
const path = require("path");
const webpack = require("webpack");

let resolvedProjectHubVersion = null;

// Build-time cache-busting for the ProjectHub widget. We want the recruiter
// site to load the exact released ProjectHub.js, not a stale cached copy.
// Try to resolve the current ProjectHub master commit SHA from GitHub; fall
// back to an explicit env var set by the release process.
async function resolveProjectHubVersion() {
  const validate = (value) => {
    if (!/^[a-f0-9]{40}$/i.test(value)) {
      throw new Error('ProjectHub version must be a full 40-character commit SHA.');
    }
    return value.toLowerCase();
  };
  if (process.env.GATSBY_PROJECTHUB_VERSION !== undefined) {
    return validate(process.env.GATSBY_PROJECTHUB_VERSION);
  }
  const controller = new AbortController();
  let timer;
  try {
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => {
        controller.abort();
        reject(new Error('ProjectHub version resolution timed out.'));
      }, 8000);
    });
    return await Promise.race([
      (async () => {
        const res = await fetch('https://api.github.com/repos/BradleyMatera/ProjectHub/commits/master', {
          headers: { 'Accept': 'application/vnd.github.sha', 'User-Agent': 'gatsby-starter-minimal-blog build' },
          signal: controller.signal
        });
        if (!res.ok) throw new Error('ProjectHub SHA request failed.');
        return validate((await res.text()).trim());
      })(),
      deadline
    ]);
  } catch (error) {
    throw new Error('Could not resolve ProjectHub SHA; set GATSBY_PROJECTHUB_VERSION to the verified full release commit SHA.');
  } finally {
    clearTimeout(timer);
  }
}

exports.onPreInit = async () => {
  const version = await resolveProjectHubVersion();
  if (version) {
    resolvedProjectHubVersion = version;
    process.env.GATSBY_PROJECTHUB_VERSION = version;
    console.log('ProjectHub widget cache version:', version);
  }
};

exports.onCreateWebpackConfig = ({ actions, getConfig, stage }) => {
  const shouldFilterPlugin = [
    "develop",
    "develop-html",
    "build-javascript",
    "build-html",
  ].includes(stage);

  if (!shouldFilterPlugin) {
    return;
  }

  const config = getConfig();

  config.plugins = config.plugins.filter(
    (plugin) => plugin?.constructor?.name !== ESLINT_PLUGIN_NAME,
  );

  // Inject the resolved ProjectHub version into the client bundle so the
  // runtime script URL is pinned to the exact production widget SHA.
  if (resolvedProjectHubVersion) {
    const definePlugin = config.plugins.find(
      (plugin) => plugin?.constructor?.name === "DefinePlugin"
    );
    if (definePlugin && definePlugin.definitions) {
      definePlugin.definitions["process.env.GATSBY_PROJECTHUB_VERSION"] =
        JSON.stringify(resolvedProjectHubVersion);
    } else {
      config.plugins.push(
        new webpack.DefinePlugin({
          "process.env.GATSBY_PROJECTHUB_VERSION": JSON.stringify(
            resolvedProjectHubVersion
          ),
        })
      );
    }
  }

  actions.replaceWebpackConfig(config);
};

exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions;

  createTypes(`
    type SiteSiteMetadata {
      siteTitle: String
      siteTitleAlt: String
      siteHeadline: String
      siteUrl: String
      siteDescription: String
      siteImage: String
      siteLanguage: String
      author: String
    }
  `);
};

// Real content lastmod for the sitemap: git commit date of each page's source
// file (content pages and posts resolve their MDX via __contentFilePath; tag
// pages use the newest post date in that tag). Never a build date.
const { execSync } = require("child_process");
const { recordLastmod, writeLastmodFile } = require("./sitemap-lastmod");

const repoRoot = path.resolve(__dirname, "..", "..");
let _gitDates = null;
function gitDates() {
  if (_gitDates) return _gitDates;
  _gitDates = new Map();
  try {
    const out = execSync("git log --format=%cI --name-only", {
      cwd: repoRoot,
      maxBuffer: 128 * 1024 * 1024,
    }).toString("utf8");
    let cur = null;
    for (const raw of out.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (/^\d{4}-\d{2}-\d{2}T/.test(line)) {
        cur = line.slice(0, 10);
        continue;
      }
      if (cur && !_gitDates.has(line)) {
        _gitDates.set(line, cur);
      }
    }
  } catch (e) {
    // git unavailable (e.g. packaged build) — omit lastmod rather than emit
    // a synthetic build date.
  }
  return _gitDates;
}

const fileDate = (absPath) => {
  if (!absPath) return null;
  const rel = path.relative(repoRoot, absPath).split(path.sep).join("/");
  return gitDates().get(rel) || null;
};

let _postDates = null;
function postDates() {
  // Returns Map<tagSlug, latestPostDate> and the newest post date overall.
  if (_postDates) return _postDates;
  _postDates = { byTag: new Map(), latest: null };
  const postsDir = path.join(repoRoot, "content", "posts");
  if (!fs.existsSync(postsDir)) return _postDates;
  for (const dir of fs.readdirSync(postsDir)) {
    const mdx = path.join(postsDir, dir, "index.mdx");
    if (!fs.existsSync(mdx)) continue;
    const src = fs.readFileSync(mdx, "utf8");
    const dateM = src.match(/^date:\s*"?([0-9]{4}-[0-9]{2}-[0-9]{2})/m);
    const tagsM = src.match(/^tags:\s*\[(.*?)\]/m);
    if (!dateM) continue;
    const d = dateM[1];
    if (!_postDates.latest || _postDates.latest < d) _postDates.latest = d;
    if (tagsM) {
      for (const t of tagsM[1].match(/"([^"]+)"/g) || []) {
        const slug = t.slice(1, -1).toLowerCase().replace(/\s+/g, "-");
        if (!_postDates.byTag.get(slug) || _postDates.byTag.get(slug) < d) {
          _postDates.byTag.set(slug, d);
        }
      }
    }
  }
  return _postDates;
}

exports.onCreatePage = ({ page, actions }) => {
  const { createPage } = actions;

  let changed = false;
  if (page.path === "/store/") {
    page.matchPath = "/store/*";
    changed = true;
  }

  const comp = (page.component || "").split("?")[0];
  const contentMatch = (page.component || "").match(/__contentFilePath=([^?]+)$/);
  let lastmod = null;
  if (contentMatch) {
    lastmod = fileDate(contentMatch[1]);
  } else if (page.path === "/") {
    lastmod =
      [
        fileDate(comp),
        fileDate(
          path.join(repoRoot, "src", "@lekoarts", "gatsby-theme-minimal-blog", "texts", "hero.mdx"),
        ),
        fileDate(
          path.join(repoRoot, "src", "@lekoarts", "gatsby-theme-minimal-blog", "texts", "bottom.mdx"),
        ),
      ]
        .filter(Boolean)
        .sort()
        .pop() || null;
  } else if (page.path === "/blog/" || page.path === "/blog") {
    lastmod = postDates().latest;
  } else if (page.path.startsWith("/tags/")) {
    const tagSlug = page.context && page.context.slug;
    lastmod = (tagSlug && postDates().byTag.get(tagSlug)) || fileDate(comp);
  } else {
    lastmod = fileDate(comp);
  }
  if (lastmod) {
    recordLastmod(page.path, lastmod);
    page.context = Object.assign({}, page.context, { sitemapLastmod: lastmod });
    changed = true;
  }

  if (changed) {
    createPage(page);
  }
};

exports.onPostBootstrap = () => {
  writeLastmodFile();
};

// Post-build fix: ensure tag pages have correct canonical and meta description.
// This is a safety net in case Gatsby component shadowing doesn't work in CI.
exports.onPostBuild = ({ store }) => {
  const { program, site } = store.getState();
  const publicDir = program.directory
    ? path.join(program.directory, "public")
    : "public";
  const siteUrl = site?.siteMetadata?.siteUrl || "https://bradleymatera.dev";
  const defaultDesc =
    site?.siteMetadata?.siteDescription ||
    "Portfolio and case studies from Bradley Matera.";

  const tagsDir = path.join(publicDir, "tags");
  if (!fs.existsSync(tagsDir)) return;

  const tagDirs = fs
    .readdirSync(tagsDir)
    .filter((f) => fs.statSync(path.join(tagsDir, f)).isDirectory());

  tagDirs.forEach((tag) => {
    const htmlPath = path.join(tagsDir, tag, "index.html");
    if (!fs.existsSync(htmlPath)) return;
    let html = fs.readFileSync(htmlPath, "utf8");
    const canonical = `${siteUrl}/tags/${tag}/`;
    const tagName = tag.replace(/-/g, " ");
    const tagDisplay = tagName.charAt(0).toUpperCase() + tagName.slice(1);
    const description = `Articles tagged "${tagName}" on Bradley Matera's portfolio — web development, AI, cloud engineering, and career insights from Northwest Illinois.`;

    // Fix canonical
    html = html.replace(
      /<link rel="canonical" href="[^"]*"/g,
      `<link rel="canonical" href="${canonical}"`,
    );
    // Fix meta description
    html = html.replace(
      /<meta name="description" content="[^"]*"/g,
      `<meta name="description" content="${description.replace(/"/g, "&quot;")}"`,
    );
    // Fix og:url
    html = html.replace(
      /<meta property="og:url" content="[^"]*"/g,
      `<meta property="og:url" content="${canonical}"`,
    );
    // Fix twitter:url
    html = html.replace(
      /<meta name="twitter:url" content="[^"]*"/g,
      `<meta name="twitter:url" content="${canonical}"`,
    );

    // Inject a direct answer paragraph and structured content after the first <h1> for AEO
    const directAnswer = `<div class="direct-answer-block" style="max-width:720px;margin:1rem auto 2rem"><p class="direct-answer" style="font-size:1.05rem;line-height:1.6"><strong>What articles are tagged "${tagDisplay}"?</strong> This page lists all blog posts on Bradley Matera's portfolio tagged "${tagDisplay}" — covering ${tagName} topics with practical examples, code, and honest lessons learned from real projects.</p><h2 style="font-size:1.1rem;margin-top:1.5rem;margin-bottom:0.5rem">What you'll find in ${tagDisplay} articles</h2><ul style="list-style:disc;padding-left:1.5rem;line-height:1.8"><li>Practical code examples and project walkthroughs</li><li>Honest lessons learned from building and shipping real software</li><li>Step-by-step guides and checklists you can follow</li><li>Tool comparisons and recommendations from actual use</li></ul></div>`;
    if (html.includes('class="direct-answer"') === false) {
      html = html.replace(/(<h1[^>]*>.*?<\/h1>)/i, `$1${directAnswer}`);
    }

    fs.writeFileSync(htmlPath, html);
  });

  // Also fix the /tags/ index page
  const tagsIndexPath = path.join(tagsDir, "index.html");
  if (fs.existsSync(tagsIndexPath)) {
    let html = fs.readFileSync(tagsIndexPath, "utf8");
    const canonical = `${siteUrl}/tags/`;
    const description =
      "All topic tags from Bradley Matera's portfolio — explore articles by tag covering web development, AI, cloud engineering, React, AWS, DevOps, and more.";

    html = html.replace(
      /<link rel="canonical" href="[^"]*"/g,
      `<link rel="canonical" href="${canonical}"`,
    );
    html = html.replace(
      /<meta name="description" content="[^"]*"/g,
      `<meta name="description" content="${description.replace(/"/g, "&quot;")}"`,
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"/g,
      `<meta property="og:url" content="${canonical}"`,
    );
    html = html.replace(
      /<meta name="twitter:url" content="[^"]*"/g,
      `<meta name="twitter:url" content="${canonical}"`,
    );

    // Inject a direct answer paragraph and structured content after the first <h1> for AEO
    const tagsDirectAnswer = `<div class="direct-answer-block" style="max-width:720px;margin:1rem auto 2rem"><p class="direct-answer" style="font-size:1.05rem;line-height:1.6"><strong>What tags are on this blog?</strong> This page lists all topic tags from Bradley Matera's portfolio — browse articles by tag covering web development, AI, cloud engineering, React, AWS, DevOps, Docker, security, and more.</p><h2 style="font-size:1.1rem;margin-top:1.5rem;margin-bottom:0.5rem">Popular topics</h2><ul style="list-style:disc;padding-left:1.5rem;line-height:1.8"><li>Web development and front-end engineering</li><li>Cloud computing (AWS, Azure, GCP) and DevOps</li><li>AI projects and automation workflows</li><li>Career notes and learning strategies</li><li>Security, testing, and reliability practices</li></ul></div>`;
    if (html.includes('class="direct-answer"') === false) {
      html = html.replace(/(<h1[^>]*>.*?<\/h1>)/i, `$1${tagsDirectAnswer}`);
    }

    fs.writeFileSync(tagsIndexPath, html);
  }

};
