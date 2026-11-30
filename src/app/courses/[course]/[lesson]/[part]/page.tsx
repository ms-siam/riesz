// src/app/courses/[course]/[lesson]/[part]/page.tsx
// ---------------------------------------------------------------
// One PART of a split lesson
//   ( /courses/advanced-mathematics/indefinite-integrals/antiderivatives )
// The text comes from:
//   src/content/<course>/<lesson>/<part>.mdx
// ---------------------------------------------------------------

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courses, getCourse, getPageWithNeighbours, getReadingPages, partNumber } from "@/content/courses";
import { ReadingPageFrame } from "@/components/course/reading-page";

// Build every ready part ahead of time (fast, static pages)
export function generateStaticParams() {
  return courses.flatMap((course) =>
    getReadingPages(course)
      .filter((page) => page.part) // only pages that are parts
      .map((page) => ({ course: course.slug, lesson: page.lesson.slug, part: page.part!.slug })),
  );
}

// Browser-tab title = "Antiderivatives · 3.4 Part 1 | Riesz"
export async function generateMetadata({
  params,
}: PageProps<"/courses/[course]/[lesson]/[part]">): Promise<Metadata> {
  const { course: courseSlug, lesson: lessonSlug, part: partSlug } = await params;
  const course = getCourse(courseSlug);
  const found = course && getPageWithNeighbours(course, lessonSlug, partSlug);
  if (!found || !found.page.part) return { title: "Lesson" };
  const { lesson, part } = found.page;
  return { title: `${part.title} · ${lesson.number} Part ${partNumber(lesson, part)}` };
}

export default async function PartPage({ params }: PageProps<"/courses/[course]/[lesson]/[part]">) {
  // Read the three slugs from the URL
  const { course: courseSlug, lesson: lessonSlug, part: partSlug } = await params;

  // Find the course, the part, and its previous/next pages
  const course = getCourse(courseSlug);
  if (!course) notFound();
  const found = getPageWithNeighbours(course, lessonSlug, partSlug);
  if (!found || !found.page.part) notFound(); // unknown or unfinished part → 404

  // Load the part's .mdx file as a React component
  const { default: PartContent } = await import(`@/content/${courseSlug}/${lessonSlug}/${partSlug}.mdx`);

  return (
    <ReadingPageFrame
      course={course}
      lesson={found.page.lesson}
      part={found.page.part}
      previous={found.previous}
      next={found.next}
    >
      <PartContent />
    </ReadingPageFrame>
  );
}
