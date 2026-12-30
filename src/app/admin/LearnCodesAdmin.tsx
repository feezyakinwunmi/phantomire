"use client";

/**
 * ADMIN > LEARN CODES
 * ---------------------------------------------------------------
 * One line for each ambassador code used on Phantomire Learn.
 * Tap a line to see the students behind it, and message them on
 * WhatsApp to check that they are real before you give a reward.
 *
 * The counting rules live in ../lib/learnCodes.ts.
 * This page only reads. It never changes a student.
 */

import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import { countCodes, DAYS_NEEDED, type LearnStudent } from "../lib/learnCodes";

/** Supabase sends at most 1,000 rows at a time, so we ask page by page. */
const PAGE = 500;

async function loadStudents(): Promise<LearnStudent[]> {
  const all: LearnStudent[] = [];

  for (let start = 0; ; start += PAGE) {
    const { data, error } = await supabase
      .from("learn_students")
      .select("id, created_at, full_name, whatsapp, campus, ambassador_code, learn_progress(passed_at)")
      .not("ambassador_code", "is", null)
      .order("id")
      .range(start, start + PAGE - 1);

    if (error) throw error;

    all.push(...((data ?? []) as LearnStudent[]));
    if ((data?.length ?? 0) < PAGE) return all;
  }
}

/** Opens WhatsApp with a friendly question already written. */
const checkLink = (whatsapp: string, name: string) => {
  const words = `Hi ${name.split(" ")[0]}, this is Phantomire Technologies. How are you finding the lessons on Phantomire Learn?`;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(words)}`;
};

export default function LearnCodesAdmin() {
  const [students, setStudents] = useState<LearnStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState("");

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [openCode, setOpenCode] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setProblem("");

    try {
      setStudents(await loadStudents());
    } catch (error) {
      console.error(error);
      setProblem("The codes could not be loaded. Check your network and press Refresh.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const rows = useMemo(() => countCodes(students, from, to), [students, from, to]);

  const joined = rows.reduce((sum, row) => sum + row.joined, 0);
  const cameBack = rows.reduce((sum, row) => sum + row.cameBack, 0);

  const field = "mt-1 block rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900";

  return (
    <section className="pb-20 text-gray-900">
      {/* Heading */}
      <h2 className="text-2xl font-bold">Learn codes</h2>
      <p className="mt-2 max-w-2xl text-gray-600">
        Free sign-ups on Phantomire Learn, by ambassador code. <strong>Came back</strong> counts
        students who learnt something on {DAYS_NEEDED} or more different days. Use that number for
        the challenge. Nobody is paid from this table.
      </p>

      {/* Dates and refresh */}
      <div className="mt-6 flex flex-wrap items-end gap-4">
        <label className="text-sm font-medium text-gray-700">
          Joined from
          <input type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} className={field} />
        </label>

        <label className="text-sm font-medium text-gray-700">
          Joined up to
          <input type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} className={field} />
        </label>

        {(from || to) && (
          <button
            type="button"
            onClick={() => { setFrom(""); setTo(""); }}
            className="py-2 font-semibold text-purple-900 underline"
          >
            Show all dates
          </button>
        )}

        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="rounded-full bg-purple-900 px-6 py-2.5 font-semibold text-white hover:bg-purple-800 disabled:opacity-60"
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {problem && <p role="alert" className="mt-6 rounded-lg bg-red-50 p-4 text-red-700">{problem}</p>}

      {/* Totals */}
      {!problem && !loading && rows.length > 0 && (
        <p className="mt-6">
          <strong>{rows.length}</strong> {rows.length === 1 ? "code" : "codes"},{" "}
          <strong>{joined}</strong> joined, <strong>{cameBack}</strong> came back
        </p>
      )}

      {/* Table */}
      {!problem && (
        <div className="mt-4 overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full text-left">
            <thead className="bg-purple-900 text-white">
              <tr>
                <th className="w-12 px-4 py-3 font-semibold">#</th>
                <th className="px-4 py-3 font-semibold">Code</th>
                <th className="px-4 py-3 text-right font-semibold">Joined</th>
                <th className="px-4 py-3 text-right font-semibold">Came back</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-gray-600">
                    {loading
                      ? "Loading..."
                      : from || to
                        ? "Nobody joined with a code on these dates."
                        : "Nobody has joined with a code yet."}
                  </td>
                </tr>
              )}

              {rows.map((row, place) => {
                const open = openCode === row.code;

                return (
                  <Fragment key={row.code}>
                    <tr className={open ? "bg-purple-50" : ""}>
                      <td className="px-4 py-3 text-gray-600">{place + 1}</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => setOpenCode(open ? "" : row.code)}
                          className="font-semibold text-purple-900 underline"
                        >
                          {row.code}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">{row.joined}</td>
                      <td className="px-4 py-3 text-right font-bold tabular-nums">{row.cameBack}</td>
                    </tr>

                    {/* The students behind this code */}
                    {open && (
                      <tr className="bg-purple-50">
                        <td colSpan={4} className="px-4 pb-4">
                          <ul className="divide-y divide-purple-200">
                            {row.students.map((student) => (
                              <li key={student.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
                                <div>
                                  <p className="font-medium">{student.name}</p>
                                  <p className="text-sm text-gray-600">
                                    {student.campus && `${student.campus}, `}joined {student.joined}
                                  </p>
                                </div>

                                <p className={`text-sm ${student.cameBack ? "font-semibold text-green-700" : "text-gray-600"}`}>
                                  {student.days} {student.days === 1 ? "day" : "days"}, {student.steps} finished
                                  {student.cameBack && ", counts"}
                                </p>

                                <a
                                  href={checkLink(student.whatsapp, student.name)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm font-semibold text-purple-900 underline"
                                >
                                  Message
                                </a>
                              </li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
