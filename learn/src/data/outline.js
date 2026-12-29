import { getCollection } from "astro:content";
import { courses } from "./courses.js";

/**
 * Every open course with its lessons in order:
 *   { html: { name: "HTML", lessons: [["html/01-your-first-page", "Your first page"], ...] }, ... }
 *
 * The landing page and the profile use it to work out progress and what comes next.
 */
export async function getOutline() {
  const all = await getCollection("lessons");

  return Object.fromEntries(courses.filter((course) => course.open).map((course) => [
    course.id,
    {
      name: course.name,
      lessons: all
        .filter((lesson) => lesson.id.startsWith(`${course.id}/`))
        .sort((a, b) => a.data.order - b.data.order)
        .map((lesson) => [lesson.id, lesson.data.title]),
    },
  ]));
}
