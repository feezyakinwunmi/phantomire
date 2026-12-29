/* =====================================================================
   STUDENT ACCOUNTS
   Sign up, log in, and remember which lessons have been passed.
   It talks to Supabase with plain requests, so there is no big library
   for students to download.
   ===================================================================== */
{
  const { db: URL_, key: KEY } = document.body.dataset;
  const SAVED = "learn-session";

  const read = () => { try { return JSON.parse(localStorage.getItem(SAVED)); } catch { return null; } };
  const save = (session) => { try { session ? localStorage.setItem(SAVED, JSON.stringify(session)) : localStorage.removeItem(SAVED); } catch { /* storage blocked */ } };

  let session = read();

  /** Send a request. Errors come back with words a student can understand. */
  async function send(path, { method = "GET", body, token } = {}) {
    if (!URL_) throw new Error("Accounts are not connected yet. Please come back soon.");

    let answer;
    try {
      answer = await fetch(URL_ + path, {
        method,
        headers: { apikey: KEY, "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
        body: body && JSON.stringify(body),
      });
    } catch {
      throw new Error("No connection. Check your network and try again.");
    }

    const text = await answer.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { /* not a normal answer: the code below explains it */ }

    if (!answer.ok) {
      // The database says "message", the login service says "msg"
      const reason = data?.message || data?.msg || data?.error_description;
      const problem = new Error(reason || `Something went wrong (code ${answer.status}). Please try again.`);
      problem.status = answer.status;
      problem.code = data?.error_code || data?.code;
      throw problem;
    }
    return data;
  }

  const keep = (data) => {
    session = { access: data.access_token, refresh: data.refresh_token, until: Date.now() + data.expires_in * 1000, id: data.user.id };
    save(session);
  };

  /** A valid pass for the database, renewed quietly when it is about to end. */
  async function token() {
    session = read() ?? session;
    if (!session) return null;

    if (session.until - Date.now() < 60_000) {
      try {
        keep(await send("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: { refresh_token: session.refresh } }));
      } catch (problem) {
        if (problem.status) { session = null; save(null); return null; } // the login has ended
        throw problem;
      }
    }
    return session.access;
  }

  window.Account = {
    /** Is a login remembered on this phone? */
    saved: () => Boolean(session),

    async logIn(email, password) {
      try {
        keep(await send("/auth/v1/token?grant_type=password", { method: "POST", body: { email: email.trim().toLowerCase(), password } }));
      } catch (problem) {
        if (problem.code === "invalid_credentials") throw new Error("That email and password do not match. Please try again.");
        throw problem;
      }
    },

    async signUp(details) {
      await send("/functions/v1/sign-up", { method: "POST", body: details });

      // The account exists now, so a problem here must not send them back to sign up again
      try {
        await this.logIn(details.email, details.password);
      } catch (problem) {
        throw new Error(`Your account is ready, but we could not log you in. Press "Log in" below. (${problem.message})`);
      }
    },

    /** Add student details to a login that has none. */
    async complete(details) {
      await send("/functions/v1/sign-up", { method: "POST", token: await token(), body: { ...details, complete: true } });
    },

    /** Lessons opened on this phone, newest first. A course counts as started once a lesson is opened. */
    opened() { try { return JSON.parse(localStorage.getItem("learn-opened")) ?? []; } catch { return []; } },
    open(lesson) {
      const course = lesson.split("/")[0];
      try { localStorage.setItem("learn-opened", JSON.stringify([course, ...this.opened().filter((id) => id !== course)])); } catch { /* storage blocked */ }
    },

    async logOut() {
      const pass = session?.access;
      session = null;
      save(null);
      try { Object.keys(localStorage).filter((name) => name.startsWith("learn-draft") || name === "learn-opened").forEach((name) => localStorage.removeItem(name)); } catch { /* nothing saved */ }
      if (pass) await send("/auth/v1/logout?scope=local", { method: "POST", token: pass }).catch(() => {});
    },

    /** The student and the lessons and tests they have finished, or null if logged out. */
    async me() {
      const pass = await token();
      if (!pass) return null;

      const [students, progress] = await Promise.all([
        send("/rest/v1/learn_students?select=full_name,campus,interested_in,wants_live_class,created_at&id=eq." + session.id, { token: pass }),
        send("/rest/v1/learn_progress?select=lesson_id,passed_at&order=passed_at&student_id=eq." + session.id, { token: pass }),
      ]);
      const student = students[0] ?? {};
      return {
        known: Boolean(students[0]), // false for a login that has no student details, such as an admin
        name: student.full_name ?? "Student",
        campus: student.campus ?? "",
        wanted: student.interested_in,
        liveClass: Boolean(student.wants_live_class),
        since: student.created_at,
        passed: progress.map((row) => row.lesson_id).filter((id) => !id.startsWith("daily/")), // lessons and session tests
        daily: progress.map((row) => row.lesson_id).filter((id) => id.startsWith("daily/")),    // days they answered today's question
        days: progress.map((row) => row.passed_at),
      };
    },

    async pass(lesson_id, attempts) {
      try {
        await send("/rest/v1/learn_progress", { method: "POST", token: await token(), body: { lesson_id, attempts } });
      } catch (problem) {
        if (problem.code === "23503") throw new Error("Finish your student details on your profile first, so we can save this.");
        if (problem.code !== "23505") throw problem; // 23505: already passed, which is fine
      }
    },

    /** Change the student's own details: campus and wants_live_class. */
    async update(details) {
      await send("/rest/v1/learn_students?id=eq." + session.id, { method: "PATCH", token: await token(), body: details });
    },
  };
}
