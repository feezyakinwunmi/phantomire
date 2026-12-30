"use client";

/**
 * ADMIN
 * ---------------------------------------------------------------
 * This file does three things only:
 *   1. checks who is logged in
 *   2. draws the menu
 *   3. shows the chosen section
 *
 * Each section is its own file in ./sections. To add one, make the
 * file, then add a line to MENU and a line to the list at the bottom.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import {
  CalendarDays,
  CreditCard,
  ExternalLink,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  Ticket,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { supabase } from "../lib/supabase";
import type { LearnStudent } from "../lib/learnCodes";
import { loadStudents } from "./ui/learn";
import { Button } from "./ui";
import Login from "./sections/Login";
import Overview from "./sections/Overview";
import Students from "./sections/Students";
import Codes from "./sections/Codes";
import Ambassadors from "./sections/Ambassadors";
import Events from "./sections/Events";
import Payments from "./sections/Payments";

/* ---------- The menu ---------- */

type Section = "overview" | "students" | "codes" | "ambassadors" | "events" | "payments";

const MENU: { group: string; items: { id: Section; name: string; icon: LucideIcon }[] }[] = [
  {
    group: "",
    items: [{ id: "overview", name: "Overview", icon: LayoutDashboard }],
  },
  {
    group: "Phantomire Learn",
    items: [
      { id: "students", name: "Students", icon: GraduationCap },
      { id: "codes", name: "Ambassador codes", icon: Ticket },
    ],
  },
  {
    group: "Website",
    items: [
      { id: "ambassadors", name: "Ambassadors", icon: Users },
      { id: "events", name: "Events", icon: CalendarDays },
    ],
  },
  {
    group: "Money",
    items: [{ id: "payments", name: "Payments", icon: CreditCard }],
  },
];

const SECTIONS = MENU.flatMap((part) => part.items.map((item) => item.id));

/** The section is kept in the address (/admin#students), so a refresh stays on it. */
const sectionFromAddress = (): Section => {
  const id = window.location.hash.slice(1) as Section;
  return SECTIONS.includes(id) ? id : "overview";
};

export default function Admin() {
  const [checking, setChecking] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const [section, setSection] = useState<Section>("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  // The students are used by three sections, so they are loaded once, here
  const [students, setStudents] = useState<LearnStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  /* ---------- Who is logged in ---------- */

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setChecking(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  /* ---------- The address ---------- */

  useEffect(() => {
    const follow = () => {
      setSection(sectionFromAddress());
      setMenuOpen(false);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  /* ---------- The students ---------- */

  const userId = user?.id;

  const reload = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    try {
      setStudents(await loadStudents());
    } catch (error) {
      console.error(error);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userId) reload();
  }, [userId, reload]);

  /* ---------- Messages at the bottom of the screen ---------- */

  const messageBox = useRef<HTMLDivElement>(null);

  const notify = useCallback((text: string, type: "success" | "error") => setMessage({ text, type }), []);

  useEffect(() => {
    const box = messageBox.current;
    if (!message || !box) return;

    // Opening it again puts it in front of any form that is open
    if (box.matches(":popover-open")) box.hidePopover();
    box.showPopover();

    const timer = window.setTimeout(() => setMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [message]);

  /* ---------- What to show ---------- */

  if (checking) return <main className="grid min-h-dvh place-items-center bg-[#f7f6fa] text-[#5a5766]">Loading...</main>;
  if (!user) return <Login />;

  // Students share the same login system. Their accounts see nothing here, so say so clearly.
  if (students.some((student) => student.id === user.id)) {
    return (
      <main className="grid min-h-dvh place-items-center bg-[#f7f6fa] p-6 text-center">
        <div>
          <h1 className="text-xl font-bold">This is a student account</h1>
          <p className="mt-2 mb-5 text-[#5a5766]">Log out, then log in with the admin email.</p>
          <Button look="main" onClick={() => supabase.auth.signOut({ scope: "local" })}>Log out</Button>
        </div>
      </main>
    );
  }

  const learn = { students, loading, failed, reload };

  return (
    <div className="min-h-dvh bg-[#f7f6fa] text-[#14121c] lg:pl-60">
      {/* Top bar, on phones only */}
      <div className="sticky top-0 z-30 flex items-center justify-between bg-[#1c0b3a] px-4 py-3 text-white lg:hidden">
        <Brand />
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="admin-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="rounded-lg p-2 hover:bg-white/10"
        >
          {menuOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {/* Tap outside the menu to close it */}
      {menuOpen && <div className="fixed inset-0 z-30 bg-[#14121c]/60 lg:hidden" onClick={() => setMenuOpen(false)} />}

      {/* The menu */}
      <aside
        id="admin-menu"
        className={`fixed inset-y-0 left-0 z-40 w-60 flex-col overflow-y-auto bg-[#1c0b3a] p-4 text-white lg:flex ${menuOpen ? "flex" : "hidden"}`}
      >
        <div className="px-2 pt-1 pb-6"><Brand /></div>

        <nav aria-label="Admin" className="flex-1 space-y-5">
          {MENU.map((part) => (
            <div key={part.group}>
              {part.group && <p className="mb-1.5 px-3 text-[13px] text-[#b7a6d6]">{part.group}</p>}
              <ul className="space-y-0.5">
                {part.items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={section === item.id ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-white ${
                        section === item.id ? "bg-white text-[#1c0b3a]" : "text-[#e4dbf4] hover:bg-white/10"
                      }`}
                    >
                      <item.icon size={18} aria-hidden />
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-6 space-y-0.5 border-t border-white/15 pt-4 text-[15px]">
          <a href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[#e4dbf4] hover:bg-white/10">
            <ExternalLink size={18} aria-hidden /> Open website
          </a>
          <button
            type="button"
            onClick={() => supabase.auth.signOut({ scope: "local" })}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[#e4dbf4] hover:bg-white/10"
          >
            <LogOut size={18} aria-hidden /> Log out
          </button>
        </div>
      </aside>

      {/* The chosen section */}
      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-8 lg:py-10">
        {section === "overview" && <Overview {...learn} />}
        {section === "students" && <Students {...learn} />}
        {section === "codes" && <Codes {...learn} />}
        {section === "ambassadors" && <Ambassadors showMessage={notify} />}
        {section === "events" && <Events notify={notify} />}
        {section === "payments" && <Payments />}
      </main>

      {/* Messages. A popover, because a normal box would hide behind an open form */}
      <div
        ref={messageBox}
        popover="manual"
        role="status"
        className="pointer-events-none fixed inset-x-4 top-auto bottom-5 m-0 w-auto justify-center bg-transparent open:flex"
      >
        {message && (
          <p className={`rounded-lg px-5 py-3 text-[15px] font-medium text-white shadow-lg ${message.type === "success" ? "bg-[#14121c]" : "bg-red-700"}`}>
            {message.text}
          </p>
        )}
      </div>
    </div>
  );
}

function Brand() {
  return (
    <span className="flex items-center gap-2.5 font-bold">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" className="h-7 w-auto" />
      Phantomire
    </span>
  );
}
