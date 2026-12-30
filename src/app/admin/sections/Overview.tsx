"use client";

/**
 * OVERVIEW: how Phantomire Learn is doing, and who to message today.
 * All of it is worked out from the students already loaded in page.tsx.
 */

import { useMemo } from "react";
import { MessageCircle } from "lucide-react";
import { countCodes, dayOf, daysOf, type LearnStudent } from "../../lib/learnCodes";
import { ASK_LIVE, courseName, whatsappLink } from "../ui/learn";
import { Button, buttonLook, Card, Empty, niceDate, PageHead } from "../ui";

export type LearnProps = {
  students: LearnStudent[];
  loading: boolean;
  failed: boolean;
  reload: () => void;
};

/** The last n days in Nigeria, oldest first: ["2027-01-01", "2027-01-02", ...] */
const lastDays = (n: number) =>
  Array.from({ length: n }, (_, i) => dayOf(new Date(Date.now() - (n - 1 - i) * 86_400_000).toISOString()));

/** "2027-01-14" as "14 Jan" */
const shortDay = (day: string) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

export default function Overview({ students, loading, failed, reload }: LearnProps) {
  const facts = useMemo(() => {
    const fortnight = lastDays(14);
    const week = new Set(fortnight.slice(-7));

    // How many different students learnt something on each day
    const perDay = new Map(fortnight.map((day) => [day, 0]));
    let active = 0;

    for (const student of students) {
      const days = [...daysOf(student)];
      if (days.some((day) => week.has(day))) active++;
      for (const day of days) if (perDay.has(day)) perDay.set(day, perDay.get(day)! + 1);
    }

    return {
      bars: [...perDay].map(([day, count]) => ({ day, count })),
      active,
      joined: students.filter((student) => week.has(dayOf(student.created_at))).length,
      live: students.filter((student) => student.wants_live_class),
      codes: countCodes(students).slice(0, 5),
    };
  }, [students]);

  if (failed) {
    return (
      <>
        <PageHead title="Overview" />
        <Card>
          <Empty>The students could not be loaded. Check your network, then try again.</Empty>
          <div className="pb-10 text-center"><Button onClick={reload}>Try again</Button></div>
        </Card>
      </>
    );
  }

  const highest = Math.max(1, ...facts.bars.map((bar) => bar.count));
  const wait = loading && students.length === 0;

  const numbers = [
    { name: "Students", value: students.length, note: "on Phantomire Learn" },
    { name: "New", value: facts.joined, note: "joined in the last 7 days" },
    { name: "Learning", value: facts.active, note: "did something in the last 7 days" },
    { name: "Want live classes", value: facts.live.length, note: "asked to hear from you" },
  ];

  return (
    <>
      <PageHead title="Overview">
        <Button onClick={reload} disabled={loading}>{loading ? "Loading..." : "Refresh"}</Button>
      </PageHead>

      {/* Four numbers */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {numbers.map((number) => (
          <Card key={number.name} className="p-4 sm:p-5">
            <p className="text-sm font-medium">{number.name}</p>
            <p className="mt-1.5 text-3xl font-bold tracking-tight tabular-nums">{wait ? "..." : number.value.toLocaleString("en-NG")}</p>
            <p className="mt-1 text-sm text-[#5a5766]">{number.note}</p>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[3fr_2fr]">
        {/* Students learning each day */}
        <Card title="Students learning each day">
          <ol className="flex h-52 items-end gap-1 px-5 pt-6 sm:gap-2" aria-label="The last 14 days">
            {facts.bars.map((bar, i) => {
              const today = i === facts.bars.length - 1;
              return (
                <li key={bar.day} className="flex h-full flex-1 flex-col items-center justify-end" title={`${shortDay(bar.day)}: ${bar.count}`}>
                  <span className="mb-1 text-xs tabular-nums text-[#5a5766]">{bar.count || ""}</span>
                  <span
                    className={`w-full rounded-t ${bar.count === 0 ? "bg-[#e5e1ee]" : today ? "bg-[#c026d3]" : "bg-[#5b21b6]"}`}
                    style={{ height: bar.count ? `${(bar.count / highest) * 82}%` : "3px" }}
                  />
                  <span className="sr-only">{shortDay(bar.day)}: {bar.count}</span>
                </li>
              );
            })}
          </ol>
          <div className="mx-5 flex justify-between border-t border-[#e5e1ee] pt-2 pb-5 text-sm text-[#5a5766]" aria-hidden>
            <span>{shortDay(facts.bars[0].day)}</span>
            <span>Today</span>
          </div>
        </Card>

        {/* The best codes */}
        <Card
          title="Leading codes"
          action={<a href="#codes" className="text-sm font-semibold text-[#5b21b6] hover:underline">See all</a>}
        >
          {facts.codes.length === 0 ? (
            <Empty>{wait ? "Loading..." : "Nobody has joined with an ambassador's code yet."}</Empty>
          ) : (
            <ol className="divide-y divide-[#eeebf4] px-5 pt-1 pb-3">
              {facts.codes.map((row) => (
                <li key={row.code} className="flex items-baseline justify-between gap-4 py-3 text-[15px]">
                  <span className="truncate font-semibold">{row.code}</span>
                  <span className="shrink-0 text-sm text-[#5a5766]">
                    <b className="text-[#14121c]">{row.cameBack}</b> came back of {row.joined}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
        {/* People who may pay for a class */}
        <Card title="Message about live classes">
          {facts.live.length === 0 ? (
            <Empty>{wait ? "Loading..." : "Students who ask about live classes will show here."}</Empty>
          ) : (
            <ul className="divide-y divide-[#eeebf4] px-5 pt-1 pb-3">
              {facts.live.slice(0, 6).map((student) => (
                <li key={student.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-medium">{student.full_name}</p>
                    <p className="truncate text-sm text-[#5a5766]">{courseName(student.interested_in) || student.campus || niceDate(student.created_at)}</p>
                  </div>
                  <a
                    href={whatsappLink({ whatsapp: student.whatsapp, name: student.full_name }, ASK_LIVE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Message ${student.full_name} on WhatsApp`}
                    className={`${buttonLook("plain")} shrink-0`}
                  >
                    <MessageCircle size={16} aria-hidden /> Message
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* The newest students */}
        <Card
          title="Newest students"
          action={<a href="#students" className="text-sm font-semibold text-[#5b21b6] hover:underline">See all</a>}
        >
          {students.length === 0 ? (
            <Empty>{wait ? "Loading..." : "Nobody has joined yet. Share learn.phantomiretechnologies.com to begin."}</Empty>
          ) : (
            <ul className="divide-y divide-[#eeebf4] px-5 pt-1 pb-3">
              {students.slice(0, 6).map((student) => (
                <li key={student.id} className="flex items-baseline justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-medium">{student.full_name}</p>
                    <p className="truncate text-sm text-[#5a5766]">{student.campus || "No school given"}</p>
                  </div>
                  <p className="shrink-0 text-sm text-[#5a5766]">{niceDate(student.created_at)}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
