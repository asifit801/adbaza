"use client";

import { FormEvent, useState } from "react";

const REASONS = [
  "Suspected scam / fraud",
  "Wrong category",
  "Spam or duplicate",
  "Inappropriate content",
  "Item already sold / unavailable",
  "Other",
];

export function ReportForm({ listingId }: { listingId: string }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch(`/api/listings/${listingId}/report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reason: String(form.get("reason")),
          details: String(form.get("details") || ""),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return <p className="muted">Thanks — we received your report.</p>;
  }

  if (!open) {
    return (
      <button type="button" className="linkish danger" onClick={() => setOpen(true)}>
        Report this listing
      </button>
    );
  }

  return (
    <form className="stack-form report-form" onSubmit={onSubmit}>
      <label>
        Reason
        <select name="reason" required defaultValue="">
          <option value="" disabled>
            Select a reason
          </option>
          {REASONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>
      <label>
        Details (optional)
        <textarea name="details" rows={3} placeholder="Anything that helps us check this ad" />
      </label>
      {error && <p className="form-error">{error}</p>}
      <div className="btn-row">
        <button type="submit" className="btn btn-secondary" disabled={loading}>
          {loading ? "Sending…" : "Submit report"}
        </button>
        <button type="button" className="linkish" onClick={() => setOpen(false)}>
          Cancel
        </button>
      </div>
    </form>
  );
}
