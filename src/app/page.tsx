// src/app/page.tsx
// ---------------------------------------------------------------
// The HOME page ( / )
// Shows a short introduction and the list of courses.
// ---------------------------------------------------------------

import Link from "next/link";
import { courses, countLessons } from "@/content/courses";
import { countTypes, topics } from "@/content/problems/topics";

export default function HomePage() {
  return (
    // Page container: limited width, padding that grows with screen size
    <div className="mx-auto max-w-6xl px-2 py-8 xs:px-4 sm:py-16">
      {/* ---------- Introduction ---------- */}
      <section className="max-w-2xl">
        {/* Main heading: grows from small (watch) to large (desktop) */}
        <h1 className="font-serif text-2xl font-semibold leading-tight tracking-tight xs:text-3xl sm:text-5xl">
          Mathematics, explained clearly.
        </h1>
        {/* Short description */}
        <p className="mt-4 text-base text-muted sm:text-lg">
          Written lessons that build every idea from first principles: what it means, why it
          works, and how to recognise it in a problem. With graphs and worked examples.
        </p>
        {/* Main button → the course list */}
        <Link
          href="/courses"
          className="mt-6 inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-background hover:opacity-90"
        >
          Browse courses
        </Link>
      </section>

      {/* ---------- Course cards ---------- */}
      <section aria-labelledby="courses-heading" className="mt-12 sm:mt-20">
        <h2 id="courses-heading" className="text-sm font-semibold uppercase tracking-wider text-muted">
          Courses
        </h2>
        {/* Grid: 1 column on small screens, 2 on tablets, 3 on desktops */}
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            // How many lessons are published so far
            const { ready, total } = countLessons(course);
            return (
              <li key={course.slug}>
                <Link
                  href={`/courses/${course.slug}`}
                  className="block h-full rounded-lg border border-border bg-surface p-3 transition-colors hover:border-accent xs:p-5"
                >
                  {/* Where the course is taught */}
                  <p className="text-xs text-muted">{course.institution}</p>
                  {/* Course title */}
                  <h3 className="mt-1 font-serif text-lg font-semibold xs:text-xl">{course.title}</h3>
                  {/* Short description */}
                  <p className="mt-2 text-sm text-muted">{course.description}</p>
                  {/* Progress of the site itself */}
                  <p className="mt-4 text-xs text-muted">
                    {ready} of {total} lessons available
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- Problems: every type of problem in a topic ---------- */}
      <section aria-labelledby="problems-heading" className="mt-12 sm:mt-16">
        <h2 id="problems-heading" className="text-sm font-semibold uppercase tracking-wider text-muted">
          Problems
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Not tied to a course: every type of problem in a topic, how to recognise it, and practice.
        </p>
        {/* Same grid as the course cards */}
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => {
            const { ready, total } = countTypes(topic);
            return (
              <li key={topic.slug}>
                <Link
                  href={`/problems/${topic.slug}`}
                  className="block h-full rounded-lg border border-border bg-surface p-3 transition-colors hover:border-accent xs:p-5"
                >
                  <h3 className="font-serif text-lg font-semibold xs:text-xl">{topic.title}</h3>
                  <p className="mt-2 text-sm text-muted">{topic.description}</p>
                  <p className="mt-4 text-xs text-muted">
                    {ready} of {total} problem types written
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
