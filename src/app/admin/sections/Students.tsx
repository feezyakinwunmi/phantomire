"use client";

/** STUDENTS: everybody on Phantomire Learn. Search, filter, message, or download the list. */

import { useDeferredValue, useMemo, useState } from "react";
import { Download, MessageCircle } from "lucide-react";
import { daysOf, type LearnStudent } from "../../lib/learnCodes";
import { ASK_LESSONS, ASK_LIVE, courseName, whatsappLink } from "../ui/learn";
import { Button, buttonLook, Card, Empty, inputLook, niceDate, PageHead, tableLook } from "../ui";
import type { LearnProps } from "./Overview";

const SHOW = 50; // how many rows to add each time

/** The last time they did something, or "" if they never started. */
const lastSeen = (student: LearnStudent) =>
  student.learn_progress.reduce((last, step) => (step.passed_at > last ? step.passed_at : last), "");

/** "6 finished, 3 days" */
const progressOf = (student: LearnStudent) => {
  const days = daysOf(student).size;
  return days === 0 ? "Not started" : `${student.learn_progress.length} finished, ${days} ${days === 1 ? "day" : "days"}`;
};

/** Opens WhatsApp. People who want a live class get a different first message. */
function MessageLink({ student }: { student: LearnStudent }) {
  return (
    <a
      href={whatsappLink(
        { whatsapp: student.whatsapp, name: student.full_name },
        student.wants_live_class ? ASK_LIVE : ASK_LESSONS,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message ${student.full_name} on WhatsApp`}
      className={`${buttonLook("plain")} shrink-0`}
    >
      <MessageCircle size={16} aria-hidden /> Message
    </a>
  );
}

/**
 * Saves the list as a file that Excel and Google Sheets can open.
 * A value that begins with = + - or @ gets a ' in front, so a spreadsheet
 * never runs what a stranger typed in a form.
 */
function download(students: LearnStudent[]) {
  const cell = (value: string | number) => {
    const text = String(value);
    return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`;
  };

  const lines = [
    ["Name", "WhatsApp", "Email", "School", "Course", "Wants live class", "Code", "Joined", "Days learnt", "Finished"],
    ...students.map((s) => [
      s.full_name, s.whatsapp, s.email, s.campus ?? "", courseName(s.interested_in), s.wants_live_class ? "Yes" : "No",
      s.ambassador_code ?? "", niceDate(s.created_at), daysOf(s).size, s.learn_progress.length,
    ]),
  ].map((line) => line.map(cell).join(","));

  const address = URL.createObjectURL(new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = address;
  link.download = "phantomire-learn-students.csv";
  link.click();
  URL.revokeObjectURL(address);
}

export default function Students({ students, loading, failed, reload }: LearnProps) {
  const [query, setQuery] = useState("");
  const [show, setShow] = useState("all");
  const [limit, setLimit] = useState(SHOW);

  const words = useDeferredValue(query.trim().toLowerCase());

  const found = useMemo(
    () =>
      students.filter((student) => {
        if (show === "live" && !student.wants_live_class) return false;
        if (show === "started" && student.learn_progress.length === 0) return false;
        if (show === "waiting" && student.learn_progress.length > 0) return false;

        return [student.full_name, student.campus, student.email, student.whatsapp, student.ambassador_code]
          .some((value) => value?.toLowerCase().includes(words));
      }),
    [students, show, words],
  );

  return (
    <>
      <PageHead title="Students" note="Everybody with an account on Phantomire Learn.">
        <Button onClick={reload} disabled={loading}>{loading ? "Loading..." : "Refresh"}</Button>
        <Button onClick={() => download(found)} disabled={found.length === 0}>
          <Download size={16} aria-hidden /> Download list
        </Button>
      </PageHead>

      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <input
          type="search"
          aria-label="Search students"
          placeholder="Search name, school, number or code"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setLimit(SHOW); }}
          className={inputLook}
        />
        <select aria-label="Which students" value={show} onChange={(e) => { setShow(e.target.value); setLimit(SHOW); }} className={inputLook}>
          <option value="all">All students</option>
          <option value="live">Want live classes</option>
          <option value="started">Started learning</option>
          <option value="waiting">Not started yet</option>
        </select>
      </div>

      <Card className="overflow-hidden">
        {failed ? (
          <Empty>The students could not be loaded. Check your network and press Refresh.</Empty>
        ) : found.length === 0 ? (
          <Empty>{loading ? "Loading..." : students.length === 0 ? "Nobody has joined yet." : "No student matches this. Try fewer letters."}</Empty>
        ) : (
          <>
            <p className="border-b border-[#e5e1ee] px-5 py-3 text-sm text-[#5a5766]">
              {found.length.toLocaleString("en-NG")} {found.length === 1 ? "student" : "students"}
            </p>

            {/* Phones: one block for each student */}
            <ul className="divide-y divide-[#eeebf4] md:hidden">
              {found.slice(0, limit).map((student) => (
                <li key={student.id} className="flex items-start justify-between gap-4 px-5 py-4">
                  <div className="min-w-0 text-sm text-[#5a5766]">
                    <p className="text-[15px] font-medium text-[#14121c]">{student.full_name}</p>
                    <p className="truncate">{student.campus || student.email}</p>
                    <p>{progressOf(student)}</p>
                    {student.ambassador_code && <p>Code: {student.ambassador_code}</p>}
                    {student.wants_live_class && <p className="font-medium text-[#a21caf]">Wants a live class</p>}
                  </div>
                  <MessageLink student={student} />
                </li>
              ))}
            </ul>

            {/* Bigger screens: a table */}
            <table className="hidden w-full md:table">
              <thead className={tableLook.head}>
                <tr>
                  <th className={tableLook.th}>Student</th>
                  <th className={tableLook.th}>Course chosen</th>
                  <th className={tableLook.th}>Progress</th>
                  <th className={tableLook.th}>Code</th>
                  <th className={tableLook.th}><span className="sr-only">Message</span></th>
                </tr>
              </thead>
              <tbody className={tableLook.body}>
                {found.slice(0, limit).map((student) => {
                  const last = lastSeen(student);

                  return (
                    <tr key={student.id}>
                      <td className={tableLook.td}>
                        <p className="font-medium">{student.full_name}</p>
                        <p className="text-sm text-[#5a5766]">{student.campus || student.email}</p>
                        <p className="text-sm text-[#5a5766]">Joined {niceDate(student.created_at)}</p>
                      </td>
                      <td className={tableLook.td}>
                        {courseName(student.interested_in) || "Not chosen"}
                        {student.wants_live_class && <p className="text-sm font-medium text-[#a21caf]">Wants a live class</p>}
                      </td>
                      <td className={tableLook.td}>
                        {last ? (
                          <>
                            {progressOf(student)}
                            <p className="text-sm text-[#5a5766]">Last on {niceDate(last)}</p>
                          </>
                        ) : (
                          <span className="text-[#5a5766]">Not started</span>
                        )}
                      </td>
                      <td className={tableLook.td}>{student.ambassador_code || <span className="text-[#5a5766]">None</span>}</td>
                      <td className={`${tableLook.td} text-right`}>
                        <MessageLink student={student} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </>
        )}

        {found.length > limit && (
          <div className="border-t border-[#e5e1ee] p-4 text-center">
            <Button onClick={() => setLimit(limit + SHOW)}>Show {Math.min(SHOW, found.length - limit)} more</Button>
          </div>
        )}
      </Card>
    </>
  );
}
