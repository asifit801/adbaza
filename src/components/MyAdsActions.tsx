"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function MyAdsActions({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function patch(next: "sold" | "active" | "deleted") {
    setBusy(true);
    const res = await fetch(`/api/listings/${id}`, {
      method: next === "deleted" ? "DELETE" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: next === "deleted" ? undefined : JSON.stringify({ status: next }),
    });
    setBusy(false);
    if (res.ok) {
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      alert(data.error || "Action failed");
    }
  }

  return (
    <div className="my-ads-actions">
      <Link href={`/listing/${id}/edit`} className="btn btn-secondary">
        Edit
      </Link>
      {status === "active" ? (
        <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => patch("sold")}>
          Mark sold
        </button>
      ) : (
        <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => patch("active")}>
          Relist
        </button>
      )}
      <button type="button" className="btn btn-ghost danger" disabled={busy} onClick={() => patch("deleted")}>
        Delete
      </button>
    </div>
  );
}
