"use client";
import { useMemo } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";
import SectionHeader from "./SectionHeader";
import { LANGS } from "@/lib/data";

const STATS = [
  { num: "847", label: "Total Commits" },
  { num: "34", label: "Repositories" },
  { num: "127", label: "PRs Merged" },
  { num: "89", label: "Issues Solved" },
];

const CONTRIB_LEVELS = ["#1a2340", "#1e3a6e", "#2563eb", "#4f8ef7", "#93c5fd"];

function ContribGrid() {
  const cols = useMemo(
    () =>
      Array.from({ length: 26 }, (_, w) =>
        Array.from({ length: 7 }, (_, d) => ({
          key: `${w}-${d}`,
          color: CONTRIB_LEVELS[Math.floor(Math.random() * 5)],
        })),
      ),
    [],
  );

  return (
    <div className="flex gap-[3px] overflow-x-auto">
      {cols.map((col, w) => (
        <div key={w} className="flex flex-col gap-[3px]">
          {col.map((cell) => (
            <div
              key={cell.key}
              className="w-[11px] h-[11px] rounded-[2px] transition-opacity duration-200 hover:opacity-70"
              style={{ background: cell.color }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function GitHub() {
  const ref = useFadeIn<HTMLElement>();

  return (
    <section id="github" ref={ref} className="fade-in relative z-10 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="GitHub"
          title={
            <>
              Code <span className="grad-text">Activity</span>
            </>
          }
          sub="Shipping code daily — tracking the journey one commit at a time"
        />

        {/* Stat cards */}
        <div
          className="grid gap-4 mb-8"
          style={{ gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))" }}
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="card-hover rounded-xl p-5 text-center"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="text-[2rem] font-extrabold grad-text">
                {s.num}
              </div>
              <div
                className="text-[.72rem] uppercase tracking-wider mt-1"
                style={{ color: "var(--text3)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Languages + contrib */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Languages */}
          <div
            className="rounded-xl p-6"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <p className="text-[.85rem] font-bold mb-5">Top Languages</p>
            {LANGS.map((l) => (
              <div key={l.name} className="flex items-center gap-3 mb-3.5">
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: l.color }}
                />
                <span className="text-[.82rem] font-semibold flex-1">
                  {l.name}
                </span>
                <div
                  className="flex-2 h-1.5 rounded-full overflow-hidden"
                  style={{ background: "var(--bg3)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ background: l.color, width: `${l.pct}%` }}
                  />
                </div>
                <span
                  className="text-[.72rem] min-w-[32px] text-right"
                  style={{ color: "var(--text3)" }}
                >
                  {l.pct}%
                </span>
              </div>
            ))}
          </div>

          {/* Contribution graph */}
          <div
            className="rounded-xl p-6 overflow-hidden"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <p
              className="text-[.8rem] font-semibold mb-4"
              style={{ color: "var(--text2)" }}
            >
              Contribution Graph — Last 6 Months
            </p>
            <ContribGrid />
          </div>
        </div>
      </div>
    </section>
  );
}
