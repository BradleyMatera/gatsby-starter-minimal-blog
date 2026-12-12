import * as React from "react";
import { Link } from "gatsby";
import { PROFILE } from "../../site/profile";
import { CURRENT_ROLE } from "../../site/experience";
import { PROJECTS, PROJECT_PAGES } from "../../site/projects";
import { SELLER_TRADE_NAME } from "../../site/legal/business-identity";
import { ShopifySpotlight } from "../shopify";
import { MarkGauge, MarkTerminal, MarkSwitchboard } from "../workshop/marks";
import FolioScene from "./FolioScene";
import FlowScene from "./FlowScene";
import "./portfolio.css";

const orders = [
  { ref: "A01", ordered: 48, shipped: 48 },
  { ref: "A02", ordered: 36, shipped: 24 },
  { ref: "A03", ordered: 12, shipped: 12 },
  { ref: "A04", ordered: 20, shipped: 0 },
];

const exceptions = orders.filter(row => row.ordered > row.shipped);
const selected = PROJECTS.filter(project => ["aws-metadata-workflow", "car-match", "projecthub"].includes(project.id));

function Report() {
  const [onlyOpen, setOnlyOpen] = React.useState(false);
  const rows = onlyOpen ? exceptions : orders;
  return (
    <section id="report" className="folio-report" aria-labelledby="report-title">
      <div>
        <span className="folio-label"><MarkGauge size={26} className="folio-mark" />Reporting / Synthetic data</span>
        <h2 id="report-title">Which orders still need attention?</h2>
        <p>Compare the quantity ordered with the quantity shipped. A partially filled order and an untouched one both need follow-up, but for different reasons.</p>
        <label><input type="checkbox" checked={onlyOpen} onChange={event => setOnlyOpen(event.target.checked)} /> Show unfilled orders only</label>
      </div>
      <div>
        <table>
          <caption aria-live="polite">Showing {rows.length} of {orders.length} sample orders</caption>
          <thead><tr>{["Order", "Ordered", "Shipped", "Open"].map(field => <th key={field} scope="col">{field}</th>)}</tr></thead>
          <tbody>{rows.map(row => (
            <tr key={row.ref}>
              <th scope="row">{row.ref}</th><td>{row.ordered}</td><td>{row.shipped}</td><td>{row.ordered - row.shipped}</td>
            </tr>
          ))}</tbody>
        </table>
        <details>
          <summary>See the equivalent SQL</summary>
          <pre>{`SELECT ref, ordered, shipped,\n       ordered - shipped AS open_qty\nFROM sample_orders\n${onlyOpen ? "WHERE ordered > shipped\n" : ""}ORDER BY ref;`}</pre>
        </details>
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <div className="folio">
      <section className="folio-intro" aria-labelledby="folio-name">
        <div>
          <span className="folio-label">Technology portfolio / Northern Illinois</span>
          <h1 id="folio-name">{PROFILE.name}</h1>
          <p className="folio-role">{PROFILE.headline}</p>
          <p className="direct-answer"><strong>Who is Bradley Matera?</strong> A web developer and {CURRENT_ROLE.title} in Durand, Illinois — building websites, tools, and cloud projects, and running {SELLER_TRADE_NAME}, a web studio serving small businesses in Northwest Illinois and Southern Wisconsin.</p>
          <p>I build websites, tools, and cloud projects. My background spans business operations, SQL and reporting, software development, AWS, and AI integrations. I currently work as an {CURRENT_ROLE.title} at {CURRENT_ROLE.org}.</p>
          <nav aria-label="Portfolio shortcuts">
            <Link to="/recruiter/">Experience and credentials</Link>
            <a href="#report">Try the sample report</a>
          </nav>
        </div>
        <figure>
          <img src="/brand/bradley-matera-portrait.webp" alt="Bradley Matera" width="320" height="320" />
          <figcaption>Durand, Illinois</figcaption>
        </figure>
      </section>
      <Report />
      <section aria-labelledby="folio-work">
        <span className="folio-label"><MarkTerminal size={26} className="folio-mark" />Selected builds</span>
        <h2 id="folio-work">Application and cloud projects</h2>
        <div className="folio-visuals">
          <figure className="folio-flow">
            <figcaption>Serverless metadata workflow</figcaption>
            <FlowScene>
              <svg viewBox="0 0 450 94" role="img" aria-label="An S3 upload triggers Lambda. Lambda stores the object's metadata in DynamoDB. Failed events go to SQS.">
                <g fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M14 12h36l-5 30H19zM16 18h32M204 41l11-23-4-7h8l13 30h-9l-5-13-6 13zM382 15v23c0 9 40 9 40 0V15M382 26c0 9 40 9 40 0" />
                  <ellipse cx="402" cy="15" rx="20" ry="7" />
                  <path d="M65 27h120l-7-6m7 6-7 6M252 27h112l-7-6m7 6-7 6" />
                  <path d="M273 27v54h39l-7-6m7 6-7 6" strokeDasharray="4 3" />
                </g>
                <g fill="currentColor" fontSize="14" textAnchor="middle">
                  <text x="32" y="63">S3</text><text x="218" y="63">Lambda</text><text x="402" y="63">DynamoDB</text>
                  <text x="375" y="86">SQS / failures</text>
                </g>
              </svg>
            </FlowScene>
          </figure>
          <figure className="folio-topo">
            <FolioScene />
            <figcaption>The workbench — live render of the workshop diorama (terminal, server stack, pendant)</figcaption>
          </figure>
        </div>
        {selected.map(project => (
          <Link key={project.id} to={`/projects/${PROJECT_PAGES[project.id]}/`} className="folio-entry">
            <strong>{project.name}</strong><span>{project.tagline}</span><span aria-hidden="true">↗</span>
          </Link>
        ))}
        <nav aria-label="More technical work"><Link to="/projects/">All projects</Link><Link to="/blog/?category=engineering">Technical writing</Link></nav>
      </section>
      <section aria-labelledby="folio-business">
        <span className="folio-label"><MarkSwitchboard size={26} className="folio-mark" />{SELLER_TRADE_NAME} / Business services</span>
        <h2 id="folio-business">Need a website for your business?</h2>
        <p>I also build and maintain websites for small businesses in Northwest Illinois and Southern Wisconsin.</p>
        <nav aria-label="Business services"><Link to="/for-business/">Website services and demos</Link><Link to="/pricing/">Pricing</Link><Link to="/store/">Digital store</Link></nav>
        <ShopifySpotlight context={{ path: "/", intent: "business-workspace", title: "Small-business workspace" }} placement="home-services" />
      </section>
    </div>
  );
}
