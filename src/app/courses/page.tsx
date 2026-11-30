// src/app/courses/page.tsx
// ---------------------------------------------------------------
// The COURSES page ( /courses )
// Lists every course. For now there is one; more can be added in
// src/content/courses.ts.
// ---------------------------------------------------------------

import type { Metadata } from "next";
import Link from "next/link";
import { courses, countLessons } from "@/content/courses";

// Browser-tab title for this page → "Courses | Riesz"
export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-6xl px-2 py-8 xs:px-4 sm:py-12">
      {/* Page heading */}
      <h1 className="font-serif text-2xl font-semibold xs:text-3xl">Courses</h1>

      {/* One row per course */}
      <ul className="mt-6 space-y-4">
        {courses.map((course) => {
          const { ready, total } = countLessons(course);
          return (
            <li key={course.slug}>
              <Link
                href={`/courses/${course.slug}`}
                className="block rounded-lg border border-border bg-surface p-3 hover:border-accent xs:p-5"
              >
                <p className="text-xs text-muted">{course.institution}</p>
                <h2 className="mt-1 font-serif text-lg font-semibold xs:text-xl">{course.title}</h2>
                <p className="mt-2 text-sm text-muted">{course.description}</p>
                <p className="mt-3 text-xs text-muted">
                  {course.chapters.length} chapters · {ready} of {total} lessons available
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
