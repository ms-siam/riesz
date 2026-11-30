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
├── app/                              ← pages (each folder = a URL)
│   ├── layout.tsx                    ← wraps EVERY page: navbar, footer, theme
│   ├── globals.css                   ← colours (light/dark), fonts, lesson text styles
│   ├── page.tsx                      ← home page  /
│   ├── courses/[course]/[lesson]/    ← a lesson (or its overview, if it has parts)
│   │   └── [part]/page.tsx           ← one part of a split lesson
│   └── problems/                     ← the Problems section
│       ├── page.tsx                  ← /problems (list of topics)
│       └── [topic]/                  ← topic page: method finder + all types
│           └── [family]/page.tsx     ← one family page (e.g. Rewrite first)
├── components/
│   ├── layout/                       ← navbar, footer
│   ├── theme/                        ← theme button + no-flash script
│   ├── course/                       ← outline, lesson layout, "On this page", reading frame
│   ├── blocks/                       ← lesson blocks (KeyIdea, Problem, Formulas, ...)
│   ├── figures/                      ← graphs and figures (rectangles, curve family, area strip)
│   └── problems/                     ← method finder, ProblemType, topic outline
├── content/
│   ├── courses.ts                    ← THE COURSE OUTLINE (chapters, lessons, parts)
│   ├── advanced-mathematics/
│   │   └── indefinite-integrals/     ← one .mdx file per part of 3.4
│   └── problems/
│       ├── topics.ts                 ← THE PROBLEMS MAP (topics, families, types, finder questions)
│       └── indefinite-integrals/     ← one .mdx file per family
└── mdx-components.tsx                ← list of blocks every .mdx file can use
```

---

## 4. Add a lesson

**One-page lesson:** create `src/content/<course>/<lesson-slug>.mdx` and set `ready: true` in `src/content/courses.ts`.

**Lesson with parts (any number):** give the lesson a `parts` list in `courses.ts` (copy 3.4), then create one file per part:
`src/content/<course>/<lesson-slug>/<part-slug>.mdx`. Set `ready: true` on the lesson and on each finished part.

### Template for one part

1. `<Goal>`: what this part teaches + what you need first
2. `<Recap>` (optional): a quick reminder
3. The idea in your own words (`##` headings; they appear in "On this page")
4. `<KeyIdea>`: the main statement in plain words
5. Problems that go with the concept: `<Problem>` with `<Hint>`, `<Steps>`, `<Answer>`
6. `<WatchOut>`: traps and mistakes
7. `<Summary>` + a one-line teaser for the next part

### Writing math

```mdx
Inline math: $F'(x) = f(x)$

$$
\int 2x \, dx = x^2 + C
$$
```

In tables, write `|x|` as `\lvert x \rvert` (a plain `|` splits the table cell).
Inside a block, leave an **empty line** after the opening tag and before the closing tag.

### A problem

```mdx
<Problem n="1" tag="Lecture 11">

$$
\int \sqrt{x}\,dx
$$

<Hint>

Write the root as a power: $\sqrt{x} = x^{1/2}$.

</Hint>

<Steps>

...every step...

</Steps>

<Answer>$\dfrac{2}{3}x^{3/2} + C$</Answer>

</Problem>
```

### All blocks

| Block | Use for |
|---|---|
| `<Goal>` | top of every part: what you'll learn, what you need |
| `<Recap title="…">` | a quick reminder of earlier material |
| `<KeyIdea title="…">` | the main statement, in plain words |
| `<Example title="…">` + `<Solution>` | a worked example (solution hidden) |
| `<Problem n="…" tag="…">` + `<Hint>` `<Steps>` `<Answer>` | a problem; each part hidden until clicked |
| `<Formulas title="…">` | a box around a formula table |
| `<WatchOut title="…">` | traps and common mistakes |
| `<Summary>` | the takeaway |
| `<GoFurther href="…" title="…">` | link to the Problems section |
| `<RectanglesGraph />` | interactive: area filled with any number of rectangles |
| `<CurveFamily />` | interactive: y = x³ + C with a slider for C |
| `<AreaStripFigure />` | still figure: area A plus a thin strip f(x)·dx |

---

## 5. Add a problem type (Problems section)

1. In `src/content/problems/topics.ts`, add the type to its family (`ready: false` shows it as "soon").
   Give it a `finder` question to add it to the method finder, and add its slug to `finderOrder`.
2. In the family's `.mdx` file, write its section:

```mdx
<ProblemType topic="indefinite-integrals" slug="your-type-slug">

<Recognise> what in the question tells you it's this type </Recognise>
<WhyItWorks> the idea behind the method </WhyItWorks>
<Method> the steps </Method>
<Example title="…"> … <Solution> … </Solution> </Example>
<Problem n="1"> … </Problem>

</ProblemType>
```

3. Set `ready: true` on the type (and on the family, once its page exists).
   `src/content/problems/indefinite-integrals/rewrite-first.mdx` is the model page.

---

## 6. Project rules

- **Responsive down to 200 × 150 px** (smartwatch). Test with your browser's device toolbar
  (F12 → device icon → set 200 × 150). Use the `xs:` prefix (≥ 320 px) for anything that
  only fits on bigger screens.
- **Theme button** in the navbar cycles System → Light → Dark. Default is System.
- **Comment every small piece of code** — say what it does and why.
- **No downloads from Google Fonts or other foreign CDNs**: the site uses system fonts and
  bundles KaTeX locally, so it loads in mainland China.
