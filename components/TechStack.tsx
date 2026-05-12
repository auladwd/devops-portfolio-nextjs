"use client";
import { useState } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";
import SectionHeader from "./SectionHeader";
import { STACK } from "@/lib/data";

const CATS = [
  { key: "all", label: "All" },
  { key: "mern", label: "MERN Stack" },
  { key: "devops", label: "DevOps" },
  { key: "cloud", label: "Cloud" },
  { key: "tools", label: "Tools" },
];

export default function TechStack() {
  const [active, setActive] = useState("all");
  const ref = useFadeIn<HTMLElement>();
  const filtered =
    active === "all" ? STACK : STACK.filter((s) => s.cat === active);

  return (
    <section
      id="stack"
      ref={ref}
      className="fade-in relative z-10 py-20 px-6"
      style={{ background: "var(--bg2)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Tech Stack"
          title={
            <>
              Tools I <span className="grad-text">Work With</span>
            </>
          }
          sub="From frontend to cloud infrastructure — my growing arsenal of technologies"
        />

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {CATS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className="text-[.78rem] px-4 py-1.5 rounded-full cursor-pointer transition-all duration-200"
              style={{
                background:
                  active === key ? "rgba(79,142,247,.1)" : "var(--card)",
                border: `1px solid ${active === key ? "var(--accent)" : "var(--border)"}`,
                color: active === key ? "var(--accent)" : "var(--text2)",
                fontFamily: "inherit",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: "repeat(auto-fill,minmax(120px,1fr))" }}
        >
          {filtered.map((s) => (
            <div
              key={s.n}
              className="card-hover rounded-xl p-5 text-center cursor-default"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="text-3xl mb-2">{s.i}</div>
              <div
                className="text-[.76rem] font-bold mb-0.5"
                style={{ color: "var(--text)" }}
              >
                {s.n}
              </div>
              <div className="text-[.66rem]" style={{ color: "var(--text3)" }}>
                {s.c}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
