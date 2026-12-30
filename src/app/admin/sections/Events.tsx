"use client";

/** EVENTS: what shows on the website's Events page and home page. */

import { useCallback, useEffect, useState, type ChangeEvent } from "react";
import { CalendarDays, Plus } from "lucide-react";
import { supabase } from "../../lib/supabase";
import { deletePicture, uploadPicture } from "../ui/upload";
import {
  Button, Card, ConfirmDelete, Dialog, Empty, errorText, Field, inputLook, niceDate, PageHead, type Notify,
} from "../ui";

/** The form. Its names are the column names in the "events" table. */
const EMPTY_FORM = {
  title: "",
  short_desc: "",
  description: "",
  date: "",
  time: "",
  location: "",
  reg_url: "",
  image_url: "",
  is_phantomire: true,
  host: "",
};

type EventForm = typeof EMPTY_FORM;
type EventRow = { id: string | number } & { [Key in keyof EventForm]: EventForm[Key] | null };

const isPast = (date: string | null) => Boolean(date) && new Date(`${date!.slice(0, 10)}T23:59:59+01:00`).getTime() < Date.now();

export default function Events({ notify }: { notify: Notify }) {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  // null: the form is closed. id is empty for a new event.
  const [editing, setEditing] = useState<{ id: EventRow["id"] | null; form: EventForm } | null>(null);
  const [removing, setRemoving] = useState<EventRow | null>(null);
  const [busy, setBusy] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("events").select("*").order("date", { ascending: false });
    setEvents((data ?? []) as EventRow[]);
    setFailed(Boolean(error));
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const change = (part: Partial<EventForm>) =>
    setEditing((now) => (now ? { ...now, form: { ...now.form, ...part } } : now));

  const edit = (event: EventRow) =>
    setEditing({
      id: event.id,
      form: {
        title: event.title ?? "",
        short_desc: event.short_desc ?? "",
        description: event.description ?? "",
        date: /^\d{4}-\d{2}-\d{2}/.test(event.date ?? "") ? event.date!.slice(0, 10) : (event.date ?? ""),
        time: /^\d{2}:\d{2}/.test(event.time ?? "") ? event.time!.slice(0, 5) : (event.time ?? ""),
        location: event.location ?? "",
        reg_url: event.reg_url ?? "",
        image_url: event.image_url ?? "",
        is_phantomire: event.is_phantomire ?? true,
        host: event.host ?? "",
      },
    });

  const choosePicture = async (input: ChangeEvent<HTMLInputElement>) => {
    const file = input.target.files?.[0];
    input.target.value = "";
    if (!file) return;

    setBusy("picture");
    try {
      change({ image_url: await uploadPicture(file, "events") });
    } catch (error) {
      notify(errorText(error, "The picture did not upload. Try again."), "error");
    } finally {
      setBusy("");
    }
  };

  const save = async () => {
    if (!editing) return;
    const { id, form } = editing;

    if (!form.title.trim()) return notify("Give the event a name.", "error");
    if (!form.date) return notify("Choose the date of the event.", "error");

    // An empty time must be saved as nothing, not as empty text
    const row = { ...form, title: form.title.trim(), time: form.time || null };

    setBusy("save");
    const { error } = id === null
      ? await supabase.from("events").insert(row)
      : await supabase.from("events").update(row).eq("id", id);
    setBusy("");

    if (error) return notify(errorText(error, "The event was not saved. Try again."), "error");

    notify(id === null ? "Event added" : "Event saved", "success");
    setEditing(null);
    load();
  };

  const remove = async (event: EventRow) => {
    setRemoving(null);
    const { error } = await supabase.from("events").delete().eq("id", event.id);
    if (error) return notify(errorText(error, "The event was not deleted."), "error");

    if (event.image_url) await deletePicture(event.image_url);
    notify("Event deleted", "success");
    load();
  };

  return (
    <>
      <PageHead title="Events" note="These show on the website's home page and Events page.">
        <Button look="main" onClick={() => setEditing({ id: null, form: EMPTY_FORM })}>
          <Plus size={16} aria-hidden /> Add event
        </Button>
      </PageHead>

      {failed ? (
        <Card><Empty>The events could not be loaded. Refresh the page to try again.</Empty></Card>
      ) : events.length === 0 ? (
        <Card><Empty>{loading ? "Loading..." : "No events yet. Add one and it will show on the website."}</Empty></Card>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <li key={event.id} className="flex flex-col overflow-hidden rounded-xl border border-[#e5e1ee] bg-white">
              <div className="grid aspect-[16/9] place-items-center bg-[#ece7f5] text-[#8b7bb0]">
                {event.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={event.image_url} alt="" loading="lazy" className="size-full object-cover" />
                ) : (
                  <CalendarDays size={32} aria-hidden />
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-sm text-[#5a5766]">
                  {event.date ? niceDate(event.date) : "No date"}{isPast(event.date) && " (past)"}
                </p>
                <h2 className="mt-1 font-semibold">{event.title}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-[#5a5766]">{event.location || event.short_desc}</p>
                <div className="mt-auto flex gap-2 pt-4">
                  <Button onClick={() => edit(event)}>Edit</Button>
                  <Button look="danger" onClick={() => setRemoving(event)}>Delete</Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* The form */}
      {editing && (
        <Dialog
          title={editing.id === null ? "Add event" : "Edit event"}
          onClose={() => setEditing(null)}
          footer={
            <>
              <Button onClick={() => setEditing(null)}>Cancel</Button>
              <Button look="main" onClick={save} disabled={busy !== ""}>
                {busy === "save" ? "Saving..." : editing.id === null ? "Add event" : "Save event"}
              </Button>
            </>
          }
        >
          <Field label="Name of the event">
            <input value={editing.form.title} onChange={(e) => change({ title: e.target.value })} className={inputLook} />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Date">
              <input
                type={editing.form.date && !/^\d{4}-\d{2}-\d{2}$/.test(editing.form.date) ? "text" : "date"}
                value={editing.form.date}
                onChange={(e) => change({ date: e.target.value })}
                className={inputLook}
              />
            </Field>
            <Field label="Start time (optional)">
              <input
                type={editing.form.time && !/^\d{2}:\d{2}$/.test(editing.form.time) ? "text" : "time"}
                value={editing.form.time}
                onChange={(e) => change({ time: e.target.value })}
                className={inputLook}
              />
            </Field>
          </div>

          <Field label="Place">
            <input value={editing.form.location} onChange={(e) => change({ location: e.target.value })} placeholder="LASU Epe, or Online" className={inputLook} />
          </Field>

          <Field label="One short sentence" hint="Shows on the event's card.">
            <input value={editing.form.short_desc} onChange={(e) => change({ short_desc: e.target.value })} className={inputLook} />
          </Field>

          <Field label="More details (optional)">
            <textarea rows={4} value={editing.form.description} onChange={(e) => change({ description: e.target.value })} className={inputLook} />
          </Field>

          <Field label="Registration link (optional)">
            <input type="url" value={editing.form.reg_url} onChange={(e) => change({ reg_url: e.target.value })} placeholder="https://" className={inputLook} />
          </Field>

          <div>
            {editing.form.image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={editing.form.image_url} alt="" className="mb-3 max-h-52 w-full rounded-lg object-cover" />
            )}
            <Field label={editing.form.image_url ? "Change the picture" : "Picture (optional)"} hint={busy === "picture" ? "Uploading..." : undefined}>
              <input type="file" accept="image/*" onChange={choosePicture} disabled={busy !== ""} className={inputLook} />
            </Field>
          </div>

          <label className="flex items-center gap-2.5 text-[15px]">
            <input
              type="checkbox"
              checked={editing.form.is_phantomire}
              onChange={(e) => change({ is_phantomire: e.target.checked })}
              className="size-4 accent-[#5b21b6]"
            />
            This is a Phantomire event
          </label>

          {!editing.form.is_phantomire && (
            <Field label="Who is hosting it?">
              <input value={editing.form.host} onChange={(e) => change({ host: e.target.value })} className={inputLook} />
            </Field>
          )}
        </Dialog>
      )}

      {removing && <ConfirmDelete what={`"${removing.title}"`} onYes={() => remove(removing)} onNo={() => setRemoving(null)} />}
    </>
  );
}
