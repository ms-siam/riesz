// src/content/courses.ts
// ---------------------------------------------------------------
// The course outline lives here. This is the ONLY file you edit
// to add a chapter or a lesson to the menu.
//
// To publish a lesson WITHOUT parts (one page):
//   1. Write the lesson file:  src/content/<course-slug>/<lesson-slug>.mdx
//   2. Set `ready: true` for that lesson below.
//
// To publish a lesson WITH parts (several pages, any number):
//   1. Give the lesson a `parts` list (see 3.4 below as an example).
//   2. Write one file per part:
//        src/content/<course-slug>/<lesson-slug>/<part-slug>.mdx
//   3. Set `ready: true` on the lesson AND on each finished part.
//
// Anything with `ready: false` shows as "Soon" and is not clickable.
// ---------------------------------------------------------------

// The shape of one lesson in the outline
export type Part = {
  slug: string; // URL part and .mdx file name, e.g. "antiderivatives"
  title: string; // shown in menus, e.g. "Antiderivatives"
  description: string; // one line shown on the lesson's overview page
  ready: boolean; // true = the .mdx file exists and the part is public
};

export type Lesson = {
  number: string; // the label shown before the title, e.g. "3.4"
  title: string; // the lesson title shown in menus
  slug: string; // the URL part and the .mdx file name, e.g. "indefinite-integrals"
  ready: boolean; // true = the .mdx file exists and the lesson is public
  parts?: Part[]; // optional: split a long lesson into several pages (any number)
  description?: string; // optional: one line shown at the top of the lesson overview
};

// The shape of one chapter (a group of lessons)
export type Chapter = {
  number: number; // chapter number shown in the outline
  title: string; // chapter title
  lessons: Lesson[]; // the lessons inside this chapter, in order
};

// The shape of one whole course
export type Course = {
  slug: string; // URL part, e.g. /courses/advanced-mathematics
  title: string; // full course title
  institution: string; // where the course is taught
  description: string; // one-line description for cards
  chapters: Chapter[]; // all chapters, in order
};

// ---------------------------------------------------------------
// All courses on the site. Add a new object here for a new course.
// ---------------------------------------------------------------
export const courses: Course[] = [
  {
    slug: "advanced-mathematics",
    title: "Advanced Mathematics",
    institution: "Shanghai University of Engineering Science",
    description:
      "Limits, derivatives and integrals, explained from first principles with worked examples.",
    chapters: [
      {
        number: 1,
        title: "Limits and Continuity",
        lessons: [
          { number: "1.1", title: "Preliminaries", slug: "preliminaries", ready: false },
          { number: "1.2", title: "Limits of functions", slug: "limits-of-functions", ready: false },
          { number: "1.3", title: "Two important limits", slug: "two-important-limits", ready: false },
          { number: "1.4", title: "Continuity", slug: "continuity", ready: false },
        ],
      },
      {
        number: 2,
        title: "Differentiation",
        lessons: [
          { number: "2.1", title: "Derivatives", slug: "derivatives", ready: false },
          { number: "2.2", title: "The chain rule", slug: "the-chain-rule", ready: false },
          { number: "2.3", title: "Implicit equations", slug: "implicit-equations", ready: false },
        ],
      },
      {
        number: 3,
        title: "Applications of Derivatives",
        lessons: [
          { number: "3.1", title: "The mean value theorem", slug: "mean-value-theorem", ready: false },
          { number: "3.2", title: "Monotonicity, concavity and graphs", slug: "monotonicity-concavity-graphs", ready: false },
          { number: "3.3", title: "L'Hôpital's rule", slug: "lhopitals-rule", ready: false },
          // 3.4 is split into parts: one .mdx file per part in
          // src/content/advanced-mathematics/indefinite-integrals/
          {
            number: "3.4",
            title: "Indefinite integrals",
            slug: "indefinite-integrals",
            ready: true,
            description:
              "Going backwards from a derivative: what an antiderivative is, why we add +C, why it's called an integral, and the basic formulas.",
            parts: [
              {
                slug: "antiderivatives",
                title: "Antiderivatives",
                description: "Derivatives in reverse: \"whose derivative is this?\"",
                ready: true,
              },
              {
                slug: "the-constant-c",
                title: "The constant C",
                description: "Why there are infinitely many answers, and how to pick the right one.",
                ready: true,
              },
              {
                slug: "why-integral",
                title: "Why it's called an integral",
                description: "Adding up tiny rectangles, and why the area is an antiderivative.",
                ready: true,
              },
              {
                slug: "basic-formulas",
                title: "Basic formulas",
                description: "The formula table, two rules, and the exercises from class.",
                ready: true,
              },
            ],
          },
          { number: "3.5", title: "Substitution rule and integration by parts", slug: "substitution-and-parts-indefinite", ready: false },
        ],
      },
      {
        number: 4,
        title: "Integration",
        lessons: [
          { number: "4.1", title: "Definite integrals", slug: "definite-integrals", ready: false },
          { number: "4.2", title: "Substitution rule and integration by parts", slug: "substitution-and-parts-definite", ready: false },
        ],
      },
      {
        number: 5,
        title: "Applications of Definite Integrals",
        lessons: [
          { number: "5.1", title: "Areas and volumes", slug: "areas-and-volumes", ready: false },
        ],
      },
      {
        number: 6,
        title: "Review",
        lessons: [
          // 6.1 is split into parts: one .mdx file per practice set in
          // src/content/advanced-mathematics/sample-exam/
          {
            number: "6.1",
            title: "Sample exam",
            slug: "sample-exam",
            ready: true,
            description:
              "Five full practice final exams in the teacher's format: 21 questions and 100 points each, from standard to hardest, with hints, steps and answers.",
            parts: [
              { slug: "set-1", title: "Set 1: Standard", description: "Same level as the teacher's sample.", ready: true },
              { slug: "set-2", title: "Set 2: Standard", description: "Same level, different functions.", ready: true },
              { slug: "set-3", title: "Set 3: Hard", description: "Two basic skills joined in each question.", ready: true },
              { slug: "set-4", title: "Set 4: Hard", description: "Parametric curves, tangents, L'Hôpital and volumes.", ready: true },
              { slug: "set-5", title: "Set 5: Hardest", description: "Three basic ideas joined in each question.", ready: true },
            ],
          },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------
// Helper functions used by the pages (you don't need to edit these)
// ---------------------------------------------------------------

// Find a course by its URL slug (returns undefined if not found)
export function getCourse(courseSlug: string): Course | undefined {
  return courses.find((course) => course.slug === courseSlug);
}

// Flatten all lessons of a course into one list, in reading order
export function getAllLessons(course: Course): Lesson[] {
  return course.chapters.flatMap((chapter) => chapter.lessons);
}

// ---------------------------------------------------------------
// "Pages" = everything a student can read, in order.
// A lesson without parts is one page; a lesson with parts gives one
// page per ready part. Used for the Previous / Next buttons.
// ---------------------------------------------------------------
export type ReadingPage = {
  href: string; // where the page lives
  label: string; // text on the Previous/Next button, e.g. "3.4 Part 2 · The constant C"
  lesson: Lesson; // the lesson it belongs to
  part?: Part; // the part, if the lesson is split
};

// URL of a lesson (or of one of its parts)
export function lessonHref(course: Course, lesson: Lesson, part?: Part): string {
  const base = `/courses/${course.slug}/${lesson.slug}`;
  return part ? `${base}/${part.slug}` : base;
}

// Position of a part inside its lesson, counted from 1 (for "Part 2 of 4")
export function partNumber(lesson: Lesson, part: Part): number {
  return (lesson.parts ?? []).findIndex((p) => p.slug === part.slug) + 1;
}

// All readable pages of a course, in reading order
export function getReadingPages(course: Course): ReadingPage[] {
  return getAllLessons(course)
    .filter((lesson) => lesson.ready) // skip unfinished lessons
    .flatMap((lesson): ReadingPage[] => {
      // Lesson without parts → one page
      if (!lesson.parts) {
        return [{ href: lessonHref(course, lesson), label: `${lesson.number} ${lesson.title}`, lesson }];
      }
      // Lesson with parts → one page per ready part
      return lesson.parts
        .filter((part) => part.ready)
        .map((part) => ({
          href: lessonHref(course, lesson, part),
          label: `${lesson.number} Part ${partNumber(lesson, part)} · ${part.title}`,
          lesson,
          part,
        }));
    });
}

// Find a page plus its previous/next pages (for the bottom navigation)
export function getPageWithNeighbours(course: Course, lessonSlug: string, partSlug?: string) {
  const pages = getReadingPages(course);
  // Position of the current page in the list
  const index = pages.findIndex(
    (page) => page.lesson.slug === lessonSlug && page.part?.slug === partSlug,
  );
  if (index === -1) return undefined; // not found or not ready
  return {
    page: pages[index],
    previous: pages[index - 1], // undefined on the first page
    next: pages[index + 1], // undefined on the last page
  };
}

// Find a ready lesson by its slug (used by the lesson overview page)
export function getReadyLesson(course: Course, lessonSlug: string): Lesson | undefined {
  return getAllLessons(course).find((lesson) => lesson.slug === lessonSlug && lesson.ready);
}

// Count ready vs total lessons (used for "4 of 16 lessons available")
export function countLessons(course: Course) {
  const all = getAllLessons(course);
  return { ready: all.filter((lesson) => lesson.ready).length, total: all.length };
}
