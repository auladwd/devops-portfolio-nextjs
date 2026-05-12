"use client";
import { useEffect, useState } from "react";

export default function ProgressBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const s = document.documentElement.scrollTop || document.body.scrollTop;
      const h =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setWidth((s / h) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        height: "3px",
        background: "var(--grad)",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 200,
        width: `${width}%`,
        transition: "width .1s",
      }}
    />
  );
}
