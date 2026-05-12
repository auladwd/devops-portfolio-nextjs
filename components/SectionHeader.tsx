interface Props {
  tag: string;
  title: React.ReactNode;
  sub?: string;
}

export default function SectionHeader({ tag, title, sub }: Props) {
  return (
    <div className="text-center mb-12">
      <span
        className="inline-block text-[.72rem] font-bold tracking-[1.5px] uppercase px-3 py-1 rounded-full mb-3"
        style={{
          background: "rgba(79,142,247,.1)",
          border: "1px solid rgba(79,142,247,.25)",
          color: "var(--accent)",
        }}
      >
        {tag}
      </span>
      <h2
        className="text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold tracking-tight mb-3"
        style={{ letterSpacing: "-1px" }}
      >
        {title}
      </h2>
      {sub && (
        <p
          className="text-sm max-w-md mx-auto"
          style={{ color: "var(--text2)" }}
        >
          {sub}
        </p>
      )}
      <div
        className="w-14 h-[3px] rounded mx-auto mt-4"
        style={{ background: "var(--grad)" }}
      />
    </div>
  );
}
