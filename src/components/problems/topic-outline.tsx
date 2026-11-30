// src/components/problems/topic-outline.tsx
// ---------------------------------------------------------------
// The list of families and types of a topic (Problems section).
// Used on the topic page (big) and as the sidebar of family pages
// (compact). Unwritten families and types show as "soon".
// ---------------------------------------------------------------

import Link from "next/link";
import { problemsHref, type Topic } from "@/content/problems/topics";

type Props = {
  topic: Topic;
  currentFamily?: string; // slug of the family being read (highlighted)
  compact?: boolean; // smaller text for the sidebar
};

export function TopicOutline({ topic, currentFamily, compact = false }: Props) {
  return (
    <ol className={compact ? "space-y-4 text-sm" : "space-y-5"}>
      {topic.families.map((family, i) => {
        const isCurrent = family.slug === currentFamily;
        return (
          <li key={family.slug}>
            {/* Family name: a link when written, grey when not */}
            <p className={`flex items-baseline gap-2 font-semibold ${compact ? "" : "text-base xs:text-lg"}`}>
              <span className="shrink-0 tabular-nums text-muted">{i + 1}</span>
              {family.ready ? (
                <Link
                  href={problemsHref(topic, family)}
                  aria-current={isCurrent ? "page" : undefined}
                  className={isCurrent ? "text-accent" : "hover:text-accent"}
                >
                  {family.title}
                </Link>
              ) : (
                <span className="text-muted/70">
                  {family.title}
                  <span className="ml-2 inline-block rounded border border-border px-1.5 align-middle text-[0.7rem] font-normal uppercase tracking-wide">
                    Soon
                  </span>
                </span>
              )}
            </p>
            {/* One-line summary (big version only) */}
            {!compact && <p className="ml-6 text-sm text-muted">{family.summary}</p>}
            {/* The types inside the family */}
            <ul className={`mt-1 ml-6 space-y-0.5 border-l border-border ${compact ? "text-[0.9em]" : "text-sm"}`}>
              {family.types.map((type) => (
                <li key={type.slug}>
                  {family.ready && type.ready ? (
                    <Link href={problemsHref(topic, family, type)} className="block py-0.5 pl-3 hover:text-accent">
                      {type.title}
                    </Link>
                  ) : (
                    <span className="block py-0.5 pl-3 text-muted/70">{type.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
