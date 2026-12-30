"use client";

/** AMBASSADORS: who shows on the website's Ambassadors page. */

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { supabase } from "../../lib/supabase";
import { AMBASSADORS, schools, type AmbassadorRow } from "../../lib/ambassadors";
import { deletePicture, uploadPicture } from "../ui/upload";
import { Button, Card, ConfirmDelete, Dialog, Empty, errorText, Field, inputLook, PageHead, type Notify } from "../ui";

type Form = {
  first_name: string;
  last_name: string;
  nickname: string;
  university: string;
  campus: string;
  short: string;
  roles: string;
  photo_url: string;
  focus: string;
  published: boolean;
  sort_order: number;
};

const EMPTY: Form = {
  first_name: "",
  last_name: "",
  nickname: "",
  university: "",
  campus: "",
  short: "",
  roles: "",
  photo_url: "",
  focus: "50% 30%",
  published: true,
  sort_order: 0,
};

const FOCUS = [
  { label: "Top", value: "50% 15%" },
  { label: "Upper", value: "50% 30%" },
  { label: "Centre", value: "50% 50%" },
];

export default function Ambassadors({ showMessage }: { showMessage: Notify }) {
  const [rows, setRows] = useState<AmbassadorRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [tableMissing, setTableMissing] = useState(false);
  const [editing, setEditing] = useState<AmbassadorRow | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Form>(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState("all");
  const [removing, setRemoving] = useState<AmbassadorRow | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("ambassadors")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) {
      console.error(error);
      // 42P01 = relation does not exist; PGRST205 = table not in schema cache
      setTableMissing(error.code === "42P01" || error.code === "PGRST205");
      if (error.code !== "42P01" && error.code !== "PGRST205") showMessage(error.message, "error");
    } else {
      setTableMissing(false);
      setRows((data ?? []) as AmbassadorRow[]);
    }
    setLoading(false);
  }, [showMessage]);

  useEffect(() => {
    load();
  }, [load]);

  /** Every school we know about, so new ambassadors can reuse one with a click. */
  const knownSchools = useMemo(() => {
    const map = new Map<string, { university: string; campus: string; short: string }>();
    for (const a of AMBASSADORS) map.set(a.short, { university: a.university, campus: a.campus, short: a.short });
    for (const r of rows) if (!map.has(r.short)) map.set(r.short, { university: r.university, campus: r.campus, short: r.short });
    return Array.from(map.values());
  }, [rows]);

  const counts = useMemo(() => {
    const hard = schools(AMBASSADORS);
    const map = new Map<string, number>(hard.map((s) => [s.short, s.count]));
    for (const r of rows) if (r.published) map.set(r.short, (map.get(r.short) ?? 0) + 1);
    return map;
  }, [rows]);

  const visibleRows = filter === "all" ? rows : rows.filter((r) => r.short === filter);
  const visibleHard = filter === "all" ? AMBASSADORS : AMBASSADORS.filter((a) => a.short === filter);

  const openNew = () => {
    setEditing(null);
    const last = rows[rows.length - 1];
    // Pre-fill the school of the last one added: ambassadors usually come in batches per campus.
    setForm(last ? { ...EMPTY, university: last.university, campus: last.campus, short: last.short } : EMPTY);
    setOpen(true);
  };

  const openEdit = (r: AmbassadorRow) => {
    setEditing(r);
    setForm({
      first_name: r.first_name,
      last_name: r.last_name ?? "",
      nickname: r.nickname ?? "",
      university: r.university,
      campus: r.campus ?? "",
      short: r.short,
      roles: (r.roles ?? []).join("\n"),
      photo_url: r.photo_url,
      focus: r.focus || "50% 30%",
      published: r.published,
      sort_order: r.sort_order ?? 0,
    });
    setOpen(true);
  };

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const address = await uploadPicture(file, "ambassadors", true);
      setForm((f) => ({ ...f, photo_url: address }));
    } catch (err: unknown) {
      console.error(err);
      showMessage(errorText(err, "The photo did not upload. Try again."), "error");
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    const payload = {
      first_name: form.first_name.trim(),
      last_name: form.last_name.trim(),
      nickname: form.nickname.trim() || null,
      university: form.university.trim(),
      campus: form.campus.trim(),
      short: form.short.trim(),
      roles: form.roles.split("\n").map((r) => r.trim()).filter(Boolean),
      photo_url: form.photo_url,
      focus: form.focus,
      published: form.published,
      sort_order: Number(form.sort_order) || 0,
    };
    if (!payload.first_name) return showMessage("Write their first name.", "error");
    if (!payload.university || !payload.short) return showMessage("Write the school and its short name.", "error");
    if (!payload.photo_url) return showMessage("Add a photo first.", "error");

    setSaving(true);
    try {
      const { error } = editing
        ? await supabase.from("ambassadors").update(payload).eq("id", editing.id)
        : await supabase.from("ambassadors").insert(payload);
      if (error) throw error;
      // Swapped photo: clean up the old file.
      if (editing && editing.photo_url !== payload.photo_url) {
        await deletePicture(editing.photo_url);
      }
      showMessage(editing ? "Ambassador saved" : "Ambassador added", "success");
      setOpen(false);
      setEditing(null);
      load();
    } catch (err: unknown) {
      showMessage(errorText(err, "The ambassador was not saved. Try again."), "error");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (r: AmbassadorRow) => {
    setRemoving(null);
    const { error } = await supabase.from("ambassadors").delete().eq("id", r.id);
    if (error) return showMessage(error.message, "error");
    await deletePicture(r.photo_url);
    showMessage("Ambassador deleted", "success");
    load();
  };

  const togglePublished = async (r: AmbassadorRow) => {
    const { error } = await supabase.from("ambassadors").update({ published: !r.published }).eq("id", r.id);
    if (error) return showMessage(error.message, "error");
    load();
  };

  if (tableMissing) {
    return (
      <>
        <PageHead title="Ambassadors" />
        <Card className="p-6">
          <h2 className="font-semibold">One-time setup needed</h2>
          <p className="mt-2 text-[15px] text-[#5a5766]">
            The ambassadors table isn&rsquo;t in Supabase yet. Open the SQL Editor there, paste what is in{" "}
            <code>supabase/ambassadors.sql</code>, run it, then check again.
          </p>
          <Button look="main" onClick={load} className="mt-4">Check again</Button>
        </Card>
      </>
    );
  }

  const live = AMBASSADORS.length + rows.filter((r) => r.published).length;

  /** Small round choices, such as the school or the face position. */
  const choice = (on: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm font-medium ${on ? "border-[#5b21b6] bg-[#5b21b6] text-white" : "border-[#cfc8de] bg-white hover:bg-[#f3f0f8]"}`;

  return (
    <>
      <PageHead title="Ambassadors" note="A new ambassador shows on the website within about a minute.">
        <Button look="main" onClick={openNew}>
          <Plus size={16} aria-hidden /> Add ambassador
        </Button>
      </PageHead>

      <select aria-label="School" value={filter} onChange={(e) => setFilter(e.target.value)} className={`${inputLook} mb-4 sm:max-w-64`}>
        <option value="all">All schools ({live} on the website)</option>
        {Array.from(counts.entries()).map(([short, n]) => (
          <option key={short} value={short}>{short} ({n})</option>
        ))}
      </select>

      {/* ---------- Added here ---------- */}
      {visibleRows.length === 0 ? (
        <Card><Empty>{loading ? "Loading..." : "Nobody has been added here yet. Press Add ambassador to begin."}</Empty></Card>
      ) : (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4 xl:grid-cols-4">
          {visibleRows.map((r) => (
            <li key={r.id} className="flex flex-col overflow-hidden rounded-xl border border-[#e5e1ee] bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={r.photo_url}
                alt=""
                loading="lazy"
                className={`aspect-square w-full bg-[#ece7f5] object-cover ${r.published ? "" : "opacity-40 grayscale"}`}
                style={{ objectPosition: r.focus ?? undefined }}
              />
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <h2 className="text-[15px] leading-snug font-semibold">{r.first_name} {r.last_name}</h2>
                <p className="mt-0.5 text-sm text-[#5a5766]">{r.short}{!r.published && ", hidden"}</p>
                {(r.roles ?? []).length > 0 && <p className="mt-2 line-clamp-2 text-sm text-[#5a5766]">{(r.roles ?? []).join(", ")}</p>}
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  <Button onClick={() => openEdit(r)} className="px-3 py-1.5">Edit</Button>
                  <Button onClick={() => togglePublished(r)} className="px-3 py-1.5">{r.published ? "Hide" : "Show"}</Button>
                  <Button look="danger" onClick={() => setRemoving(r)} className="px-3 py-1.5">Delete</Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* ---------- Written in the code ---------- */}
      {visibleHard.length > 0 && (
        <Card title={`Built into the website (${visibleHard.length})`} className="mt-6">
          <p className="px-5 pt-1 text-sm text-[#5a5766]">These always show. They are changed in the code, not here.</p>
          <ul className="grid gap-x-6 gap-y-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleHard.map((a) => (
              <li key={a.id} className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.photo} alt="" loading="lazy" className="size-10 rounded-full object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-medium">{a.firstName} {a.lastName}</p>
                  <p className="text-sm text-[#5a5766]">{a.short}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* ---------- The form ---------- */}
      {open && (
        <Dialog
          title={editing ? "Edit ambassador" : "Add ambassador"}
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button look="main" onClick={save} disabled={saving || uploading}>
                {saving ? "Saving..." : editing ? "Save ambassador" : "Add ambassador"}
              </Button>
            </>
          }
        >
          {/* Photo */}
          <div className="flex flex-col gap-5 sm:flex-row">
            <div className="grid size-36 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#ece7f5] text-sm text-[#5a5766]">
              {form.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={form.photo_url} alt="" className="size-full object-cover" style={{ objectPosition: form.focus }} />
              ) : (
                "No photo"
              )}
            </div>
            <div className="flex-1 space-y-4">
              <Field label="Photo" hint={uploading ? "Uploading..." : "Use the portrait, not the flyer. It is cut to a square."}>
                <input type="file" accept="image/*" onChange={handlePhoto} disabled={uploading} className={inputLook} />
              </Field>
              <div role="group" aria-label="Face position" className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-medium">Face position</span>
                {FOCUS.map((f) => (
                  <button key={f.value} type="button" aria-pressed={form.focus === f.value} onClick={() => setForm({ ...form, focus: f.value })} className={choice(form.focus === f.value)}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Name */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="First line of the name">
              <input value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} placeholder="Bakare" className={inputLook} />
            </Field>
            <Field label="The rest of the name">
              <input value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} placeholder="Semiat Omotola" className={inputLook} />
            </Field>
          </div>
          <Field label="Nickname (optional)">
            <input value={form.nickname} onChange={(e) => setForm({ ...form, nickname: e.target.value })} className={inputLook} />
          </Field>

          {/* School */}
          <div role="group" aria-label="School" className="space-y-4">
            {knownSchools.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-medium">School</span>
                {knownSchools.map((k) => (
                  <button
                    key={k.short}
                    type="button"
                    aria-pressed={form.short === k.short}
                    onClick={() => setForm({ ...form, university: k.university, campus: k.campus, short: k.short })}
                    className={choice(form.short === k.short)}
                  >
                    {k.short}
                  </button>
                ))}
                <button type="button" onClick={() => setForm({ ...form, university: "", campus: "", short: "" })} className={choice(false)}>
                  Another school
                </button>
              </div>
            )}
            <Field label="Full name of the school">
              <input value={form.university} onChange={(e) => setForm({ ...form, university: e.target.value })} placeholder="Lagos State University" className={inputLook} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Campus (optional)">
                <input value={form.campus} onChange={(e) => setForm({ ...form, campus: e.target.value })} placeholder="Epe Campus" className={inputLook} />
              </Field>
              <Field label="Short name" hint="Write it the same way for everybody from this school.">
                <input value={form.short} onChange={(e) => setForm({ ...form, short: e.target.value })} placeholder="LASU Epe" className={inputLook} />
              </Field>
            </div>
          </div>

          <Field label="What they do (optional)" hint="One on each line.">
            <textarea
              rows={3}
              value={form.roles}
              onChange={(e) => setForm({ ...form, roles: e.target.value })}
              placeholder={"P.R.O, SPE LASU Chapter\nAssistant Head of Class"}
              className={inputLook}
            />
          </Field>

          <div className="grid items-start gap-4 sm:grid-cols-2">
            <Field label="Position" hint="A lower number shows first.">
              <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} className={inputLook} />
            </Field>
            <label className="flex items-center gap-2.5 text-[15px] sm:pt-9">
              <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="size-4 accent-[#5b21b6]" />
              Show on the website
            </label>
          </div>
        </Dialog>
      )}

      {removing && (
        <ConfirmDelete what={`${removing.first_name} ${removing.last_name}`} onYes={() => remove(removing)} onNo={() => setRemoving(null)} />
      )}
    </>
  );
}
