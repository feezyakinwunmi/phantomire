import { supabase } from "../../lib/supabase";
import type { LearnStudent } from "../../lib/learnCodes";

/** Supabase sends at most 1,000 rows at a time, so we ask page by page. */
const PAGE = 500;

/** Every Phantomire Learn student, newest first, with the date of each finished step. */
export async function loadStudents(): Promise<LearnStudent[]> {
  const all: LearnStudent[] = [];

  for (let start = 0; ; start += PAGE) {
    const { data, error } = await supabase
      .from("learn_students")
      .select(
        "id, created_at, full_name, whatsapp, email, campus, interested_in, wants_live_class, ambassador_code, learn_progress(passed_at)",
      )
      .order("created_at", { ascending: false })
      .order("id")
      .range(start, start + PAGE - 1);

    if (error) throw error;

    all.push(...((data ?? []) as LearnStudent[]));
    if ((data?.length ?? 0) < PAGE) return all;
  }
}

/** Course names, for the course a student chose when joining. */
export const COURSES: Record<string, string> = {
  "software-development": "Software development",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  "data-analysis": "Data analysis",
  cybersecurity: "Cybersecurity",
  "content-creation": "Content creation",
  youtube: "Earning from YouTube",
};

export const courseName = (id: string | null) => (id ? (COURSES[id] ?? id) : "");

/** Opens WhatsApp with the first message already written. */
export const whatsappLink = (student: { whatsapp: string; name: string }, words: string) => {
  const text = `Hi ${student.name.split(" ")[0]}, this is Phantomire Technologies. ${words}`;
  return `https://wa.me/${student.whatsapp}?text=${encodeURIComponent(text)}`;
};

export const ASK_LESSONS = "How are you finding the lessons on Phantomire Learn?";
export const ASK_LIVE = "You asked to hear about our live classes. Can I tell you about the next one?";
