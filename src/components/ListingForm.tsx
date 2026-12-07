"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AREAS, CATEGORIES, CITY } from "@/lib/categories";

type Initial = {
  id?: string;
  title?: string;
  description?: string;
  pricePkr?: number;
  category?: string;
  area?: string;
  phone?: string;
  whatsapp?: string | null;
  images?: string[];
};

export function ListingForm({ initial }: { initial?: Initial }) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>(initial?.images ?? []);
  const [uploading, setUploading] = useState(false);

  async function onUpload(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setError("");
    try {
      const form = new FormData();
      Array.from(files).slice(0, 6 - images.length).forEach((f) => form.append("files", f));
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setImages((prev) => [...prev, ...data.urls].slice(0, 6));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const payload = {
      title: String(form.get("title") || ""),
      description: String(form.get("description") || ""),
      pricePkr: Number(form.get("pricePkr") || 0),
      category: String(form.get("category") || ""),
      area: String(form.get("area") || ""),
      phone: String(form.get("phone") || ""),
      whatsapp: String(form.get("whatsapp") || "") || null,
      images,
      city: CITY,
    };

    try {
      const res = await fetch(isEdit ? `/api/listings/${initial!.id}` : "/api/listings", {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save");
      router.push(`/listing/${data.listing.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save");
      setLoading(false);
    }
  }

  return (
    <form className="stack-form" onSubmit={onSubmit}>
      <label>
        Title
        <input name="title" required minLength={5} defaultValue={initial?.title} placeholder="e.g. Honda CG 125 2022" />
      </label>
      <label>
        Category
        <select name="category" required defaultValue={initial?.category || ""}>
          <option value="" disabled>
            Choose category
          </option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Price (PKR)
        <input
          name="pricePkr"
          type="number"
          min={0}
          required
          defaultValue={initial?.pricePkr ?? ""}
          placeholder="0 for free / negotiable"
        />
      </label>
      <label>
        Area in {CITY}
        <select name="area" required defaultValue={initial?.area || ""}>
          <option value="" disabled>
            Choose area
          </option>
          {AREAS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </label>
      <label>
        Description
        <textarea
          name="description"
          required
          minLength={20}
          rows={6}
          defaultValue={initial?.description}
          placeholder="Condition, extras, meetup notes…"
        />
      </label>
      <div className="form-row">
        <label>
          Phone
          <input name="phone" required minLength={10} defaultValue={initial?.phone} placeholder="03xxxxxxxxx" />
        </label>
        <label>
          WhatsApp (optional)
          <input name="whatsapp" minLength={10} defaultValue={initial?.whatsapp ?? ""} placeholder="03xxxxxxxxx" />
        </label>
      </div>

      <div className="upload-block">
        <p className="labelish">Photos (up to 6)</p>
        <input
          type="file"
          accept="image/*"
          multiple
          disabled={uploading || images.length >= 6}
          onChange={(e) => onUpload(e.target.files)}
        />
        {uploading && <p className="muted">Uploading…</p>}
        {images.length > 0 && (
          <div className="thumb-row">
            {images.map((src) => (
              <div key={src} className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" />
                <button
                  type="button"
                  className="thumb-remove"
                  onClick={() => setImages((prev) => prev.filter((x) => x !== src))}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {error && <p className="form-error">{error}</p>}
      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Saving…" : isEdit ? "Save changes" : "Publish ad"}
      </button>
    </form>
  );
}
