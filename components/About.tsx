"use client";
import { useFadeIn } from "@/hooks/useFadeIn";
import SectionHeader from "./SectionHeader";
import { SKILLS } from "@/lib/data";

const AVATAR_TAGS = [
  "MERN Stack",
  "Docker",
  "Kubernetes",
  "AWS",
  "CI/CD",
  "Linux",
];

export default function About() {
  const sectionRef = useFadeIn<HTMLElement>();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="fade-in relative z-10 py-20 px-6 max-w-6xl mx-auto"
    >
      <SectionHeader
        tag="About Me"
        title={
          <>
            The <span className="grad-text">Developer Behind</span> the Code
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Avatar card */}
        <div
          className="rounded-2xl p-8 text-center"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-extrabold text-white mx-auto mb-4"
            style={{ background: "var(--grad)" }}
          >
            AH
          </div>
          <p className="text-[1.05rem] font-bold mb-1">Md. Aulad Hossen</p>
          <p
            className="text-[.82rem] font-semibold mb-4"
            style={{ color: "var(--accent)" }}
          >
            Full Stack → DevOps Engineer
          </p>
          <div className="flex flex-wrap gap-1.5 justify-center">
            {AVATAR_TAGS.map((t) => (
              <span
                key={t}
                className="text-[.7rem] font-semibold px-2.5 py-0.5 rounded-full"
                style={{
                  background: "rgba(79,142,247,.1)",
                  border: "1px solid rgba(79,142,247,.2)",
                  color: "var(--accent)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Text + skill bars */}
        <div>
          <h3 className="text-[1.25rem] font-bold mb-3">
            Building Products. Automating Infrastructure.
          </h3>
          <p
            className="text-[.9rem] leading-[1.9] mb-4"
            style={{ color: "var(--text2)" }}
          >
            I&apos;m a Full Stack MERN Developer with 2+ years of experience
            building production-ready web applications. Now I&apos;m bridging
            the gap between development and operations — containerizing apps,
            automating pipelines, and architecting scalable cloud
            infrastructure.
          </p>
          <p
            className="text-[.9rem] leading-[1.9] mb-6"
            style={{ color: "var(--text2)" }}
          >
            My goal: become a complete{" "}
            <strong style={{ color: "var(--accent)" }}>
              Cloud DevOps Engineer
            </strong>{" "}
            who can ship features fast <em>and</em> ensure they run reliably at
            scale.
          </p>

          {/* Skill bars */}
          <div className="space-y-4">
            {SKILLS.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-[.78rem] font-semibold mb-1.5">
                  <span>{s.label}</span>
                  <span style={{ color: "var(--text3)" }}>{s.pct}%</span>
                </div>
                <div
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ background: "var(--bg3)" }}
                >
                  <div className="skill-fill" style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
