"use client";

import { useState } from "react";
import {
  ROADMAP_QUARTERS,
  TIMELINE_MATRIX,
  type QuarterId,
} from "@/lib/program-data";
import { CalendarIcon } from "./Icons";

const QUARTERS: QuarterId[] = ["Q1", "Q2", "Q3", "Q4"];

export function RoadmapSection() {
  const [activeQuarter, setActiveQuarter] = useState<QuarterId>("Q1");
  const [matrixFilter, setMatrixFilter] = useState<"ALL" | QuarterId>("ALL");

  const currentQuarter =
    ROADMAP_QUARTERS.find((q) => q.id === activeQuarter) ?? ROADMAP_QUARTERS[0];

  const filteredMatrix =
    matrixFilter === "ALL"
      ? TIMELINE_MATRIX
      : TIMELINE_MATRIX.filter((item) => item.quarter === matrixFilter);

  return (
    <section id="roadmap" className="py-20 sm:py-28 bg-canvas">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-sage-wash px-3.5 py-1.5 text-[12px] font-semibold text-forest-800">
              <CalendarIcon className="h-3.5 w-3.5" />
              Roadmap &amp; Jadwal Pelaksanaan • 1 Tahun
            </div>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-forest-950 leading-[1.15]">
              Empat kuartal menuju desa ekspor berkelanjutan
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-secondary">
              Pelaksanaan program periode Januari – Desember 2027 terbagi dalam 4 kuartal yang saling berkesinambungan, mulai dari fondasi ekosistem hingga replikasi nasional.
            </p>
          </div>
          <div className="font-mono text-[12.5px] text-ink-muted">
            15 kegiatan terstruktur • Q1 – Q4
          </div>
        </div>

        {/* Quarter tabs */}
        <div
          className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4"
          role="tablist"
          aria-label="Pilih kuartal roadmap"
        >
          {ROADMAP_QUARTERS.map((quarter) => {
            const isActive = quarter.id === activeQuarter;
            return (
              <button
                key={quarter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveQuarter(quarter.id)}
                className={`group rounded-2xl border p-4 sm:p-5 text-left transition-all cursor-pointer ${
                  isActive
                    ? "border-forest-900 bg-forest-900 text-cream shadow-[0_12px_32px_rgba(13,51,34,0.16)]"
                    : "border-line bg-surface text-ink hover:border-forest-700/40 hover:bg-sage-wash/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[12px] font-semibold ${
                      isActive ? "text-gold-100" : "text-emerald-accent"
                    }`}
                  >
                    {quarter.id}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isActive ? "text-white/70" : "text-ink-muted"
                    }`}
                  >
                    {quarter.months}
                  </span>
                </div>
                <p
                  className={`mt-2 text-[15px] font-bold leading-snug ${
                    isActive ? "text-white" : "text-forest-950"
                  }`}
                >
                  {quarter.label}
                </p>
                <p
                  className={`mt-1 text-[12.5px] leading-snug line-clamp-2 ${
                    isActive ? "text-white/78" : "text-ink-secondary"
                  }`}
                >
                  {quarter.theme}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active quarter detail panel */}
        <div
          role="tabpanel"
          className="mt-6 rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_rgba(17,34,25,0.04)]"
        >
          <div className="flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-600">
                {currentQuarter.label} ({currentQuarter.months})
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-[28px] font-semibold text-forest-950">
                {currentQuarter.theme}
              </h3>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-sage-wash px-3.5 py-1.5 font-mono text-[12px] font-medium text-forest-800">
              {currentQuarter.activities.length} Kegiatan Utama
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {currentQuarter.activities.map((activity, idx) => (
              <div
                key={activity.title}
                className="flex gap-4 rounded-2xl border border-sage-border/70 bg-canvas/70 p-5 sm:p-6"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-forest-900 font-mono text-[13px] font-semibold text-gold-100">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h4 className="text-[16px] font-bold leading-snug text-forest-950">
                    {activity.title}
                  </h4>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-secondary">
                    {activity.description}
                  </p>
                  {activity.subItems && (
                    <ul className="mt-3 space-y-1.5">
                      {activity.subItems.map((sub) => (
                        <li
                          key={sub}
                          className="flex items-start gap-2.5 text-[13.5px] text-forest-900"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-accent"
                            aria-hidden="true"
                          />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Full 15-activity Timeline Matrix */}
        <div className="mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-forest-950">
                Matriks Jadwal Pelaksanaan
              </h3>
              <p className="mt-1 text-[14.5px] text-ink-secondary">
                Ringkasan distribusi 15 program kegiatan sepanjang tahun 2027.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter matriks jadwal">
              <button
                type="button"
                onClick={() => setMatrixFilter("ALL")}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[12px] font-medium transition-colors cursor-pointer ${
                  matrixFilter === "ALL"
                    ? "bg-forest-900 text-cream"
                    : "bg-surface text-ink-secondary border border-line hover:bg-sage-wash"
                }`}
              >
                Semua
              </button>
              {QUARTERS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setMatrixFilter(q)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[12px] font-medium transition-colors cursor-pointer ${
                    matrixFilter === q
                      ? "bg-forest-900 text-cream"
                      : "bg-surface text-ink-secondary border border-line hover:bg-sage-wash"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_4px_20px_rgba(17,34,25,0.03)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="bg-forest-900 text-cream">
                    <th className="py-4 pl-6 pr-4 text-[13px] font-semibold tracking-wide">
                      Program Kegiatan
                    </th>
                    {QUARTERS.map((q) => (
                      <th
                        key={q}
                        className="w-24 py-4 px-3 text-center font-mono text-[12.5px] font-semibold"
                      >
                        {q}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filteredMatrix.map((row, index) => (
                    <tr
                      key={row.name}
                      className={
                        index % 2 === 1 ? "bg-sage-wash/35 hover:bg-sage-wash/65 transition-colors" : "hover:bg-sage-wash/40 transition-colors"
                      }
                    >
                      <td className="py-3.5 pl-6 pr-4 text-[14px] font-medium text-ink">
                        <span className="mr-3 font-mono text-[12px] text-ink-muted">
                          {String(TIMELINE_MATRIX.indexOf(row) + 1).padStart(2, "0")}
                        </span>
                        {row.name}
                      </td>
                      {QUARTERS.map((q) => (
                        <td key={q} className="py-3.5 px-3 text-center">
                          {row.quarter === q ? (
                            <span
                              className="inline-flex h-5 w-8 items-center justify-center rounded-md bg-emerald-accent shadow-xs"
                              title={`Dijadwalkan pada ${q}`}
                              aria-label={`Aktif pada ${q}`}
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-gold-100" />
                            </span>
                          ) : (
                            <span className="inline-block h-1 w-1 rounded-full bg-line" aria-hidden="true" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
