// src/components/course/course-outline.tsx
// ---------------------------------------------------------------
// The list of chapters and lessons of a course.
// Used in two places:
//   - the course page (big version)
//   - the left sidebar of a lesson page (compact version)
// Lessons that are split into parts show their parts underneath.
// ---------------------------------------------------------------

import Link from "next/link";
import { lessonHref, type Course } from "@/content/courses";

type Props = {
  course: Course; // which course to list
  currentSlug?: string; // slug of the lesson being read (highlighted), if any
  currentPart?: string; // slug of the part being read (highlighted), if any
  compact?: boolean; // true = smaller text for the sidebar
};

export function CourseOutline({ course, currentSlug, currentPart, compact = false }: Props) {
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
              // (only "current" itself when no part is open, otherwise the part is highlighted)
              const isCurrent = lesson.slug === currentSlug && !currentPart;
              const inThisLesson = lesson.slug === currentSlug;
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
                    <>
                      <Link
                        href={lessonHref(course, lesson)}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`-ml-px flex gap-2 border-l-2 py-1.5 pl-3 pr-2 transition-colors ${
                          isCurrent
                            ? "border-accent font-medium text-accent" // highlighted
                            : inThisLesson
                              ? "border-transparent font-medium" // a part of it is open
                              : "border-transparent hover:border-border hover:text-accent"
                        }`}
                      >
                        {content}
                      </Link>
                      {/* The parts of this lesson, indented underneath */}
                      {lesson.parts && (
                        <ol className="mb-1 ml-9 space-y-0.5">
                          {lesson.parts.map((part, i) => {
                            const isPart = inThisLesson && part.slug === currentPart;
                            // Label: "Part 1 · Antiderivatives"
                            const label = (
                              <>
                                <span className="text-muted">Part {i + 1}</span> · {part.title}
                              </>
                            );
                            return (
                              <li key={part.slug}>
                                {part.ready ? (
                                  <Link
                                    href={lessonHref(course, lesson, part)}
                                    aria-current={isPart ? "page" : undefined}
                                    className={`block rounded px-2 py-1 text-[0.9em] transition-colors ${
                                      isPart ? "bg-accent-soft font-medium text-accent" : "hover:text-accent"
                                    }`}
                                  >
                                    {label}
                                  </Link>
                                ) : (
                                  // Unfinished part: grey and not clickable
                                  <span className="block px-2 py-1 text-[0.9em] text-muted/70">{label} · soon</span>
                                )}
                              </li>
                            );
                          })}
                        </ol>
                      )}
                    </>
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
