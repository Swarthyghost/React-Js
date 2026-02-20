import { useState } from "react";

const categories = [
  {
    label: "Frontend",
    icon: "🖥️",
    color: "#6366f1",
    skills: [
      { name: "React", level: 95, icon: "⚛️" },
      { name: "TypeScript", level: 88, icon: "🔷" },
      { name: "Tailwind CSS", level: 92, icon: "🎨" },
      { name: "Next.js", level: 85, icon: "▲" },
    ],
  },
  {
    label: "Backend",
    icon: "⚙️",
    color: "#10b981",
    skills: [
      { name: "Node.js", level: 90, icon: "🟢" },
      { name: "Python", level: 82, icon: "🐍" },
      { name: "GraphQL", level: 78, icon: "◈" },
      { name: "REST APIs", level: 94, icon: "🔗" },
    ],
  },
  {
    label: "Database",
    icon: "🗄️",
    color: "#f59e0b",
    skills: [
      { name: "PostgreSQL", level: 85, icon: "🐘" },
      { name: "MongoDB", level: 80, icon: "🍃" },
      { name: "Redis", level: 72, icon: "🔴" },
      { name: "Prisma", level: 88, icon: "◭" },
    ],
  },
  {
    label: "DevOps",
    icon: "🚀",
    color: "#ec4899",
    skills: [
      { name: "Docker", level: 83, icon: "🐳" },
      { name: "AWS", level: 76, icon: "☁️" },
      { name: "GitHub CI/CD", level: 89, icon: "⚡" },
      { name: "Linux", level: 91, icon: "🐧" },
    ],
  },
];

const tools = [
  "VS Code", "Figma", "Postman", "Git", "Vercel", "Notion", "Webpack", "Vite",
];

function SkillBar({ level, color, animate }) {
  return (
    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{
          width: animate ? `${level}%` : "0%",
          background: `linear-gradient(90deg, ${color}99, ${color})`,
        }}
      />
    </div>
  );
}

function CategoryCard({ cat, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-default"
      style={{
        boxShadow: hovered
          ? `0 20px 60px -10px ${cat.color}18`
          : "0 2px 20px rgba(0,0,0,0.06)",
        animationDelay: `${index * 100}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Card header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${cat.color}12` }}
        >
          {cat.icon}
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-sm tracking-wide uppercase"
            style={{ fontFamily: "'Courier New', monospace", letterSpacing: "0.08em" }}>
            {cat.label}
          </h3>
          <p className="text-xs text-gray-400">{cat.skills.length} technologies</p>
        </div>
        <div
          className="ml-auto w-2 h-2 rounded-full opacity-60"
          style={{ background: cat.color }}
        />
      </div>

      {/* Skills */}
      <div className="space-y-4">
        {cat.skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">{skill.icon}</span>
                <span className="text-sm font-medium text-gray-700">{skill.name}</span>
              </div>
              <span className="text-xs font-mono font-bold" style={{ color: cat.color }}>
                {skill.level}%
              </span>
            </div>
            <SkillBar level={skill.level} color={cat.color} animate={hovered} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SkillsStack() {
  return (
    <section className="bg-white py-28 px-6">
      {/* Subtle top edge that blends with dark hero */}
      <div className="max-w-5xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <span
            className="inline-block text-xs font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4 border"
            style={{ color: "#10b981", background: "#10b98110", borderColor: "#10b98130" }}
          >
            &lt;skills /&gt;
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight"
            style={{ fontFamily: "'Courier New', monospace" }}
          >
            My Stack &amp;{" "}
            <span
              className="relative inline-block"
              style={{
                background: "linear-gradient(135deg, #6366f1, #10b981)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Expertise
            </span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
            Technologies I work with daily — from pixel-perfect UIs to scalable backend systems.
          </p>
        </div>

        {/* Card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.label} cat={cat} index={i} />
          ))}
        </div>

        {/* Tools belt */}
        <div className="border border-gray-100 rounded-2xl p-6 bg-gray-50/60">
          <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-4 text-center">
            // tools I use every day
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-1.5 rounded-full text-sm font-medium text-gray-600 bg-white border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-sm transition-all duration-200 cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mt-10">
          {[
            { value: "3+", label: "Years Experience" },
            { value: "40+", label: "Projects Shipped" },
            { value: "12+", label: "Tech in Stack" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center py-6 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-200 hover:shadow-md"
            >
              <p
                className="text-3xl font-black text-gray-900 mb-1"
                style={{ fontFamily: "'Courier New', monospace" }}
              >
                {stat.value}
              </p>
              <p className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}