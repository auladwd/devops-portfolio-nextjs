"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

const ROLES = [
  "scalable MERN apps",
  "CI/CD pipelines",
  "Docker containers",
  "Kubernetes clusters",
  "cloud infrastructure",
  "automated deployments",
];

const TERM_LINES = [
  { prompt: true, text: "docker build -t myapp .", color: "" },
  { prompt: false, text: "✓ Successfully built 3a9f2c1d", color: "#4ade80" },
  { prompt: true, text: "kubectl apply -f deploy.yaml", color: "" },
  { prompt: false, text: "✓ deployment/myapp created", color: "#4ade80" },
  { prompt: true, text: "terraform plan -out=tfplan", color: "" },
  {
    prompt: false,
    text: "→ 3 to add, 0 to change, 0 to destroy",
    color: "var(--accent4)",
  },
  { prompt: true, text: "gh workflow run ci.yml", color: "" },
  { prompt: false, text: "✓ CI/CD pipeline triggered 🚀", color: "#4ade80" },
];

const TECH_BADGES = [
  "🐳 Docker",
  "☸ Kubernetes",
  "☁ AWS",
  "⚡ Node.js",
  "⚛ React",
  "🔧 CI/CD",
  "🐧 Linux",
  "🔁 Terraform",
];

export default function Hero() {
  const typedRef = useRef<HTMLSpanElement>(null);
  const state = useRef({ ri: 0, ci: 0, del: false });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const el = typedRef.current;
      if (!el) return;
      const { ri, ci, del } = state.current;
      const cur = ROLES[ri];
      if (!del) {
        el.textContent = cur.slice(0, ci + 1);
        state.current.ci++;
        if (state.current.ci === cur.length) {
          state.current.del = true;
          timer = setTimeout(tick, 1800);
          return;
        }
      } else {
        el.textContent = cur.slice(0, ci - 1);
        state.current.ci--;
        if (state.current.ci === 0) {
          state.current.del = false;
          state.current.ri = (ri + 1) % ROLES.length;
        }
      }
      timer = setTimeout(tick, state.current.del ? 50 : 80);
    }
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative z-10 flex items-center min-h-screen px-6 pt-24 pb-16 max-w-6xl mx-auto"
    >
      {/* Left content */}
      <div className="flex-1 max-w-xl">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 text-[.75rem] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6"
          style={{
            background: "rgba(79,142,247,.1)",
            border: "1px solid rgba(79,142,247,.3)",
            color: "var(--accent)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
            style={{ background: "var(--accent3)" }}
          />
          Open to DevOps &amp; Cloud Roles
        </div>

        {/* Heading */}
        <h1
          className="font-extrabold leading-[1.15] mb-3"
          style={{
            fontSize: "clamp(2.2rem,5vw,3.5rem)",
            letterSpacing: "-1.5px",
          }}
        >
          Hi, I&apos;m
          <br />
          <span className="grad-text">Md. Aulad Hossen</span>
        </h1>

        {/* Typewriter */}
        <p
          className="mb-5 min-h-8"
          style={{
            fontSize: "clamp(1rem,2.5vw,1.3rem)",
            color: "var(--text2)",
          }}
        >
          I build{" "}
          <span
            ref={typedRef}
            style={{ color: "var(--accent3)", fontWeight: 600 }}
          />
          <span className="animate-blink" style={{ color: "var(--accent)" }}>
            |
          </span>
        </p>

        {/* Description */}
        <p
          className="text-[.95rem] leading-relaxed mb-8 max-w-lg"
          style={{ color: "var(--text2)" }}
        >
          Full Stack MERN Developer transitioning into DevOps &amp; Cloud
          Engineering. I craft scalable web apps and automate everything from
          code to cloud — Docker, Kubernetes, AWS, CI/CD pipelines, and beyond.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-3 mb-10">
          <Link
            href="#projects"
            className="inline-block text-[.88rem] font-semibold text-white px-6 py-2.5 rounded-lg transition-all duration-200 hover:opacity-85 hover:-translate-y-0.5"
            style={{ background: "var(--grad)" }}
          >
            View My Work
          </Link>
          <Link
            href="#contact"
            className="inline-block text-[.88rem] font-semibold px-6 py-2.5 rounded-lg transition-all duration-200 hover:bg-[rgba(79,142,247,.1)] hover:-translate-y-0.5"
            style={{
              color: "var(--accent)",
              border: "1px solid var(--accent)",
            }}
          >
            Contact Me
          </Link>
        </div>

        {/* Stats */}
        <div
          className="flex gap-8 pt-6"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          {[
            { num: "15+", label: "Projects" },
            { num: "2+", label: "Years Dev" },
            { num: "5+", label: "Certs" },
            { num: "∞", label: "Coffee ☕" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-[1.6rem] font-extrabold grad-text">
                {s.num}
              </div>
              <div
                className="text-[.72rem] uppercase tracking-wider"
                style={{ color: "var(--text3)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — terminal */}
      <div className="hidden lg:flex flex-1 justify-center items-center pl-12">
        <div>
          <div
            className="animate-float rounded-xl p-5 w-full max-w-[400px]"
            style={{
              background: "#0d1117",
              border: "1px solid var(--border2)",
              fontFamily: "'JetBrains Mono','Fira Code',monospace",
              fontSize: ".8rem",
            }}
          >
            {/* Title bar */}
            <div
              className="flex items-center gap-2 mb-4 pb-3"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <div
                  key={c}
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: c }}
                />
              ))}
              <span
                className="flex-1 text-center text-[.72rem]"
                style={{ color: "var(--text3)" }}
              >
                aulad@devops:~
              </span>
            </div>

            {/* Lines */}
            {TERM_LINES.map((line, i) => (
              <div key={i} className="mb-1.5 leading-relaxed">
                {line.prompt && (
                  <span style={{ color: "var(--accent3)" }}>$ </span>
                )}
                <span style={{ color: line.color || "var(--text)" }}>
                  {line.text}
                </span>
              </div>
            ))}
          </div>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2 mt-4">
            {TECH_BADGES.map((t) => (
              <span
                key={t}
                className="text-[.72rem] font-semibold px-3 py-1 rounded-full transition-all duration-200 hover:-translate-y-0.5 cursor-default"
                style={{
                  background: "var(--card2)",
                  border: "1px solid var(--border)",
                  color: "var(--text2)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
