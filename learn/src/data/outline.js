import { getCollection } from "astro:content";
import { courses } from "./courses.js";

/**
 * HOW A COURSE IS ARRANGED
 * ---------------------------------------------------------------
 * A course has sessions. A session has a few lessons to read freely,
 * then one test. Passing the test opens the next session.
 *
 * The tests are made from the `quiz` questions inside the lessons,
 * so there is no separate test file to write.
 *
 * A test is saved like a lesson, with an id such as "cybersecurity/test-1".
 */

/** The sessions of one course, each with its steps in order. */
export async function sessionsOf(course) {
  const lessons = (await getCollection("lessons"))
    .filter((lesson) => lesson.id.startsWith(`${course.id}/`))
    .sort((a, b) => a.data.order - b.data.order);

  return course.levels.map((name, i) => {
    const number = i + 1;
    const inside = lessons.filter((lesson) => lesson.data.level === number);

    return {
      number,
      name,
      lessons: inside,
      steps: [
        ...inside.map((lesson) => ({ id: lesson.id, title: lesson.data.title })),
        { id: `${course.id}/test-${number}`, title: `Session ${number} test`, test: true },
      ],
    };
  });
}

/**
 * What a student must finish before a course opens, or nothing.
 * Gives the name of the other course and the ids of its steps, in order.
 */
export async function neededFor(course) {
  if (!course.needs) return undefined;

  const other = courses.find((item) => item.id === course.needs.course);
  const sessions = (await sessionsOf(other)).filter((session) => session.number <= course.needs.session);
  return { name: other.name, steps: sessions.flatMap((session) => session.steps.map((step) => step.id)) };
}

/**
 * Every open course with its steps in order:
 *   { html: { name: "HTML", lessons: [["html/00-what-is-html", "What is HTML?"], ...] }, ... }
 *
 * The landing page and the profile use it to work out progress and what comes next.
 */
export async function getOutline() {
  const open = courses.filter((course) => course.open);

  return Object.fromEntries(await Promise.all(open.map(async (course) => [
    course.id,
    {
      name: course.name,
      lessons: (await sessionsOf(course)).flatMap((session) => session.steps.map((step) => [step.id, step.title])),
    },
  ])));
}
