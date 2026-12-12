/** @jsx jsx */
import { PROFILE } from "../../../site/profile"
import { PROJECTS, PROJECT_PAGES } from "../../../site/projects"
import type { HeadFC, PageProps } from "gatsby"
import { jsx, Heading } from "theme-ui"
import Layout from "./layout"
import Seo from "./seo"
import ReadingLayout from "../../../features/blog/components/ReadingLayout"
import "../../../styles/editorial.css"
import { buildProfessionalServiceSchema, buildProjectEntitySchema, serviceAreaDescription } from "../../../site/seo/local-seo"

export type MBPageProps = {
  page: {
    title: string
    slug: string
    excerpt: string
  } | null
}

const Page: React.FC<React.PropsWithChildren<PageProps<MBPageProps>>> = ({ data: { page }, children }) => {
  // Handle case where page data might be null
  if (!page) {
    return (
      <Layout>
        <Heading as="h1" variant="styles.h1">
          Page Not Found
        </Heading>
        <section className="u-page-content">{children}</section>
      </Layout>
    )
  }

  const pathname = page.slug.endsWith("/") ? page.slug : `${page.slug}/`
  const isProject = pathname.startsWith("/projects/") && pathname !== "/projects/"
  const isRole = pathname.startsWith("/roles/")
  const isAbout = pathname === "/about/"
  const isReadingPage = ["/support/", "/image-credits/"].includes(pathname)
  const isEditorial = isProject || isRole || isAbout || isReadingPage || ["/projects/", "/contributions/", "/open-source-contributions/"].includes(pathname)

  return (
    <Layout className={isEditorial ? `editorial-page ${isProject ? "editorial-case-study" : isRole ? "editorial-role" : isAbout ? "editorial-about" : isReadingPage ? "editorial-policy" : "editorial-portfolio"}` : undefined}>
      <header className={isEditorial ? "editorial-header" : undefined}>
        <Heading as="h1" variant="styles.h1">{page.title}</Heading>
      </header>
      {isEditorial && pathname !== "/projects/" ? (
        <ReadingLayout pageKey={pathname}>
          <section className="u-page-content">{children}</section>
        </ReadingLayout>
      ) : <section className="u-page-content">{children}</section>}
    </Layout>
  )
}

export default Page

export const Head: HeadFC<MBPageProps> = ({ data: { page } }) => {
  if (!page) {
    return <Seo title="Page Not Found" description="" />
  }

  const noindexPaths = new Set(["/contact/success", "/contact/success/"])
  const normalizedSlug = page.slug.endsWith("/") ? page.slug : `${page.slug}/`
  const pageOverrides: Record<
    string,
    {
      seoTitle?: string
      seoDescription: string
      breadcrumbs?: Array<{ name: string; path?: string; url?: string }>
      structuredData?: Record<string, unknown> | Record<string, unknown>[]
    }
  > = {
    "/about/": {
      seoTitle: "About Bradley Matera | Enterprise application support",
      seoDescription: PROFILE.description,
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "About", path: "/about/" }],
    },
    "/projects/": {
      seoTitle: "Software, cloud and AI projects",
      seoDescription: "Explore Bradley Matera's application development, cloud automation, AI and graphics projects with technical write-ups, source repositories and working demos.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Projects", path: "/projects/" }],
    },
    "/projects/aws-serverless-metadata-workflow/": {
      seoTitle: "AWS Serverless Metadata Workflow | Bradley Matera",
      seoDescription:
        "AWS serverless project write-up: S3 uploads trigger a tested Python Lambda that stores normalized metadata in DynamoDB with retries and monitoring.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "AWS Serverless Metadata Workflow", path: "/projects/aws-serverless-metadata-workflow/" },
      ],
    },
    "/projects/car-match/": {
      seoDescription:
        "Car-Match is a full-stack community MVP built with React, Express, and MongoDB — profiles, forums, events, and messaging with JWT auth, Docker support, and 100+ commits.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "Car-Match", path: "/projects/car-match/" },
      ],
      structuredData: buildProjectEntitySchema({
        path: "/projects/car-match/",
        name: "Car-Match",
        description:
          "Car-Match is a full-stack community web app by Bradley Matera — a React frontend on GitHub Pages with an Express API on Google Cloud Run, user profiles, forums, events, messaging, JWT auth, and optional MongoDB persistence.",
        sameAs: ["https://github.com/BradleyMatera/car-match", "https://bradleymatera.github.io/car-match/"],
      }),
    },
    "/projects/cheesemath/": {
      seoDescription:
        "CheeseMath is a calculator suite rebuilt in Next.js 16 — math tools, string manipulation, regex analysis, and card validation with TypeScript, Bun, and Framer Motion.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "CheeseMath", path: "/projects/cheesemath/" },
      ],
    },
    "/projects/ciris-ai/": {
      seoDescription:
        "CIRIS AI contributions — 10 pull requests to the CIRISNode Python backend, 7 merged, covering JWT authentication, API routes, deferral handling, and refactors.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "CIRIS AI Contributions", path: "/projects/ciris-ai/" },
      ],
    },
    "/projects/convo-ai/": {
      seoDescription:
        "Convo-AI is a local-first voice assistant built with faster-whisper, Ollama, and Coqui TTS — a FastAPI WebSocket server, React UI, RAG memory, and no cloud keys.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "Convo-AI", path: "/projects/convo-ai/" },
      ],
      structuredData: buildProjectEntitySchema({
        path: "/projects/convo-ai/",
        name: "Convo-AI",
        description:
          "Convo-AI is a local-first voice assistant by Bradley Matera built with faster-whisper, Ollama, and Coqui TTS — a FastAPI WebSocket server, React UI, and RAG memory with no cloud keys.",
        sameAs: ["https://github.com/BradleyMatera/Convo-Ai", "https://bradleymatera.github.io/Convo-Ai/"],
      }),
    },
    "/projects/interactive-pokedex/": {
      seoDescription:
        "Interactive Pokédex — a Next.js 16 static export that prerenders 151 Pokémon detail pages from PokéAPI, with client-side search, Tailwind v4, and NextUI.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "Interactive Pokédex", path: "/projects/interactive-pokedex/" },
      ],
    },
    "/projects/obj-parser/": {
      seoDescription:
        "OBJ Parser is a small Zig learning project that converts Wavefront OBJ and MTL material files into an optimized binary format with verification tooling.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "OBJ Parser", path: "/projects/obj-parser/" },
      ],
    },
    "/projects/projecthub/": {
      seoDescription:
        "ProjectHub is an embeddable AI chat widget that answers questions about Bradley Matera's work from a synced GitHub knowledge base via free-tier LLMs.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "ProjectHub", path: "/projects/projecthub/" },
      ],
    },
    "/projects/securelearn-lms/": {
      seoDescription:
        "SecureLearn LMS is an interactive learning platform for secrets management — modules, terminal labs, quizzes, and verifiable certificates in Next.js 15.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "SecureLearn LMS", path: "/projects/securelearn-lms/" },
      ],
    },
    "/projects/triangle-shader-lab/": {
      seoDescription:
        "Triangle Shader Lab is a WebGPU learning lab with 16 interactive lessons, a WGSL editor, a pipeline visualizer, and three canonical demos in Next.js 16.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "Triangle Shader Lab", path: "/projects/triangle-shader-lab/" },
      ],
    },
    "/projects/animal-sounds/": {
      seoDescription:
        "AnimalSounds is an offline-first soundboard built with Next.js 14 and Bun — bundled MP3 audio, localStorage favorites, and a static GitHub Pages deploy.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: "AnimalSounds", path: "/projects/animal-sounds/" },
      ],
      structuredData: buildProjectEntitySchema({
        path: "/projects/animal-sounds/",
        name: "AnimalSounds",
        description:
          "AnimalSounds is an offline-first soundboard web app by Bradley Matera built with Next.js 14 and Bun — bundled MP3 audio, localStorage favorites, and a static GitHub Pages deploy.",
        sameAs: ["https://github.com/BradleyMatera/AnimalSounds", "https://bradleymatera.github.io/AnimalSounds/"],
      }),
    },
    "/contact/": {
      seoTitle: "Contact Bradley Matera | Projects and customer support",
      seoDescription: "Contact Bradley Matera about a technical project, professional inquiry, website quote or an existing order. Get support for payments and digital downloads.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }],
    },
    "/support/": {
      seoTitle: "Website Support and Web Development Help in Northwest Illinois",
      seoDescription:
        "Support options, troubleshooting help, and web development assistance from Bradley Matera for Durand, Davis, and nearby Northwest Illinois communities.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Support", path: "/support/" }],
      structuredData: buildProfessionalServiceSchema({
        path: "/support/",
        serviceName: "Website support and troubleshooting",
        description:
          "Website support, cleanup, and troubleshooting help from Bradley Matera for Durand, Davis, and nearby Northwest Illinois communities.",
      }),
    },
    "/roles/": {
      seoTitle: "Engineering Role Practice: Cloud, DevOps, Backend, Full-Stack, AI",
      seoDescription:
        "Engineering role practice pages covering cloud, DevOps, backend, full-stack, and AI automation — each with project examples, verified skills, and honest scope notes.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Roles", path: "/roles/" }],
    },
    "/roles/ai-automation-engineer/": {
      seoTitle: "AI & Automation Engineer | Bradley Matera — Portfolio",
      seoDescription:
        "AI and automation engineering practice — LLM integrations, agent workflows, and grounded AI projects with free-tier providers, safety checks, and honest limitations.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Roles", path: "/roles/" }, { name: "AI & Automation Engineer", path: "/roles/ai-automation-engineer/" }],
    },
    "/roles/backend-engineer/": {
      seoTitle: "Backend Engineer | Bradley Matera — Portfolio",
      seoDescription:
        "Backend engineering practice — Express APIs, FastAPI experiments, JWT auth, MongoDB, with honest notes on what is production-ready versus experimental.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Roles", path: "/roles/" }, { name: "Backend Engineer", path: "/roles/backend-engineer/" }],
    },
    "/roles/cloud-engineer/": {
      seoTitle: "Cloud Engineer | Bradley Matera — Portfolio",
      seoDescription:
        "Cloud engineering practice — AWS architecture, free-tier cost management, infrastructure-as-code, and verified deployment patterns from real project work.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Roles", path: "/roles/" }, { name: "Cloud Engineer", path: "/roles/cloud-engineer/" }],
    },
    "/roles/devops-engineer/": {
      seoTitle: "DevOps Engineer | Bradley Matera — Portfolio",
      seoDescription:
        "DevOps engineering practice — GitHub Actions CI, Docker containerization, deployment pipelines, and small orchestration labs with exact steps and verification checks.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Roles", path: "/roles/" }, { name: "DevOps Engineer", path: "/roles/devops-engineer/" }],
    },
    "/roles/full-stack-engineer/": {
      seoTitle: "Full-Stack Engineer | Bradley Matera — Portfolio",
      seoDescription:
        "Full-stack engineering practice with React front ends, Express APIs, MongoDB, deployment pipelines, and real project examples showing the full stack from UI to database.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Roles", path: "/roles/" }, { name: "Full-Stack Engineer", path: "/roles/full-stack-engineer/" }],
    },
    "/contributions/": {
      seoTitle: "Open Source and Public Contribution Work",
      seoDescription:
        "Open-source and public contribution work by Bradley Matera — documentation fixes, issue reports, and community project involvement from Northwest Illinois.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Contributions", path: "/contributions/" }],
    },
    "/open-source-contributions/": {
      seoTitle: "Open-Source Contribution Examples",
      seoDescription:
        "Contribution notes covering public GitHub work, pull requests, and collaboration examples from Bradley Matera.",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Open-Source Contributions", path: "/open-source-contributions/" }],
    },
  }

  const project = PROJECTS.find(item => normalizedSlug === `/projects/${PROJECT_PAGES[item.id]}/`)
  const override = pageOverrides[normalizedSlug]

  return (
    <Seo
      title={override?.seoTitle || page.title}
      description={override?.seoDescription || project?.tagline || page.excerpt || serviceAreaDescription}
      pathname={page.slug}
      robots={noindexPaths.has(page.slug) ? "noindex,nofollow" : "index,follow"}
      breadcrumbs={override?.breadcrumbs}
      structuredData={override?.structuredData}
    />
  )
}
