// next.config.ts — main settings file for Next.js
import type { NextConfig } from "next";
// The official MDX plugin: lets us write lessons as .mdx files
import createMDX from "@next/mdx";

// Basic Next.js settings
const nextConfig: NextConfig = {
  // Build the whole site as plain static files (HTML/CSS/JS) in the "out" folder.
  // Static hosting (EdgeOne Makers) can serve these anywhere, fast and free.
  output: "export",
  // Save each page as folder/index.html (e.g. /about/index.html) so any static host finds it
  trailingSlash: true,
  // Let Next.js treat .md and .mdx files as pages/modules, next to .ts/.tsx
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // Tell Turbopack (the dev/build engine) how to process our CSS with Tailwind
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Configure MDX with math support
const withMDX = createMDX({
  options: {
    // remark-gfm: Markdown tables (used for the formula table)
    // remark-math: understands $...$ (inline) and $$...$$ (block) math in lessons
    remarkPlugins: ["remark-gfm", "remark-math"],
    // rehype-slug: gives every heading an id, so "On this page" can jump to it
    // rehype-katex: turns that math into nicely typeset formulas (KaTeX)
    rehypePlugins: ["rehype-slug", "rehype-katex"],
  },
});

// Export the final config = Next.js settings + MDX support
export default withMDX(nextConfig);
