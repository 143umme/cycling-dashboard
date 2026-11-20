import { useEffect, useState } from "react";
import { ClipboardPenLine, Save, Trash2 } from "lucide-react";
import type { Athlete } from "@/lib/athleteData";

interface PhysioCommentsProps {
  athlete: Athlete;
}

const storageKey = (athleteId: number) => `cycling-dashboard:physio-comments:${athleteId}`;

export default function PhysioComments({ athlete }: PhysioCommentsProps) {
  const [comments, setComments] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = window.localStorage.getItem(storageKey(athlete.id));
    setComments(existing ?? "");
    setSaved(false);
  }, [athlete.id]);

  const saveComments = () => {
    window.localStorage.setItem(storageKey(athlete.id), comments.trim());
    setComments(comments.trim());
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const clearComments = () => {
    window.localStorage.removeItem(storageKey(athlete.id));
    setComments("");
    setSaved(false);
  };

  return (
    <section className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700">
            <ClipboardPenLine size={20} />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-800">Physio assessment notes</h2>
            <p className="mt-1 text-sm text-slate-500">
              Record the athlete’s overall results, priorities, and follow-up recommendations.
            </p>
          </div>
        </div>
        <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-700">
          Private browser note
        </span>
      </div>

      <textarea
        value={comments}
        onChange={(event) => {
          setComments(event.target.value);
          setSaved(false);
        }}
        placeholder="Example: Overall progress is positive. Monitor right hip control during high-load sprint work and repeat the CMJ in four weeks."
        className="mt-4 min-h-32 w-full resize-y rounded-xl border border-amber-200 bg-white/90 p-3 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
        aria-label={`Physio comments for ${athlete.name}`}
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Notes are stored locally in this browser and are linked to {athlete.name}.
        </p>
        <div className="flex items-center gap-2">
          {comments && (
            <button
              type="button"
              onClick={clearComments}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-white hover:text-red-600"
            >
              <Trash2 size={14} /> Clear
            </button>
          )}
          <button
            type="button"
            onClick={saveComments}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-amber-700 active:scale-[0.98]"
          >
            <Save size={14} /> {saved ? "Saved" : "Save notes"}
          </button>
        </div>
      </div>
    </section>
  );
}
