/** @jsx jsx */
// Gatsby theme shadow file: keep this path for the theme override,
// but treat src/features and src/site as the source of truth for real app code.
import { jsx } from "theme-ui";
import { HeadFC } from "gatsby";
import * as React from "react";
import Layout from "./layout";
import Seo from "./seo";
import Portfolio from "../../../features/home/Portfolio";
import { PROFILE } from "../../../site/profile";

export type MBHomepageProps = {
  posts: {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    description: string;
    timeToRead?: number;
    tags?: {
      name: string;
      slug: string;
    }[];
  }[];
};

const Homepage = () => <Layout className="portfolio-home"><Portfolio /></Layout>;

export default Homepage;

export const Head: HeadFC = () => (
  <Seo title={PROFILE.headline} description={PROFILE.description} pathname="/" />
);
