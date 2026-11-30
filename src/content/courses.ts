// src/content/courses.ts
// ---------------------------------------------------------------
// The course outline lives here. This is the ONLY file you edit
// to add a chapter or a lesson to the menu.
//
// To publish a lesson:
//   1. Write the lesson file:  src/content/<course-slug>/<lesson-slug>.mdx
//   2. Set `ready: true` for that lesson below.
// Lessons with `ready: false` show as "Coming soon" and are not clickable.
// ---------------------------------------------------------------

// The shape of one lesson in the outline
export type Lesson = {
  number: string; // the label shown before the title, e.g. "3.4"
  title: string; // the lesson title shown in menus
  slug: string; // the URL part and the .mdx file name, e.g. "indefinite-integrals"
  ready: boolean; // true = the .mdx file exists and the lesson is public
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
          // This one has a sample lesson file, so it is marked ready
          { number: "3.4", title: "Indefinite integrals", slug: "indefinite-integrals", ready: true },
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
          { number: "6.1", title: "Sample exam", slug: "sample-exam", ready: false },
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

// Find one lesson plus its previous/next READY lessons (for the bottom navigation)
export function getLessonWithNeighbours(course: Course, lessonSlug: string) {
  // Only ready lessons can be navigated to
  const readyLessons = getAllLessons(course).filter((lesson) => lesson.ready);
  // Position of the current lesson in that list
  const index = readyLessons.findIndex((lesson) => lesson.slug === lessonSlug);
  // Not found (or not ready) → nothing to show
  if (index === -1) return undefined;
  return {
    lesson: readyLessons[index], // the lesson itself
    previous: readyLessons[index - 1], // undefined if this is the first one
    next: readyLessons[index + 1], // undefined if this is the last one
  };
}

// Count ready vs total lessons (used for "4 of 16 lessons available")
export function countLessons(course: Course) {
  const all = getAllLessons(course);
  return { ready: all.filter((lesson) => lesson.ready).length, total: all.length };
}
