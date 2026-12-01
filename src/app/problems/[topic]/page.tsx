// src/app/problems/[topic]/page.tsx
// ---------------------------------------------------------------
// One TOPIC of the Problems section ( /problems/indefinite-integrals )
//   1. The method finder (yes/no questions → which method)
//   2. The full map: all families and their types
// ---------------------------------------------------------------

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import katex from "katex";
import { countTypes, getTopic, getType, problemsHref, topics } from "@/content/problems/topics";
import { MethodFinder, type FinderStep } from "@/components/problems/method-finder";
import { TopicOutline } from "@/components/problems/topic-outline";

// Build one page per topic ahead of time
export function generateStaticParams() {
  return topics.map((topic) => ({ topic: topic.slug }));
}

// Browser-tab title = topic title
export async function generateMetadata({ params }: PageProps<"/problems/[topic]">): Promise<Metadata> {
  const { topic: slug } = await params;
  return { title: getTopic(slug)?.title ?? "Problems" };
}

export default async function TopicPage({ params }: PageProps<"/problems/[topic]">) {
  const { topic: slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  // Prepare the finder's questions from topics.ts, in the chosen order
  const steps: FinderStep[] = topic.finderOrder.flatMap((typeSlug) => {
    const found = getType(topic, typeSlug);
    if (!found || !found.type.finder) return []; // skip types without a question
    const { family, type } = found;
    // Turn LaTeX into real math (HTML) here on the server, so the browser
    // doesn't need to download KaTeX. \displaystyle = full-size stacked fractions.
    const toMath = (tex: string) =>
      katex.renderToString(String.raw`\displaystyle ` + tex, { throwOnError: false });
    return [
      {
        question: type.finder!.question,
        why: type.finder!.why,
        examples: type.finder!.examples.map(toMath),
        example: toMath(type.finder!.example),
        title: type.title,
        family: family.title,
        href: problemsHref(topic, family, type),
        ready: family.ready && type.ready,
      },
    ];
  });

  const { ready, total } = countTypes(topic);

  return (
    <div className="mx-auto max-w-3xl px-2 py-8 xs:px-4 sm:py-12">
      {/* Breadcrumb */}
      <p className="mb-2 text-xs text-muted xs:text-sm">Problems</p>
      {/* Title and description */}
      <h1 className="font-serif text-2xl font-semibold xs:text-3xl sm:text-4xl">{topic.title}</h1>
      <p className="mt-3 text-muted">{topic.description}</p>

      {/* ---------- 1. Method finder ---------- */}
      <h2 className="mt-10 font-serif text-xl font-semibold xs:text-2xl">Which method?</h2>
      <p className="mt-2 text-sm text-muted">
        Look at your integral and answer the questions. They are asked in the order an expert would check.
      </p>
      <MethodFinder steps={steps} tips={topic.finderTips} />

      {/* ---------- 2. All types ---------- */}
      <h2 className="mt-12 font-serif text-xl font-semibold xs:text-2xl">All problem types</h2>
      <p className="mt-2 mb-6 text-sm text-muted">
        {ready} of {total} types written so far. Grey ones are coming.
      </p>
      <TopicOutline topic={topic} />
    </div>
  );
}
