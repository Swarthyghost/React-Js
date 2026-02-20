import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#" },
  { label: "Pages", href: "#" },
  { label: "Contact", href: "#" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl border-b border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4),0_1px_0_rgba(255,255,255,0.05)_inset]"
          : "backdrop-blur-sm"
      }`}
      style={scrolled ? { background: "rgba(8,12,16,0.35)" } : {}}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group select-none">
          <span className="w-8 h-8 rounded-md bg-green-500/10 border border-green-500/30 flex items-center justify-center group-hover:bg-green-500/20 transition-colors duration-200">
            <span className="text-green-400 font-mono text-xs font-bold">&gt;_</span>
          </span>
          <span
            className="text-xl font-black tracking-widest text-white font-mono"
            style={{ textShadow: "0 0 20px rgba(0,255,128,0.3)" }}
          >
            KAL<span className="text-green-400">I</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setActive(link.label)}
                className={`relative px-4 py-2 font-mono text-sm transition-all duration-200 rounded-md group ${
                  active === link.label
                    ? "text-green-400"
                    : "text-zinc-400 hover:text-green-300"
                }`}
              >
                {active === link.label && (
                  <span className="absolute inset-0 rounded-md bg-green-500/8 border border-green-500/20" />
                )}
                <span className="relative">
                  {active === link.label && (
                    <span className="text-green-600 mr-1 text-xs">./</span>
                  )}
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <a
            href="#"
            className="px-4 py-2 bg-green-500 hover:bg-green-400 text-black font-bold font-mono text-xs rounded-lg transition-all duration-200 shadow-[0_0_15px_rgba(0,255,128,0.25)] hover:shadow-[0_0_25px_rgba(0,255,128,0.45)]"
          >
            hire --me
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-md border border-zinc-700/60 hover:border-green-500/40 transition-colors duration-200"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 bg-green-400 transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-green-400 transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-green-400 transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="backdrop-blur-2xl border-t border-white/5 px-6 py-4 flex flex-col gap-1" style={{ background: "rgba(8,12,16,0.25)" }}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                setActive(link.label);
                setMenuOpen(false);
              }}
              className={`px-3 py-2.5 font-mono text-sm rounded-md transition-colors duration-200 ${
                active === link.label
                  ? "text-green-400 bg-green-500/8 border border-green-500/20"
                  : "text-zinc-400 hover:text-green-300 hover:bg-zinc-800/50"
              }`}
            >
              <span className="text-green-600 mr-2 text-xs">$</span>
              {link.label.toLowerCase()}
            </a>
          ))}
          <a
            href="#"
            className="mt-3 px-4 py-2.5 bg-green-500 hover:bg-green-400 text-black font-bold font-mono text-xs rounded-lg text-center transition-all duration-200"
          >
            hire --me
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;