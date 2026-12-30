"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "../../lib/supabase";
import { Button, Field, inputLook } from "../ui";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  const logIn = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setProblem("");

    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });

    // When it works, page.tsx notices by itself and opens the dashboard
    if (error) {
      setProblem(error.message === "Invalid login credentials" ? "The email or password is wrong." : error.message);
      setBusy(false);
    }
  };

  return (
    <main className="grid min-h-dvh place-items-center bg-[#1c0b3a] p-4 text-[#14121c]">
      <form onSubmit={logIn} className="w-full max-w-sm space-y-5 rounded-2xl bg-white p-7">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Phantomire" className="h-9 w-auto" />
          <h1 className="mt-5 text-xl font-bold">Log in to admin</h1>
        </div>

        <Field label="Email">
          <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={inputLook} />
        </Field>

        <Field label="Password">
          <input
            type={show ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputLook}
          />
        </Field>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} className="size-4 accent-[#5b21b6]" />
          Show password
        </label>

        {problem && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{problem}</p>}

        <Button type="submit" look="main" disabled={busy} className="w-full py-2.5">
          {busy ? "Logging in..." : "Log in"}
        </Button>
      </form>
    </main>
  );
}
