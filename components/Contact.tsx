"use client";
import { useState } from "react";
import Link from "next/link";
import { useFadeIn } from "@/hooks/useFadeIn";
import SectionHeader from "./SectionHeader";

const CONTACT_LINKS = [
  {
    icon: "📧",
    label: "Email Me",
    sub: "auladinfo@email.com",
    href: "mailto:auladinfo@email.com",
    bg: "rgba(79,142,247,.1)",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    sub: "linkedin.com/in/auladwd/",
    href: "https://linkedin.com/in/auladwd/",
    bg: "rgba(6,214,160,.1)",
  },
  {
    icon: "🐙",
    label: "GitHub",
    sub: "github.com/auladwd",
    href: "https://github.com/auladwd",
    bg: "rgba(124,58,237,.1)",
  },
  {
    icon: "📄",
    label: "Download Resume",
    sub: "PDF — Last updated May 2025",
    href: "https://drive.google.com/file/d/1P0ZG8RZSPXSbQQvFvAhdhpCvF_g5gxqY/view?usp=sharing",
    bg: "rgba(245,158,11,.1)",
  },
];

const INPUT_BASE: React.CSSProperties = {
  width: "100%",
  background: "var(--bg3)",
  border: "1px solid var(--border)",
  color: "var(--text)",
  padding: ".65rem 1rem",
  borderRadius: "8px",
  fontSize: ".88rem",
  outline: "none",
  fontFamily: "inherit",
  transition: "border-color .2s, background .2s",
};

export default function Contact() {
  const ref = useFadeIn<HTMLElement>();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    msg: "",
  });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email) {
      alert("Please fill in your name and email.");
      return;
    }
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  }

  function focusStyle(
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    e.target.style.borderColor = "var(--accent)";
    e.target.style.background = "var(--card2)";
  }
  function blurStyle(
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    e.target.style.borderColor = "var(--border)";
    e.target.style.background = "var(--bg3)";
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="fade-in relative z-10 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Contact"
          title={
            <>
              Let&apos;s <span className="grad-text">Work Together</span>
            </>
          }
          sub="Looking for a DevOps-focused developer? Let's talk."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h3 className="text-[1.15rem] font-bold mb-3">
              Open for Opportunities
            </h3>
            <p
              className="text-[.88rem] leading-[1.9] mb-6"
              style={{ color: "var(--text2)" }}
            >
              I&apos;m actively seeking DevOps Engineer, Cloud Engineer, or Full
              Stack Developer roles. I bring both development and operations
              perspective — shipping features fast and running them reliably.
            </p>

            <div className="flex flex-col gap-3">
              {CONTACT_LINKS.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "var(--accent)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "var(--border)")
                  }
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0 mr-3"
                    style={{ background: l.bg }}
                  >
                    {l.icon}
                  </div>
                  <div>
                    <p className="text-[.85rem] font-semibold">{l.label}</p>
                    <p
                      className="text-[.72rem]"
                      style={{ color: "var(--text3)" }}
                    >
                      {l.sub}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl p-8"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            {[
              {
                id: "name",
                label: "Your Name",
                type: "text",
                placeholder: "John Doe",
                key: "name" as const,
              },
              {
                id: "email",
                label: "Email Address",
                type: "email",
                placeholder: "john@company.com",
                key: "email" as const,
              },
              {
                id: "subject",
                label: "Subject",
                type: "text",
                placeholder: "DevOps Engineer Role — XYZ Corp",
                key: "subject" as const,
              },
            ].map((f) => (
              <div key={f.id} className="mb-5">
                <label
                  htmlFor={f.id}
                  className="block text-[.75rem] font-semibold uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--text2)" }}
                >
                  {f.label}
                </label>
                <input
                  id={f.id}
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={(e) =>
                    setForm({ ...form, [f.key]: e.target.value })
                  }
                  style={INPUT_BASE}
                  onFocus={focusStyle}
                  onBlur={blurStyle}
                />
              </div>
            ))}

            <div className="mb-5">
              <label
                htmlFor="msg"
                className="block text-[.75rem] font-semibold uppercase tracking-wider mb-1.5"
                style={{ color: "var(--text2)" }}
              >
                Message
              </label>
              <textarea
                id="msg"
                placeholder="Tell me about the opportunity..."
                value={form.msg}
                onChange={(e) => setForm({ ...form, msg: e.target.value })}
                style={{
                  ...INPUT_BASE,
                  minHeight: "120px",
                  resize: "vertical",
                }}
                onFocus={focusStyle}
                onBlur={blurStyle}
              />
            </div>

            <button
              type="submit"
              className="w-full text-white font-bold py-3 rounded-lg transition-all duration-200 hover:opacity-85 hover:-translate-y-0.5 cursor-pointer"
              style={{
                background: "var(--grad)",
                border: "none",
                fontFamily: "inherit",
                fontSize: ".9rem",
              }}
            >
              Send Message 🚀
            </button>

            {sent && (
              <div
                className="mt-4 text-center text-[.85rem] px-4 py-3 rounded-lg"
                style={{
                  background: "rgba(6,214,160,.1)",
                  border: "1px solid rgba(6,214,160,.2)",
                  color: "var(--accent3)",
                }}
              >
                ✅ Message sent! I&apos;ll get back to you within 24 hours.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
