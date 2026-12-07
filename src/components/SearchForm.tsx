"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { CATEGORIES, CITY } from "@/lib/categories";

type Props = {
  initialQ?: string;
  initialCategory?: string;
  compact?: boolean;
};

export function SearchForm({ initialQ = "", initialCategory = "", compact }: Props) {
  const router = useRouter();
  const [q, setQ] = useState(initialQ);
  const [category, setCategory] = useState(initialCategory);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (category) params.set("category", category);
    params.set("city", CITY);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form className={compact ? "search-form compact" : "search-form"} onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="search-q">
        Search ads
      </label>
      <input
        id="search-q"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={`Search in ${CITY}…`}
        autoComplete="off"
      />
      <label className="sr-only" htmlFor="search-cat">
        Category
      </label>
      <select id="search-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.label}
          </option>
        ))}
      </select>
      <button type="submit" className="btn btn-primary">
        Search
      </button>
    </form>
  );
}
