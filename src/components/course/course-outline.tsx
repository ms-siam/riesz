// src/components/course/course-outline.tsx
// ---------------------------------------------------------------
// The list of chapters and lessons of a course.
// Used in two places:
//   - the course page (big version)
//   - the left sidebar of a lesson page (compact version)
// ---------------------------------------------------------------

import Link from "next/link";
import type { Course } from "@/content/courses";

type Props = {
  course: Course; // which course to list
  currentSlug?: string; // slug of the lesson being read (highlighted), if any
  compact?: boolean; // true = smaller text for the sidebar
};

export function CourseOutline({ course, currentSlug, compact = false }: Props) {
  return (
    // One list item per chapter
    <ol className={compact ? "space-y-4 text-sm" : "space-y-6"}>
      {course.chapters.map((chapter) => (
        <li key={chapter.number}>
          {/* Chapter heading: number badge + title */}
          <h3 className={`flex items-baseline gap-2 font-semibold ${compact ? "text-sm" : "text-base xs:text-lg"}`}>
            <span className="shrink-0 text-muted tabular-nums">{chapter.number}</span>
            <span>{chapter.title}</span>
          </h3>

          {/* The lessons of this chapter, with a thin line on the left */}
          <ol className={`mt-2 space-y-0.5 border-l border-border ${compact ? "ml-1" : "ml-1.5"}`}>
            {chapter.lessons.map((lesson) => {
              // Is this the lesson the student is reading right now?
              const isCurrent = lesson.slug === currentSlug;
              // Shared look for the lesson row (number + title)
              // (the "Soon" tag sits inside the title so it never pushes the number onto its own line)
              const content = (
                <>
                  <span className="shrink-0 tabular-nums text-muted">{lesson.number}</span>
                  <span className="min-w-0">
                    {lesson.title}
                    {!lesson.ready && (
                      <span className="ml-2 inline-block rounded border border-border px-1.5 align-middle text-[0.7rem] uppercase leading-snug tracking-wide">
                        Soon
                      </span>
                    )}
                  </span>
                </>
              );

              return (
                <li key={lesson.slug}>
                  {lesson.ready ? (
                    // Ready lesson → clickable link
                    <Link
                      href={`/courses/${course.slug}/${lesson.slug}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`-ml-px flex gap-2 border-l-2 py-1.5 pl-3 pr-2 transition-colors ${
                        isCurrent
                          ? "border-accent font-medium text-accent" // highlighted
                          : "border-transparent hover:border-border hover:text-accent"
                      }`}
                    >
                      {content}
                    </Link>
                  ) : (
                    // Not written yet → greyed out and not clickable (the "Soon" tag is added above)
                    <span className="-ml-px flex gap-2 border-l-2 border-transparent py-1.5 pl-3 pr-2 text-muted/70">
                      {content}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </li>
      ))}
    </ol>
  );
}
