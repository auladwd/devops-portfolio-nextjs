import ProgressBar from "@/components/ProgressBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import GitHub from "@/components/GitHub";
import Certs from "@/components/Certs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ProgressBar />

      {/* Ambient background */}
      <div
        aria-hidden
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,142,247,.04) 1px,transparent 1px)," +
            "linear-gradient(90deg,rgba(79,142,247,.04) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        aria-hidden
        className="fixed rounded-full pointer-events-none z-0"
        style={{
          width: 400,
          height: 400,
          background: "rgba(79,142,247,.12)",
          top: -100,
          left: -100,
          filter: "blur(80px)",
        }}
      />
      <div
        aria-hidden
        className="fixed rounded-full pointer-events-none z-0"
        style={{
          width: 300,
          height: 300,
          background: "rgba(124,58,237,.1)",
          bottom: 0,
          right: -50,
          filter: "blur(80px)",
        }}
      />
      <div
        aria-hidden
        className="fixed rounded-full pointer-events-none z-0"
        style={{
          width: 250,
          height: 250,
          background: "rgba(6,214,160,.08)",
          top: "50%",
          left: "50%",
          filter: "blur(80px)",
        }}
      />

      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Journey />
        <GitHub />
        <Certs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
