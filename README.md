# Riesz — Mathematics, explained clearly

Written mathematics lessons with math formulas, worked examples and (later) graphs and an AI tutor.
Built with Next.js 16, Tailwind CSS 4, MDX and KaTeX.

---

## 1. Setup (first time only)

You need **Node.js 20.9 or newer**. Check with:

```bash
node -v
```

If it's missing or older, install the LTS version from https://nodejs.org.

Then, in a terminal inside this folder:

```bash
# Install all packages listed in package.json (creates the node_modules folder)
npm install
```

> **Slow or failing install in China?** Use the npmmirror registry, then run `npm install` again:
> ```bash
> npm config set registry https://registry.npmmirror.com
> ```

## 2. Run the site on your computer

```bash
# Start the development server (reloads automatically when you save a file)
npm run dev
```

Open http://localhost:3000 in your browser. Stop the server with `Ctrl + C`.

Other commands:

```bash
npm run build   # make the production version (also checks for errors)
npm run start   # run that production version locally
npm run lint    # check the code for common mistakes
```

---

## 3. Where things are

```
src/
├── app/                         ← pages (each folder = a URL)
│   ├── layout.tsx               ← wraps EVERY page: navbar, footer, theme
│   ├── globals.css              ← colours (light/dark), fonts, lesson text styles
│   ├── page.tsx                 ← home page  /
│   ├── about/page.tsx           ← /about
│   └── courses/
│       ├── page.tsx             ← /courses
│       └── [course]/
│           ├── page.tsx         ← /courses/advanced-mathematics (chapter list)
│           └── [lesson]/page.tsx← /courses/advanced-mathematics/<lesson> (lesson page)
├── components/
│   ├── layout/                  ← navbar.tsx, footer.tsx
│   ├── theme/                   ← theme button + no-flash theme script
│   ├── course/                  ← course outline (chapter/lesson list)
│   └── blocks/                  ← lesson blocks: KeyIdea, Example, Solution, Summary
├── content/
│   ├── courses.ts               ← THE COURSE OUTLINE (chapters + lessons)
│   └── advanced-mathematics/    ← one .mdx file per lesson
└── mdx-components.tsx           ← list of blocks every lesson can use
```

---

## 4. Add a lesson

1. Create `src/content/advanced-mathematics/<slug>.mdx`
   (the slug must match the one in `src/content/courses.ts`, e.g. `derivatives.mdx`).
2. In `src/content/courses.ts`, set `ready: true` for that lesson.
3. Save. The lesson appears in the menus, with previous/next links.

### Writing a lesson (.mdx)

```mdx
# Lesson title

Normal text, **bold**, lists and ## headings are plain Markdown.

Inline math: $F'(x) = f(x)$

Block math:

$$
\int 2x \, dx = x^2 + C
$$

<KeyIdea title="Antiderivative">

A function $F$ is an antiderivative of $f$ if $F'(x) = f(x)$.

</KeyIdea>

<Example title="Find an antiderivative">

Find an antiderivative of $\cos x$.

<Solution>

$\sin x$, because $(\sin x)' = \cos x$.

</Solution>

</Example>

<Summary>

The takeaway in one or two sentences.

</Summary>
```

**Important:** inside a block, leave an **empty line** after the opening tag and before the closing tag.

### Blocks available now

| Block | Use for |
|---|---|
| *(plain Markdown)* | normal explanation text |
| `<KeyIdea title="…">` | definitions, theorems, the main idea |
| `<Example title="…">` | worked examples |
| `<Solution>` | inside an Example; hidden until clicked |
| `<Summary>` | the takeaway |

Optional blocks (ExamTrap, Derivation, Graph, …) will be added one at a time, when a lesson needs them.

---

## 5. Project rules

- **Responsive down to 200 × 150 px** (smartwatch). Test with your browser's device toolbar
  (F12 → device icon → set 200 × 150). Use the `xs:` prefix (≥ 320 px) for anything that
  only fits on bigger screens.
- **Theme button** in the navbar cycles System → Light → Dark. Default is System.
- **Comment every small piece of code** — say what it does and why.
- **No downloads from Google Fonts or other foreign CDNs**: the site uses system fonts and
  bundles KaTeX locally, so it loads in mainland China.
