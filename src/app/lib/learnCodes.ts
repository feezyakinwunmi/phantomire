/**
 * PHANTOMIRE LEARN: counting ambassador codes
 * ---------------------------------------------------------------
 * A student who joins Learn can type the code of the person who sent
 * them. This file turns those students into one row for each code.
 *
 * "Joined"     everybody who typed the code.
 * "Came back"  students who learnt something on enough different days.
 *              This is the number that counts for the challenge, because
 *              nobody can rush it in one sitting.
 *
 * The day of each lesson is written by the database, not by the
 * student's phone, so changing the phone's date does not help.
 */

/** Change this one number to make the rule easier or harder. */
export const DAYS_NEEDED = 2;

/** A student as it comes from Supabase, with the date of each finished step. */
export type LearnStudent = {
  id: string;
  created_at: string;
  full_name: string;
  whatsapp: string;
  email: string;
  campus: string | null;
  interested_in: string | null;
  wants_live_class: boolean;
  ambassador_code: string | null;
  learn_progress: { passed_at: string }[];
};

export type CountedStudent = {
  id: string;
  name: string;
  whatsapp: string;
  campus: string;
  joined: string;   // 2027-01-14
  days: number;     // different days they learnt something
  steps: number;    // lessons, tests and daily questions finished
  cameBack: boolean;
};

export type CodeRow = {
  code: string;
  joined: number;
  cameBack: number;
  students: CountedStudent[];
};

/** The calendar day in Nigeria, such as 2027-01-14. */
const lagosDay = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Lagos",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export const dayOf = (moment: string) => lagosDay.format(new Date(moment));

/** "ada 01", "ADA-01" and "Ada01" are all the same code. */
export const tidyCode = (code: string | null) =>
  (code ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");

/** The different days a student learnt something. A Set keeps each day once. */
export const daysOf = (student: LearnStudent) =>
  new Set(student.learn_progress.map((step) => dayOf(step.passed_at)));

/**
 * Makes the table.
 * from and to are days such as "2027-01-05". Leave one empty for no limit.
 * They look at the day the student JOINED.
 */
export function countCodes(students: LearnStudent[], from = "", to = ""): CodeRow[] {
  const rows = new Map<string, CodeRow>();

  for (const student of students) {
    const code = tidyCode(student.ambassador_code);
    if (!code) continue;

    const joined = dayOf(student.created_at);
    if (from && joined < from) continue;
    if (to && joined > to) continue;

    const days = daysOf(student).size;
    const cameBack = days >= DAYS_NEEDED;

    const row = rows.get(code) ?? { code, joined: 0, cameBack: 0, students: [] };

    row.joined++;
    if (cameBack) row.cameBack++;

    row.students.push({
      id: student.id,
      name: student.full_name,
      whatsapp: student.whatsapp,
      campus: student.campus ?? "",
      joined,
      days,
      steps: student.learn_progress.length,
      cameBack,
    });

    rows.set(code, row);
  }

  for (const row of rows.values()) {
    row.students.sort((a, b) => b.days - a.days || b.steps - a.steps);
  }

  // The leader first. If two are equal, the one with more students goes higher.
  return [...rows.values()].sort(
    (a, b) => b.cameBack - a.cameBack || b.joined - a.joined || a.code.localeCompare(b.code),
  );
}
