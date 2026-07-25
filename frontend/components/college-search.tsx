"use client";

import { FormEvent, useRef, useState } from "react";

import { searchColleges } from "@/lib/api";
import type { CollegeSearchItem } from "@/lib/types";

function coverageLabel(value: string | null) {
  if (!value) return "Coverage unknown";
  return value.replaceAll("_", " ");
}

function CollegeResult({ college }: { college: CollegeSearchItem }) {
  const location = [college.city, college.state].filter(Boolean).join(", ");

  return (
    <article className="group rounded-3xl border border-black/8 bg-white p-5 shadow-[0_18px_55px_rgba(26,50,43,0.07)] transition hover:-translate-y-0.5 hover:border-emerald-900/20">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
            {college.school_id}
          </p>
          <h3 className="text-lg font-bold leading-snug text-slate-950">{college.school_name}</h3>
          <p className="mt-2 text-sm text-slate-600">{location || "Location not reported"}</p>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-950/7 px-3 py-1.5 text-[11px] font-bold capitalize text-emerald-950">
          {coverageLabel(college.coverage_status)}
        </span>
      </div>
    </article>
  );
}

export function CollegeSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CollegeSearchItem[]>([]);
  const [sourceUrl, setSourceUrl] = useState("https://www.collegedata.fyi");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = query.trim();
    if (cleaned.length < 2) {
      setError("Enter at least two characters.");
      return;
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const data = await searchColleges(cleaned, controller.signal);
      setResults(data.results);
      setSourceUrl(data.source_url);
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === "AbortError") return;
      setResults([]);
      setError(caught instanceof Error ? caught.message : "College search failed.");
    } finally {
      if (controllerRef.current === controller) setLoading(false);
    }
  }

  return (
    <section id="college-search" className="rounded-[2rem] border border-white/70 bg-white/78 p-5 shadow-[0_30px_100px_rgba(23,59,52,0.12)] backdrop-blur md:p-8">
      <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Live institution directory</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 md:text-3xl">
            Search U.S. colleges
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-slate-600">
          Results preserve the upstream Common Data Set coverage label. Funding and admissions fit scoring are deliberately not guessed in Sprint 1.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="college-query">
          College name, alias, or city
        </label>
        <input
          id="college-query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try MIT, Purdue, or Boston"
          autoComplete="off"
          className="min-h-14 flex-1 rounded-2xl border border-slate-300 bg-white px-5 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-emerald-800 focus:ring-4 focus:ring-emerald-900/10"
        />
        <button
          type="submit"
          disabled={loading}
          className="min-h-14 rounded-2xl bg-emerald-950 px-7 font-bold text-white shadow-lg shadow-emerald-950/15 transition hover:bg-emerald-900 disabled:cursor-wait disabled:opacity-65"
        >
          {loading ? "Searching…" : "Search colleges"}
        </button>
      </form>

      {error && (
        <div role="alert" className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
          {error} Make sure the FastAPI backend is running on port 8000.
        </div>
      )}

      {!error && !loading && results.length === 0 && (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center">
          <p className="font-semibold text-slate-800">Your source-aware college results will appear here.</p>
          <p className="mt-2 text-sm text-slate-500">Search by institution name, common alias, or city.</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              {results.length} result{results.length === 1 ? "" : "s"}
            </p>
            <a className="text-xs font-bold text-emerald-900 underline decoration-emerald-900/25 underline-offset-4" href={sourceUrl} target="_blank" rel="noreferrer">
              Data: CollegeData.FYI
            </a>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {results.map((college) => (
              <CollegeResult key={college.school_id} college={college} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
