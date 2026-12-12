import { PROFILE } from "../../src/site/profile";
import type { SiteMetadataShape } from "./types";

export const siteMetadata: SiteMetadataShape & Record<string, unknown> = {
  siteTitle: `Bradley Matera`,
  siteTitleAlt: `${PROFILE.name} — ${PROFILE.headline}`,
  siteHeadline: PROFILE.headline,
  siteUrl: `https://bradleymatera.dev`,
  siteDescription: PROFILE.description,
  siteImage: `/brand/matera-digital-social-1200x630.jpg`,
  siteLanguage: `en`,
  author: `@bradleymatera`,
};
