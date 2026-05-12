"use client";
import { useFadeIn } from "@/hooks/useFadeIn";
import SectionHeader from "./SectionHeader";
import { CERTS } from "@/lib/data";

export default function Certs() {
  const ref = useFadeIn<HTMLElement>();

  return (
    <section
      id="certs"
      ref={ref}
      className="fade-in relative z-10 py-20 px-6"
      style={{ background: "var(--bg2)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Certifications"
          title={
            <>
              Credentials &amp; <span className="grad-text">Achievements</span>
            </>
          }
          sub="Proof of the grind — validated skills from industry leaders"
        />

        <div
          className="grid gap-6"
          style={{ gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))" }}
        >
          {CERTS.map((c) => (
            <div
              key={c.name}
              className="card-hover rounded-2xl p-6 flex flex-col"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="text-[2.5rem] mb-4">{c.badge}</div>
              <p
                className="text-[.7rem] font-bold uppercase tracking-wider mb-1"
                style={{ color: "var(--accent)" }}
              >
                {c.issuer}
              </p>
              <p className="text-[.92rem] font-bold leading-snug mb-2">
                {c.name}
              </p>
              <p
                className="text-[.72rem] mt-auto pt-3"
                style={{
                  color: "var(--text3)",
                  borderTop: "1px solid var(--border)",
                }}
              >
                {c.date}
              </p>
              <span
                className="inline-flex items-center gap-1 text-[.66rem] font-bold px-2 py-0.5 rounded-lg mt-2 w-fit"
                style={
                  c.status === "active"
                    ? {
                        background: "rgba(6,214,160,.12)",
                        color: "var(--accent3)",
                        border: "1px solid rgba(6,214,160,.2)",
                      }
                    : {
                        background: "rgba(245,158,11,.12)",
                        color: "var(--accent4)",
                        border: "1px solid rgba(245,158,11,.2)",
                      }
                }
              >
                {c.status === "active" ? "✓ Earned" : "⏳ In Progress"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
