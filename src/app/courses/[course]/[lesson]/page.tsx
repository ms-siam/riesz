// src/app/courses/[course]/[lesson]/page.tsx
// ---------------------------------------------------------------
// One LESSON page ( /courses/advanced-mathematics/indefinite-integrals )
// Layout:
//   - Lesson always centred in the page
//   - Big screens: a ☰ button left of the lesson shows/hides the contents
//   - Small screens: a collapsible "Contents" box above the lesson
//   - Bottom: links to the previous and next lessons
// The lesson text itself comes from:
//   src/content/<course>/<lesson>.mdx
// ---------------------------------------------------------------

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, getCourse, getAllLessons, getLessonWithNeighbours } from "@/content/courses";
import { CourseOutline } from "@/components/course/course-outline";
import { OutlineToggle } from "@/components/course/outline-toggle";

// Build every READY lesson ahead of time (fast, static pages)
export function generateStaticParams() {
  return courses.flatMap((course) =>
    getAllLessons(course)
      .filter((lesson) => lesson.ready) // only lessons that have an .mdx file
      .map((lesson) => ({ course: course.slug, lesson: lesson.slug })),
  );
}

// (Unknown URLs show the 404 page through notFound() below)

// Browser-tab title = "3.4 Indefinite integrals | Riesz"
export async function generateMetadata({
  params,
}: PageProps<"/courses/[course]/[lesson]">): Promise<Metadata> {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const course = getCourse(courseSlug);
  const found = course && getLessonWithNeighbours(course, lessonSlug);
  return { title: found ? `${found.lesson.number} ${found.lesson.title}` : "Lesson" };
}

export default async function LessonPage({ params }: PageProps<"/courses/[course]/[lesson]">) {
  // Read both slugs from the URL
  const { course: courseSlug, lesson: lessonSlug } = await params;

  // Find the course and the lesson (plus previous/next)
  const course = getCourse(courseSlug);
  if (!course) notFound();
  const found = getLessonWithNeighbours(course, lessonSlug);
  if (!found) notFound();
  const { lesson, previous, next } = found;

  // Load the lesson's .mdx file and get it as a React component
  const { default: LessonContent } = await import(`@/content/${courseSlug}/${lessonSlug}.mdx`);

  return (
    // Outer padding for the whole page
    <div className="px-2 py-6 xs:px-4 sm:py-10">
      {/* ---------- Centred lesson column ----------
          "relative" lets the ☰ button sit just outside its left edge */}
      <div className="relative mx-auto max-w-3xl">
        {/* ☰ button + hidden course contents (big screens only) */}
        <OutlineToggle>
          {/* Course title → back to the course page */}
          <Link href={`/courses/${course.slug}`} className="mb-4 block font-serif font-semibold hover:text-accent">
            {course.title}
          </Link>
          <CourseOutline course={course} currentSlug={lesson.slug} compact />
        </OutlineToggle>

        {/* Collapsible contents for small screens (hidden on big screens) */}
        <details className="mb-6 rounded-md border border-border bg-surface lg:hidden">
          <summary className="cursor-pointer px-3 py-2 text-sm font-medium">
            Contents · {course.title}
          </summary>
          <div className="border-t border-border px-3 py-3">
            <CourseOutline course={course} currentSlug={lesson.slug} compact />
          </div>
        </details>

        {/* Breadcrumb line above the lesson title */}
        <p className="mb-2 text-xs text-muted xs:text-sm">
          <Link href={`/courses/${course.slug}`} className="hover:text-accent">
            {course.title}
          </Link>{" "}
          · Lesson {lesson.number}
        </p>

        {/* The lesson itself, styled by the .lesson rules in globals.css */}
        <article className="lesson">
          <LessonContent />
        </article>

        {/* ---------- Previous / next lesson links ---------- */}
        <nav
          aria-label="Lesson navigation"
          // Stacked on small screens, side by side from 640px
          className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between"
        >
          {previous ? (
            <Link href={`/courses/${course.slug}/${previous.slug}`} className="rounded-md border border-border p-3 hover:border-accent sm:max-w-[48%]">
              <span className="block text-xs text-muted">← Previous</span>
              <span className="text-sm font-medium">{previous.number} {previous.title}</span>
            </Link>
          ) : (
            <span /> // empty placeholder keeps "Next" on the right
          )}
          {next && (
            <Link href={`/courses/${course.slug}/${next.slug}`} className="rounded-md border border-border p-3 text-right hover:border-accent sm:max-w-[48%]">
              <span className="block text-xs text-muted">Next →</span>
              <span className="text-sm font-medium">{next.number} {next.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
