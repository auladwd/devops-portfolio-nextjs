import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="relative z-10 text-center py-8 px-6"
      style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)" }}
    >
      <p className="text-[1rem] font-bold mb-1 grad-text">Md. Aulad Hossen</p>
      <p className="text-[.76rem] mb-1" style={{ color: "var(--text3)" }}>
        Built with ❤️ — Next.js · TypeScript · Tailwind CSS
      </p>
      <p className="text-[.76rem]" style={{ color: "var(--text3)" }}>
        © 2026 Md. Aulad Hossen ·{" "}
        <Link
          href="#"
          className="hover:underline"
          style={{ color: "var(--accent)" }}
        >
          Privacy
        </Link>
      </p>
    </footer>
  );
}
