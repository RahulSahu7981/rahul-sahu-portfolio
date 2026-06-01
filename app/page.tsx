import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Background layers */}
      <div
        aria-hidden
        className="fixed inset-0 -z-10 grid-bg opacity-[0.35] pointer-events-none"
      />
      <div
        aria-hidden
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      >
        <div className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-violet-600/30 blur-[120px] animate-blob" />
        <div className="absolute top-1/3 -right-32 h-[520px] w-[520px] rounded-full bg-cyan-500/25 blur-[120px] animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 h-[460px] w-[460px] rounded-full bg-emerald-500/20 blur-[120px] animate-blob animation-delay-4000" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950" />
      </div>

      <main className="relative flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
