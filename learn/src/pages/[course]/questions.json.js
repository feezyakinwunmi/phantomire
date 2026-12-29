import { getCollection } from "astro:content";
import { courses } from "../../data/courses.js";

/**
 * All the questions of one course, in one small file: /cybersecurity/questions.json
 * "Today's question" picks from it.
 */
export const getStaticPaths = () => courses.filter((course) => course.open).map(({ id }) => ({ params: { course: id } }));

export async function GET({ params }) {
  const lessons = (await getCollection("lessons")).filter((lesson) => lesson.id.startsWith(`${params.course}/`));

  const questions = lessons.flatMap((lesson) =>
    lesson.data.quiz.map((question) => ({ ...question, lesson: lesson.id, title: lesson.data.title })));

  return new Response(JSON.stringify(questions), { headers: { "Content-Type": "application/json" } });
}
