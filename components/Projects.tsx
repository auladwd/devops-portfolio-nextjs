"use client";
import { useState } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";
import SectionHeader from "./SectionHeader";
import { PROJECTS } from "@/lib/data";

const FILTERS = [
  { key: "all", label: "All Projects" },
  { key: "mern", label: "MERN Stack" },
  { key: "devops", label: "DevOps" },
  { key: "aws", label: "AWS / Cloud" },
];

const TAG_STYLES: Record<string, React.CSSProperties> = {
  mern: {
    background: "rgba(79,142,247,.12)",
    color: "var(--accent)",
    border: "1px solid rgba(79,142,247,.2)",
  },
  devops: {
    background: "rgba(6,214,160,.12)",
    color: "var(--accent3)",
    border: "1px solid rgba(6,214,160,.2)",
  },
  aws: {
    background: "rgba(245,158,11,.12)",
    color: "var(--accent4)",
    border: "1px solid rgba(245,158,11,.2)",
  },
  docker: {
    background: "rgba(124,58,237,.12)",
    color: "#a78bfa",
    border: "1px solid rgba(124,58,237,.2)",
  },
};

export default function Projects() {
  const [active, setActive] = useState("all");
  const ref = useFadeIn<HTMLElement>();
  const filtered =
    active === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === active);

  return (
    <section
      id="projects"
      ref={ref}
      className="fade-in relative z-10 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Projects"
          title={
            <>
              Things I&apos;ve <span className="grad-text">Built</span>
            </>
          }
          sub="Real-world projects spanning full-stack apps to containerized cloud deployments"
        />

        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className="text-[.8rem] px-4 py-1.5 rounded-full cursor-pointer transition-all duration-200"
              style={{
                background: active === key ? "var(--grad)" : "var(--card)",
                border: `1px solid ${active === key ? "transparent" : "var(--border)"}`,
                color: active === key ? "#fff" : "var(--text2)",
                fontFamily: "inherit",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div
          className="grid gap-6"
          style={{ gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))" }}
        >
          {filtered.map((p) => (
            <article
              key={p.title}
              className="card-hover relative rounded-2xl overflow-hidden"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              {/* Category badge */}
              <span
                className="absolute top-3 right-3 text-[.62rem] font-bold uppercase px-2 py-0.5 rounded-lg"
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  color: "var(--text3)",
                }}
              >
                {p.cat}
              </span>

              {/* Header */}
              <div
                className="p-6 pb-4"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: p.color }}
                  >
                    {p.icon}
                  </div>
                  <div className="flex gap-2">
                    {["⬡ Demo", "◈ GitHub"].map((lbl) => (
                      <span
                        key={lbl}
                        className="text-[.7rem] px-2 py-1 rounded-md cursor-pointer transition-colors duration-200 hover:text-(--accent)"
                        style={{
                          background: "var(--bg3)",
                          border: "1px solid var(--border)",
                          color: "var(--text2)",
                        }}
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="text-[.95rem] font-bold mb-1.5">{p.title}</h3>
                <p
                  className="text-[.82rem] leading-relaxed"
                  style={{ color: "var(--text2)" }}
                >
                  {p.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="p-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[.66rem] font-bold px-2 py-0.5 rounded-lg"
                    style={TAG_STYLES[p.cat] ?? TAG_STYLES.docker}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
