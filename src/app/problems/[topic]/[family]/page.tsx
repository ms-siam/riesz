// src/app/problems/[topic]/[family]/page.tsx
// ---------------------------------------------------------------
// One FAMILY page of the Problems section
//   ( /problems/indefinite-integrals/rewrite-first )
// The text comes from:
//   src/content/problems/<topic>/<family>.mdx
// Layout: same as lessons (sidebar with the topic map, "On this page",
// Previous / Next between families).
// ---------------------------------------------------------------

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFamily, getTopic, problemsHref, readyFamilies, topics } from "@/content/problems/topics";
import { LessonLayout } from "@/components/course/lesson-layout";
import { OnThisPage } from "@/components/course/on-this-page";
import { TopicOutline } from "@/components/problems/topic-outline";

// Build every ready family page ahead of time
export function generateStaticParams() {
  return topics.flatMap((topic) => readyFamilies(topic).map((family) => ({ topic: topic.slug, family: family.slug })));
}

// Browser-tab title = "Rewrite first · Indefinite integrals | Riesz"
export async function generateMetadata({ params }: PageProps<"/problems/[topic]/[family]">): Promise<Metadata> {
  const { topic: topicSlug, family: familySlug } = await params;
  const topic = getTopic(topicSlug);
  const family = topic && getFamily(topic, familySlug);
  return { title: family && topic ? `${family.title} · ${topic.title}` : "Problems" };
}

export default async function FamilyPage({ params }: PageProps<"/problems/[topic]/[family]">) {
  const { topic: topicSlug, family: familySlug } = await params;
  const topic = getTopic(topicSlug);
  if (!topic) notFound();
  const family = getFamily(topic, familySlug);
  if (!family || !family.ready) notFound();

  // Previous / next written family
  const ready = readyFamilies(topic);
  const index = ready.findIndex((f) => f.slug === family.slug);
  const previous = ready[index - 1];
  const next = ready[index + 1];

  // Load the family's .mdx page
  const { default: FamilyContent } = await import(`@/content/problems/${topicSlug}/${familySlug}.mdx`);

  return (
    <LessonLayout
      onThisPage
      outline={
        <>
          {/* Topic title → back to the topic page */}
          <Link href={`/problems/${topic.slug}`} className="mb-4 block font-serif font-semibold hover:text-accent">
            {topic.title}
          </Link>
          <TopicOutline topic={topic} currentFamily={family.slug} compact />
        </>
      }
    >
      {/* Topic map for small screens */}
      <details className="mb-3 rounded-md border border-border bg-surface lg:hidden">
        <summary className="cursor-pointer px-3 py-2 text-sm font-medium">All types · {topic.title}</summary>
        <div className="border-t border-border px-3 py-3">
          <TopicOutline topic={topic} currentFamily={family.slug} compact />
        </div>
      </details>

      {/* "On this page" box where there is no room beside the text */}
      <div className="xl:hidden group-data-[open=true]/layout:xl:block group-data-[open=true]/layout:2xl:hidden">
        <OnThisPage variant="inline" />
      </div>

      {/* Breadcrumb */}
      <p className="mb-2 text-xs text-muted xs:text-sm">
        <Link href="/problems" className="hover:text-accent">
          Problems
        </Link>
        {" · "}
        <Link href={`/problems/${topic.slug}`} className="hover:text-accent">
          {topic.title}
        </Link>
      </p>

      {/* The page itself */}
      <article className="lesson max-w-3xl">
        <FamilyContent />
      </article>

      {/* Previous / next family */}
      <nav
        aria-label="Page navigation"
        className="mt-12 flex max-w-3xl flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between"
      >
        {previous ? (
          <Link href={problemsHref(topic, previous)} className="rounded-md border border-border p-3 hover:border-accent sm:max-w-[48%]">
            <span className="block text-xs text-muted">← Previous</span>
            <span className="text-sm font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={problemsHref(topic, next)} className="rounded-md border border-border p-3 text-right hover:border-accent sm:max-w-[48%]">
            <span className="block text-xs text-muted">Next →</span>
            <span className="text-sm font-medium">{next.title}</span>
          </Link>
        ) : (
          <Link href={`/problems/${topic.slug}`} className="rounded-md border border-border p-3 text-right hover:border-accent sm:max-w-[48%]">
            <span className="block text-xs text-muted">Back to</span>
            <span className="text-sm font-medium">{topic.title} · all types</span>
          </Link>
        )}
      </nav>
    </LessonLayout>
  );
}
