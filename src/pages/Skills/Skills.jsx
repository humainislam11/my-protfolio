import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Layout, Server, Wrench } from "lucide-react";

const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Layout,
    accent: "from-cyan-500 to-sky-400",
    skills: [
      { name: "HTML5 & CSS3", level: 92 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "TypeScript", level: 80 },
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 84 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    id: "backend",
    title: "Backend & Database",
    icon: Server,
    accent: "from-emerald-500 to-teal-400",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 85 },
      { name: "PostgreSQL", level: 82 },
      { name: "NeonDB", level: 80 },
      { name: "MongoDB", level: 84 },
      { name: "Firebase", level: 78 },
    ],
  },
  {
    id: "tools",
    title: "Tools & Deployment",
    icon: Wrench,
    accent: "from-indigo-500 to-cyan-400",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "VS Code & Vite", level: 90 },
      { name: "Vercel & Netlify", level: 88 },
      { name: "Cloudflare DNS", level: 76 },
      { name: "Postman", level: 85 },
      { name: "DaisyUI", level: 86 },
    ],
  },
];

const Skills = () => {
  const [activeId, setActiveId] = useState("frontend");
  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) || SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Skills &amp; Tech Stack
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tools I use to ship full-stack apps
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {SKILL_CATEGORIES.map(({ id, title, icon: Icon }) => {
            const isActive = id === activeId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveId(id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-300"
                    : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Left: Progress Bars | Right: Graphical Bar Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 lg:col-span-5">
          <h3 className="text-lg font-semibold text-white">
            {activeCategory.title} Proficiency
          </h3>
          <div className="space-y-4">
            {activeCategory.skills.map((skill) => (
              <div key={skill.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-200">{skill.name}</span>
                  <span className="text-xs font-semibold text-cyan-400">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${activeCategory.accent} transition-all duration-500`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 lg:col-span-7">
          <h3 className="mb-4 text-lg font-semibold text-white">
            Visual Comparison ({activeCategory.title})
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activeCategory.skills}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  axisLine={{ stroke: "#334155" }}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={125}
                  tick={{ fill: "#e2e8f0", fontSize: 12 }}
                  axisLine={{ stroke: "#334155" }}
                />
                <Tooltip
                  cursor={{ fill: "rgba(30, 41, 59, 0.5)" }}
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "10px",
                    color: "#f8fafc",
                  }}
                />
                <Bar
                  dataKey="level"
                  fill="#06b6d4"
                  radius={[0, 8, 8, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;