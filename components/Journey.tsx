"use client";
import { useFadeIn } from "@/hooks/useFadeIn";
import SectionHeader from "./SectionHeader";
import { TIMELINE } from "@/lib/data";

export default function Journey() {
  const ref = useFadeIn<HTMLElement>();

  return (
    <section
      id="journey"
      ref={ref}
      className="fade-in relative z-10 py-20 px-6"
      style={{ background: "var(--bg2)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="My Journey"
          title={
            <>
              DevOps <span className="grad-text">Learning Path</span>
            </>
          }
          sub="From writing React components to orchestrating Kubernetes clusters"
        />

        {/* Timeline */}
        <div className="relative pl-8 timeline-line">
          {TIMELINE.map((t, i) => (
            <div key={i} className="relative mb-8 pl-6">
              {/* Dot */}
              <div
                className="absolute left-[-2.6rem] top-1 w-3.5 h-3.5 rounded-full"
                style={{
                  background: "var(--grad)",
                  border: "2px solid var(--bg)",
                }}
              />

              <div
                className="rounded-xl p-5 transition-colors duration-200 hover:border-(--border2)"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              >
                <p
                  className="text-[.7rem] font-bold uppercase tracking-wider mb-1"
                  style={{ color: "var(--accent)" }}
                >
                  {t.date}
                </p>
                <h3 className="text-[.92rem] font-bold mb-1.5">{t.title}</h3>
                <p
                  className="text-[.82rem] leading-relaxed"
                  style={{ color: "var(--text2)" }}
                >
                  {t.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {t.chips.map((c) => (
                    <span
                      key={c}
                      className="text-[.66rem] font-semibold px-2 py-0.5 rounded-lg"
                      style={{
                        background: "var(--bg3)",
                        color: "var(--text2)",
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
