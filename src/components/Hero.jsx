import { useState, useEffect } from "react";

const TYPING_STRINGS = [
  "Full-Stack Developer",
  "Open Source Enthusiast",
  "Terminal Addict",
  "Coffee-Driven Coder",
];

function useTypingEffect(strings, speed = 80, pause = 1600) {
  const [display, setDisplay] = useState("");
  const [strIdx, setStrIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[strIdx];
    let timeout;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setStrIdx((s) => (s + 1) % strings.length);
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, strIdx, strings, speed, pause]);

  return display;
}

const skills = ["React", "Node.js", "TypeScript", "Python", "Docker", "AWS", "GraphQL", "PostgreSQL"];

export default function Hero(props) {
  const typed = useTypingEffect(TYPING_STRINGS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080c10]">
      {/* Grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,128,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,128,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 60%, rgba(0,255,128,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)",
        }}
      />

      {/* Floating code snippets – decorative */}
      <pre
        className="absolute top-10 left-6 text-[10px] text-green-500/20 font-mono select-none hidden lg:block"
        aria-hidden
      >{`const solve = (problem) => {
  while (!solved(problem)) {
    coffee++;
    iterate(problem);
  }
};`}</pre>

      <pre
        className="absolute bottom-16 right-8 text-[10px] text-green-500/20 font-mono select-none hidden lg:block"
        aria-hidden
      >{`git commit -m "fix: finally"
git push origin main
# 🎉`}</pre>

      {/* Main content */}
      <div
        className={`relative z-10 max-w-3xl mx-auto px-6 text-center transition-all duration-1000 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Terminal prompt badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/5 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-green-400 font-mono text-xs tracking-widest uppercase">
            Available for work
          </span>
        </div>

        {/* Avatar / Terminal window */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-2xl border border-green-500/40 bg-[#0d1117] flex items-center justify-center shadow-[0_0_40px_rgba(0,255,128,0.15)] relative">
            <span className="text-3xl select-none">👨‍💻</span>
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-[#080c10]" />
          </div>
        </div>

        {/* Name */}
        <h1
          className="text-5xl md:text-7xl font-black mb-4 tracking-tight leading-none"
          style={{ fontFamily: "'Courier New', Courier, monospace" }}
        >
          <span className="text-white">Charles {props.king}</span>
          <span
            className="text-green-400"
            style={{ textShadow: "0 0 30px rgba(0,255,128,0.5)" }}
          >
            .dev
          </span>
        </h1>

        {/* Typed subtitle */}
        <div className="h-8 mb-6 flex items-center justify-center">
          <span className="text-xl md:text-2xl text-zinc-400 font-mono">
            &gt;{" "}
            <span className="text-green-300">{typed}</span>
            <span className="inline-block w-0.5 h-5 bg-green-400 ml-0.5 animate-pulse" />
          </span>
        </div>

        {/* Bio */}
        <p className="text-zinc-500 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-mono">
          I build things for the web and occasionally break them in production.
          Passionate about clean code, fast UIs, and dark themes.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <button className="group px-6 py-3 bg-green-500 hover:bg-green-400 text-black font-bold font-mono text-sm rounded-lg transition-all duration-200 shadow-[0_0_20px_rgba(0,255,128,0.3)] hover:shadow-[0_0_30px_rgba(0,255,128,0.5)]">
            <span className="mr-2 opacity-60">$</span>
            ./view-projects
          </button>
          <button className="px-6 py-3 border border-green-500/40 hover:border-green-400/70 text-green-300 hover:text-green-200 font-mono text-sm rounded-lg transition-all duration-200 bg-green-500/5 hover:bg-green-500/10">
            contact --hire-me
          </button>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 justify-center">
          {skills.map((skill, i) => (
            <span
              key={skill}
              className="px-3 py-1 text-xs font-mono text-zinc-400 border border-zinc-700/60 rounded bg-zinc-900/50 hover:border-green-500/40 hover:text-green-400 transition-colors duration-200 cursor-default"
              style={{
                transitionDelay: mounted ? `${i * 60}ms` : "0ms",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "none" : "translateY(8px)",
                transition: `opacity 0.5s ease ${i * 60}ms, transform 0.5s ease ${i * 60}ms, color 0.2s, border-color 0.2s`,
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#080c10] to-transparent" />
    </section>
  );
}