import { Code2, Layers, Sparkles, Compass } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Code2,
    label: "Full-Stack Mind",
    detail: "JS, TS, React, Next.js, Node/Express & SQL",
  },
  {
    icon: Layers,
    label: "Shipping Focus",
    detail: "Clean UI, predictable APIs & real deployments",
  },
  {
    icon: Compass,
    label: "Grounded Builder",
    detail: "Diploma in Computer Technology & hands-on work",
  },
  {
    icon: Sparkles,
    label: "Outside Code",
    detail: "Football, farm ops, nature shots & CapCut edits",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-16 md:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Detailed Introduction */}
        <div className="space-y-5 lg:col-span-7">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
              About Me
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From curiosity to full-stack engineering
            </h2>
          </div>

          <p className="text-base leading-relaxed text-slate-300">
            I&apos;m Humain Islam Rabbi, a Computer Technology diploma student and
            full-stack web developer based in Sreemangal, Sylhet. My programming journey
            started with frontend fundamentals and grew through intensive cohort builds,
            eventually expanding into JavaScript, TypeScript, React, Next.js, Node.js,
            Express.js, MongoDB, and PostgreSQL with NeonDB.
          </p>

          <p className="text-base leading-relaxed text-slate-300">
            I enjoy end-to-end product work—turning rough ideas into fast, responsive
            interfaces while backing them with structured schemas, clear API contracts,
            and reliable hosting setups. Whether I&apos;m wiring up an e-commerce flow,
            tuning a database query, or debugging a production deploy, I care most about
            clarity and maintainability.
          </p>

          <p className="text-base leading-relaxed text-slate-300">
            Outside the editor, I&apos;m practical and community-driven. I help organize
            local football events with Youngster Sporting Club, pitch in with family
            quail farm and hatchery operations, and unwind by capturing sunsets, tea
            gardens, harvests, and motorcycle rides—often turning them into short edits
            and CapCut templates.
          </p>
        </div>

        {/* Right: Personality & Quick Snapshot Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
          {HIGHLIGHTS.map(({ icon: Icon, label, detail }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-cyan-500/40"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <Icon size={20} />
              </div>
              <h3 className="text-sm font-semibold text-white">{label}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;