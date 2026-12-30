"use client";

/**
 * AMBASSADOR CODES
 * ---------------------------------------------------------------
 * One line for each code used on Phantomire Learn. Open a line to see
 * the students behind it, and message some of them to check that they
 * are real before you give a reward.
 *
 * The counting rules live in ../../lib/learnCodes.ts.
 */

import { Fragment, useMemo, useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { countCodes, DAYS_NEEDED } from "../../lib/learnCodes";
import { ASK_LESSONS, whatsappLink } from "../ui/learn";
import { Button, buttonLook, Card, Empty, Field, inputLook, niceDate, PageHead, tableLook } from "../ui";
import type { LearnProps } from "./Overview";

export default function Codes({ students, loading, failed, reload }: LearnProps) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [openCode, setOpenCode] = useState("");

  const rows = useMemo(() => countCodes(students, from, to), [students, from, to]);

  return (
    <>
      <PageHead
        title="Ambassador codes"
        note={<>Free sign-ups on Phantomire Learn. <b>Came back</b> means they learnt on {DAYS_NEEDED} or more different days. Use that number for the challenge.</>}
      >
        <Button onClick={reload} disabled={loading}>{loading ? "Loading..." : "Refresh"}</Button>
      </PageHead>

      <div className="mb-4 flex flex-wrap items-end gap-3">
        <Field label="Joined from">
          <input type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} className={inputLook} />
        </Field>
        <Field label="Joined up to">
          <input type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} className={inputLook} />
        </Field>
        {(from || to) && <Button onClick={() => { setFrom(""); setTo(""); }} className="py-2.5">Show all dates</Button>}
      </div>

      <Card className="overflow-hidden">
        {failed ? (
          <Empty>The codes could not be loaded. Check your network and press Refresh.</Empty>
        ) : rows.length === 0 ? (
          <Empty>
            {loading ? "Loading..." : from || to ? "Nobody joined with a code on these dates." : "Nobody has joined with a code yet."}
          </Empty>
        ) : (
          <table className="w-full">
            <thead className={tableLook.head}>
              <tr>
                <th className={tableLook.th}>Code</th>
                <th className={`${tableLook.th} text-right`}>Joined</th>
                <th className={`${tableLook.th} text-right`}>Came back</th>
              </tr>
            </thead>
            <tbody className={tableLook.body}>
              {rows.map((row, i) => {
                const open = openCode === row.code;

                return (
                  <Fragment key={row.code}>
                    <tr className={open ? "bg-[#f6f2fc]" : ""}>
                      <td className={tableLook.td}>
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => setOpenCode(open ? "" : row.code)}
                          className="flex items-center gap-2 text-left font-semibold hover:text-[#5b21b6]"
                        >
                          <span className="w-6 text-sm font-normal tabular-nums text-[#5a5766]">{i + 1}</span>
                          {row.code}
                          <ChevronDown size={16} aria-hidden className={`text-[#5a5766] transition-transform ${open ? "rotate-180" : ""}`} />
                        </button>
                      </td>
                      <td className={`${tableLook.td} text-right tabular-nums`}>{row.joined}</td>
                      <td className={`${tableLook.td} text-right font-bold tabular-nums`}>{row.cameBack}</td>
                    </tr>

                    {open && (
                      <tr className="bg-[#f6f2fc]">
                        <td colSpan={3} className="px-5 pb-4">
                          <ul className="divide-y divide-[#e2d9f2] rounded-lg border border-[#e2d9f2] bg-white">
                            {row.students.map((student) => (
                              <li key={student.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 px-4 py-3 sm:grid-cols-[1fr_1fr_auto]">
                                <div>
                                  <p className="font-medium">{student.name}</p>
                                  <p className="text-sm text-[#5a5766]">{student.campus || "No school given"}</p>
                                </div>
                                <div className="row-start-2 text-sm text-[#5a5766] sm:row-start-auto">
                                  <p className={student.cameBack ? "font-medium text-green-700" : ""}>
                                    {student.cameBack ? "Came back: " : ""}{student.days} {student.days === 1 ? "day" : "days"}, {student.steps} finished
                                  </p>
                                  <p>Joined {niceDate(student.joined)}</p>
                                </div>
                                <a
                                  href={whatsappLink(student, ASK_LESSONS)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Message ${student.name} on WhatsApp`}
                                  className={`${buttonLook("plain")} row-span-2 sm:row-span-1`}
                                >
                                  <MessageCircle size={16} aria-hidden /> Message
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
        )}
      </Card>
    </>
  );
}
