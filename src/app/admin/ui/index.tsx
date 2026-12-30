"use client";

/**
 * ADMIN: the shared pieces
 * ---------------------------------------------------------------
 * Every section is built from these, so a change here changes the
 * whole admin. Colours:
 *   ink #14121c   muted #5a5766   line #e5e1ee   page #f7f6fa
 *   violet #5b21b6 (buttons, links)   night #1c0b3a (the menu)
 */

import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { X } from "lucide-react";

/* ---------- Buttons ---------- */

const LOOKS = {
  main: "bg-[#5b21b6] text-white hover:bg-[#4a1a96]",
  plain: "border border-[#d5cfe2] bg-white text-[#14121c] hover:bg-[#f3f0f8]",
  danger: "border border-red-200 bg-white text-red-700 hover:bg-red-50",
};

/** Links that should look like buttons can use this too. */
export const buttonLook = (look: keyof typeof LOOKS = "plain") =>
  `inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ` +
  `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b21b6] ` +
  `disabled:cursor-not-allowed disabled:opacity-60 ${LOOKS[look]}`;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { look?: keyof typeof LOOKS };

export function Button({ look = "plain", className = "", type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={`${buttonLook(look)} ${className}`} {...rest} />;
}

/* ---------- Page heading and cards ---------- */

export function PageHead({ title, note, children }: { title: string; note?: ReactNode; children?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {note && <p className="mt-1 max-w-2xl text-[15px] text-[#5a5766]">{note}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}

export function Card({ title, action, children, className = "" }: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-xl border border-[#e5e1ee] bg-white ${className}`}>
      {title && (
        <div className="flex items-center justify-between gap-4 px-5 pt-4">
          <h2 className="font-semibold">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** What to show when a list has nothing in it, or could not be loaded. */
export function Empty({ children }: { children: ReactNode }) {
  return <p className="px-5 py-12 text-center text-[15px] text-[#5a5766]">{children}</p>;
}

/* ---------- Tables ---------- */

export const tableLook = {
  head: "border-b border-[#e5e1ee] bg-[#faf9fc] text-left text-sm text-[#5a5766]",
  th: "px-3 first:pl-5 last:pr-5 sm:px-5 py-3 font-medium whitespace-nowrap",
  body: "divide-y divide-[#eeebf4] text-[15px]",
  td: "px-3 first:pl-5 last:pr-5 sm:px-5 py-3.5 align-top",
};

/* ---------- Forms ---------- */

export const inputLook =
  "w-full rounded-lg border border-[#cfc8de] bg-white px-3 py-2.5 text-[15px] text-[#14121c] " +
  "placeholder:text-[#8b8799] focus:border-[#5b21b6] focus:outline-2 focus:outline-[#5b21b6]/30";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-sm text-[#5a5766]">{hint}</span>}
    </label>
  );
}

/* ---------- Dialog ---------- */

/** Uses the browser's own dialog, so Escape and the Tab key behave properly. */
export function Dialog({ title, onClose, children, footer }: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer: ReactNode;
}) {
  const box = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = box.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={box}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      aria-label={title}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-white p-0 text-[#14121c] backdrop:bg-[#14121c]/60"
    >
      <div className="flex max-h-[88dvh] flex-col">
        <div className="flex items-center justify-between border-b border-[#e5e1ee] px-6 py-4">
          <h2 className="text-lg font-bold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-[#f3f0f8]">
            <X size={18} />
          </button>
        </div>
        <div className="space-y-5 overflow-y-auto px-6 py-5">{children}</div>
        <div className="flex justify-end gap-2 border-t border-[#e5e1ee] px-6 py-4">{footer}</div>
      </div>
    </dialog>
  );
}

/** "Are you sure?" before something is deleted for good. */
export function ConfirmDelete({ what, note, onYes, onNo }: {
  what: string;
  note?: string;
  onYes: () => void;
  onNo: () => void;
}) {
  return (
    <Dialog
      title={`Delete ${what}?`}
      onClose={onNo}
      footer={
        <>
          <Button onClick={onNo}>Keep it</Button>
          <Button look="danger" onClick={onYes}>Delete</Button>
        </>
      }
    >
      <p className="text-[15px]">{note ?? "It will be removed from the website. You can't undo this."}</p>
    </Dialog>
  );
}

/* ---------- Small helpers ---------- */

export type Notify = (text: string, type: "success" | "error") => void;

/** 14 Jan 2027, always in Nigerian time. */
export const niceDate = (moment: string) => {
  const date = new Date(moment);
  return Number.isNaN(date.getTime())
    ? moment
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Lagos" });
};

export const errorText = (error: unknown, otherwise: string) =>
  error && typeof error === "object" && "message" in error ? String(error.message) : otherwise;
