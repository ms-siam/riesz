// src/components/course/reading-page.tsx
// ---------------------------------------------------------------
// The frame around anything a student reads: a whole lesson (when it
// has no parts) or one part of a lesson.
// It adds, around the .mdx content:
//   - the course outline (sidebar on big screens, "Contents" box on small)
//   - "On this page" (list of the page's sections)
//   - a breadcrumb line and, for parts, "Part 2 of 4"
//   - Previous / Next buttons at the bottom
// ---------------------------------------------------------------

import Link from "next/link";
import type { ReactNode } from "react";
import { lessonHref, partNumber, type Course, type Lesson, type Part, type ReadingPage } from "@/content/courses";
import { CourseOutline } from "./course-outline";
import { LessonLayout } from "./lesson-layout";
import { OnThisPage } from "./on-this-page";

type Props = {
  course: Course; // the course being read
  lesson: Lesson; // the lesson being read
  part?: Part; // the part being read (only for split lessons)
  previous?: ReadingPage; // page before this one (for "← Previous")
  next?: ReadingPage; // page after this one (for "Next →")
  children: ReactNode; // the .mdx content
};

export function ReadingPageFrame({ course, lesson, part, previous, next, children }: Props) {
  // Number of parts, and which one this is (only for split lessons)
  const totalParts = lesson.parts?.length ?? 0;
  const thisPart = part ? partNumber(lesson, part) : 0;

  return (
    <LessonLayout
      onThisPage
      outline={
        <>
          {/* Course title → back to the course page */}
          <Link href={`/courses/${course.slug}`} className="mb-4 block font-serif font-semibold hover:text-accent">
            {course.title}
          </Link>
          <CourseOutline course={course} currentSlug={lesson.slug} currentPart={part?.slug} compact />
        </>
      }
    >
      {/* Collapsible course contents for small screens (hidden on big screens) */}
      <details className="mb-3 rounded-md border border-border bg-surface lg:hidden">
        <summary className="cursor-pointer px-3 py-2 text-sm font-medium">Contents · {course.title}</summary>
        <div className="border-t border-border px-3 py-3">
          <CourseOutline course={course} currentSlug={lesson.slug} currentPart={part?.slug} compact />
        </div>
      </details>

      {/* "On this page" box for screens without room for the side list.
          Hidden from 1280px (outline closed) or 1536px (outline open),
          where the list beside the lesson takes over. */}
      <div className="xl:hidden group-data-[open=true]/layout:xl:block group-data-[open=true]/layout:2xl:hidden">
        <OnThisPage variant="inline" />
      </div>

      {/* Breadcrumb: course · lesson (· part n of N) */}
      <p className="mb-2 text-xs text-muted xs:text-sm">
        <Link href={`/courses/${course.slug}`} className="hover:text-accent">
          {course.title}
        </Link>
        {part ? (
          <>
            {" · "}
            <Link href={lessonHref(course, lesson)} className="hover:text-accent">
              {lesson.number} {lesson.title}
            </Link>
            {` · Part ${thisPart} of ${totalParts}`}
          </>
        ) : (
          ` · Lesson ${lesson.number}`
        )}
      </p>

      {/* The content itself, styled by the .lesson rules in globals.css */}
      <article className="lesson max-w-3xl">{children}</article>

      {/* ---------- Previous / next ---------- */}
      <nav
        aria-label="Page navigation"
        // Stacked on small screens, side by side from 640px
        className="mt-12 flex max-w-3xl flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between"
      >
        {previous ? (
          <Link href={previous.href} className="rounded-md border border-border p-3 hover:border-accent sm:max-w-[48%]">
            <span className="block text-xs text-muted">← Previous</span>
            <span className="text-sm font-medium">{previous.label}</span>
          </Link>
        ) : (
          <span /> // empty placeholder keeps "Next" on the right
        )}
        {next && (
          <Link href={next.href} className="rounded-md border border-border p-3 text-right hover:border-accent sm:max-w-[48%]">
            <span className="block text-xs text-muted">Next →</span>
            <span className="text-sm font-medium">{next.label}</span>
          </Link>
        )}
      </nav>
    </LessonLayout>
  );
}
