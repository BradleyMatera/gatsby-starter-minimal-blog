import * as React from "react";
import { Link } from "gatsby";
import Seo from "./seo";
import Listing from "./listing";
import Layout from "./layout";
import "../../../styles/editorial.css";

type TagData = {
  allPost: {
    nodes: Array<{
      slug: string;
      title: string;
      date: string;
      excerpt: string;
      description: string;
      timeToRead?: number;
      tags?: Array<{ name: string; slug: string }>;
    }>;
  };
};

type TagPageContext = {
  slug: string;
  name: string;
  basePath?: string;
};

const isoDate = (d: string) => {
  const parts = d.split(".");
  return parts.length === 3 && parts[2].length === 4 ? `${parts[2]}-${parts[1]}-${parts[0]}` : d;
};
const yearOf = (d: string) => {
  const parts = d.split(".");
  return parts.length === 3 && parts[2].length === 4 ? parts[2] : d.slice(0, 4);
};
const displayDate = (d: string) => {
  const iso = isoDate(d);
  const parsed = new Date(`${iso}T00:00:00`);
  return Number.isNaN(parsed.getTime())
    ? d
    : parsed.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const Tag = ({ data, pageContext }: { data: TagData; pageContext: TagPageContext }) => {
  const { slug, name } = pageContext;
  const posts = data.allPost.nodes;
  const tagName = name || slug;
  const sortedPosts = posts;
  const mostRecent = sortedPosts[0];
  const oldest = sortedPosts[sortedPosts.length - 1];

  return (
    <Layout className="editorial-page editorial-library">
      <section className="tag-page">
        <nav aria-label="Breadcrumb">
          <Link to="/tags/">Tags</Link>
          <span>/</span>
          <span>{tagName}</span>
        </nav>

        <h1>
          Posts tagged &ldquo;{tagName}&rdquo;
        </h1>
        <p className="direct-answer">
          <strong>What is the {tagName} tag?</strong> The {tagName} tag collects {posts.length} {posts.length === 1 ? "article" : "articles"} from Bradley Matera&apos;s portfolio on {tagName}. Each piece is written from direct experience — real projects, debugging sessions, and documented fixes — with source links where claims can be checked.
        </p>
        <p>
          {posts.length} {posts.length === 1 ? "article" : "articles"} spanning {mostRecent && oldest ? `${yearOf(oldest.date)}–${yearOf(mostRecent.date)}` : ""}. Written by Bradley Matera, a web developer in Durand, Illinois, serving Northwest Illinois with website design, SEO, and full-stack development. Last updated {mostRecent ? displayDate(mostRecent.date) : "recently"}.
        </p>
        <h2>What you&apos;ll find in these articles</h2>
        <p>
          These {posts.length} {posts.length === 1 ? "article covers" : "articles cover"} {tagName} from a practical, hands-on perspective. Most pieces come out of real projects or problems I worked through — what was tried, what broke, and what finally worked. Code and commands are included where the topic calls for them.
        </p>
        <h2>Articles in this tag — compare dates and read times</h2>
        <p>
          The following {posts.length} {posts.length === 1 ? "article is" : "articles are"} tagged &ldquo;{tagName}&rdquo;:
        </p>
        <div className="tag-article-index" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--color-border, #e1e4e8)" }}>
                <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Article</th>
                <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Published</th>
                <th scope="col" style={{ textAlign: "left", padding: "0.75rem", fontWeight: 600 }}>Read time</th>
              </tr>
            </thead>
            <tbody>
              {sortedPosts.map((post) => (
                <tr key={post.slug} style={{ borderBottom: "1px solid var(--color-border, #e1e4e8)" }}>
                  <td style={{ padding: "0.75rem" }}><Link to={post.slug}>{post.title}</Link></td>
                  <td style={{ padding: "0.75rem" }}><time dateTime={isoDate(post.date)}>{displayDate(post.date)}</time></td>
                  <td style={{ padding: "0.75rem" }}>{typeof post.timeToRead === "number" ? `${post.timeToRead} min` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Listing posts={sortedPosts} showTags={false} />
        <h2>Key takeaways from these {posts.length} {posts.length === 1 ? "article" : "articles"}</h2>
        <ul>
          <li>Each {tagName} article comes from direct experience — building, debugging, or documenting real work. Source code and primary references are linked where available.</li>
          <li>Examples and commands reflect what ran in the actual project — not paraphrased tutorial code.</li>
          <li>Articles are dated so you can judge how current the details are.</li>
          <li>Author: <Link to="/about/">Bradley Matera</Link>, a web developer in Durand, Illinois. Questions or corrections? <Link to="/contact/">Contact me</Link> — I respond to reader questions.</li>
        </ul>
        <h2>Sources and editorial standard</h2>
        <p>
          Technical guidance on this site is checked against primary documentation before publishing, including{" "}
          <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" rel="noopener noreferrer">Google&apos;s Search Essentials (SEO starter guide)</a>,{" "}
          <a href="https://developer.mozilla.org/en-US/docs/Web" rel="noopener noreferrer">MDN Web Docs</a>, and{" "}
          <a href="https://www.w3.org/WAI/WCAG22/quickref/" rel="noopener noreferrer">the W3C WCAG 2.2 quick reference</a> where accessibility is discussed.
          Project code referenced in articles is on{" "}
          <a href="https://github.com/BradleyMatera" rel="noopener noreferrer">Bradley Matera&apos;s public GitHub</a> so claims can be verified against the repositories.
        </p>
        <h2>Explore related tags</h2>
        <p>
          Looking for more topics? Browse all <Link to="/tags/">tags</Link> or visit the <Link to="/blog/">blog index</Link> for the full archive.
        </p>
      </section>
    </Layout>
  );
};

export default Tag;

export const Head = ({ pageContext, data }: { pageContext: TagPageContext; data: TagData }) => {
  const { slug, name } = pageContext;
  const tagName = name || slug;
  const pathname = `/tags/${slug}/`;
  const postCount = data?.allPost?.nodes?.length || 0;
  const description = `${postCount} ${postCount === 1 ? "article" : "articles"} tagged "${tagName}" on Bradley Matera's portfolio — web development, AI, cloud engineering, and career insights from Northwest Illinois. Each article includes project examples, code snippets, and verification steps.`;
  const title = `Tag: ${tagName}`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: `https://bradleymatera.dev${pathname}`,
      isPartOf: {
        "@type": "WebSite",
        name: "Bradley Matera — Portfolio",
        url: "https://bradleymatera.dev",
      },
      author: {
        "@type": "Person",
        name: "Bradley Matera",
        url: "https://bradleymatera.dev/",
      },
      publisher: {
        "@type": "Person",
        name: "Bradley Matera",
        url: "https://bradleymatera.dev/",
      },
    },
  ];

  return (
    <Seo
      title={title}
      description={description}
      pathname={pathname}
      canonicalUrl={`https://bradleymatera.dev${pathname}`}
      breadcrumbs={[
        { name: "Tags", path: "/tags/" },
        { name: tagName, path: pathname },
      ]}
      structuredData={structuredData}
    />
  );
};
