// src/app/courses/[course]/[lesson]/page.tsx
// ---------------------------------------------------------------
// One LESSON ( /courses/advanced-mathematics/indefinite-integrals )
//   - Lesson WITHOUT parts → shows the lesson itself, from
//       src/content/<course>/<lesson>.mdx
//   - Lesson WITH parts → shows an overview: what the lesson covers
//       and a card for each part (the parts have their own pages,
//       see [part]/page.tsx)
// ---------------------------------------------------------------

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  courses,
  getAllLessons,
  getCourse,
  getPageWithNeighbours,
  getReadyLesson,
  lessonHref,
} from "@/content/courses";
import { CourseOutline } from "@/components/course/course-outline";
import { LessonLayout } from "@/components/course/lesson-layout";
import { ReadingPageFrame } from "@/components/course/reading-page";

// Build every ready lesson ahead of time (fast, static pages)
export function generateStaticParams() {
  return courses.flatMap((course) =>
    getAllLessons(course)
      .filter((lesson) => lesson.ready)
      .map((lesson) => ({ course: course.slug, lesson: lesson.slug })),
  );
}

// Browser-tab title = "3.4 Indefinite integrals | Riesz"
export async function generateMetadata({ params }: PageProps<"/courses/[course]/[lesson]">): Promise<Metadata> {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const course = getCourse(courseSlug);
  const lesson = course && getReadyLesson(course, lessonSlug);
  return { title: lesson ? `${lesson.number} ${lesson.title}` : "Lesson" };
}

export default async function LessonPage({ params }: PageProps<"/courses/[course]/[lesson]">) {
  // Read both slugs from the URL and find the course and lesson
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const course = getCourse(courseSlug);
  if (!course) notFound();
  const lesson = getReadyLesson(course, lessonSlug);
  if (!lesson) notFound(); // unknown or unfinished lesson → 404

  // ---------- Lesson split into parts → overview page ----------
  if (lesson.parts) {
    // The first ready part, for the "Start" button
    const firstPart = lesson.parts.find((part) => part.ready);
    return (
      <LessonLayout
        outline={
          <>
            <Link href={`/courses/${course.slug}`} className="mb-4 block font-serif font-semibold hover:text-accent">
              {course.title}
            </Link>
            <CourseOutline course={course} currentSlug={lesson.slug} compact />
          </>
        }
      >
        {/* Breadcrumb */}
        <p className="mb-2 text-xs text-muted xs:text-sm">
          <Link href={`/courses/${course.slug}`} className="hover:text-accent">
            {course.title}
          </Link>{" "}
          · Lesson {lesson.number}
        </p>

        {/* Title and description */}
        <h1 className="font-serif text-2xl font-semibold xs:text-3xl">{lesson.title}</h1>
        {lesson.description && <p className="mt-3 text-muted">{lesson.description}</p>}

        {/* One card per part */}
        <ol className="mt-8 space-y-3">
          {lesson.parts.map((part, i) => (
            <li key={part.slug}>
              {part.ready ? (
                <Link
                  href={lessonHref(course, lesson, part)}
                  className="block rounded-lg border border-border bg-surface p-3 hover:border-accent xs:p-4"
                >
                  <p className="text-xs text-muted">Part {i + 1}</p>
                  <p className="font-serif text-lg font-semibold">{part.title}</p>
                  <p className="mt-1 text-sm text-muted">{part.description}</p>
                </Link>
              ) : (
                // Unfinished part: greyed out
                <div className="rounded-lg border border-dashed border-border p-3 text-muted xs:p-4">
                  <p className="text-xs">Part {i + 1} · soon</p>
                  <p className="font-serif text-lg font-semibold">{part.title}</p>
                </div>
              )}
            </li>
          ))}
        </ol>

        {/* Start button → first part */}
        {firstPart && (
          <Link
            href={lessonHref(course, lesson, firstPart)}
            className="mt-8 inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-background hover:opacity-90"
          >
            Start with Part 1 →
          </Link>
        )}
      </LessonLayout>
    );
  }

  // ---------- Lesson without parts → show it directly ----------
  const found = getPageWithNeighbours(course, lessonSlug);
  if (!found) notFound();
  // Load the lesson's .mdx file as a React component
  const { default: LessonContent } = await import(`@/content/${courseSlug}/${lessonSlug}.mdx`);
  return (
    <ReadingPageFrame course={course} lesson={lesson} previous={found.previous} next={found.next}>
      <LessonContent />
    </ReadingPageFrame>
  );
}
