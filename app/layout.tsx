import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aulad Hossen — Full Stack & DevOps Engineer",
  description:
    "Full Stack & DevOps Engineer — MERN Stack, Docker, Kubernetes, AWS, CI/CD",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
