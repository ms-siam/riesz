// src/app/courses/[course]/page.tsx
// ---------------------------------------------------------------
// One COURSE page ( /courses/advanced-mathematics )
// Shows the course title and the full chapter/lesson outline.
// [course] in the folder name means "this part of the URL is a variable".
// ---------------------------------------------------------------

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courses, getCourse, countLessons } from "@/content/courses";
import { CourseOutline } from "@/components/course/course-outline";

// Build one page per course ahead of time (fast, static pages)
export function generateStaticParams() {
  return courses.map((course) => ({ course: course.slug }));
}

// (Unknown URLs show the 404 page through notFound() below)

// Browser-tab title = course title
export async function generateMetadata({ params }: PageProps<"/courses/[course]">): Promise<Metadata> {
  const { course: courseSlug } = await params; // read the slug from the URL
  const course = getCourse(courseSlug);
  return { title: course?.title ?? "Course" };
}

export default async function CoursePage({ params }: PageProps<"/courses/[course]">) {
  // Read the course slug from the URL and find the course
  const { course: courseSlug } = await params;
  const course = getCourse(courseSlug);
  if (!course) notFound(); // unknown course → 404

  // Published vs total lessons
  const { ready, total } = countLessons(course);

  return (
    <div className="mx-auto max-w-3xl px-2 py-8 xs:px-4 sm:py-12">
      {/* ---------- Course header ---------- */}
      <header>
        <p className="text-xs text-muted xs:text-sm">{course.institution}</p>
        <h1 className="mt-1 font-serif text-2xl font-semibold xs:text-3xl sm:text-4xl">{course.title}</h1>
        <p className="mt-3 text-muted">{course.description}</p>
        <p className="mt-2 text-sm text-muted">
          {ready} of {total} lessons available
        </p>
      </header>

      {/* ---------- Chapters and lessons ---------- */}
      <section aria-label="Contents" className="mt-8 rounded-lg border border-border bg-surface p-3 xs:p-6">
        <CourseOutline course={course} />
      </section>
    </div>
  );
}
