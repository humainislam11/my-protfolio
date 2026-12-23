import { useState } from "react";
import { Download, Mail, Globe, Briefcase, ArrowUpRight } from "lucide-react";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/humainislam11",
    icon: Globe,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/humain-islam-rabbi/",
    icon: Briefcase,
  },
  {
    label: "Email",
    href: "mailto:humainislam467@gmail.com",
    icon: Mail,
  },
];

const Banner = () => {
  const [resumeStatus, setResumeStatus] = useState("");

  const handleResumeClick = () => {
    setResumeStatus(
      "Resume ready hole public/resume/resume.pdf e rakhle single click-e download hobe."
    );
  };

  return (
    <section
      id="hero"
      className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-12 md:py-24"
    >
      {/* Left: Designation, Introduction, Resume & Social Links */}
      <div className="space-y-6 md:col-span-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Open to Remote Frontend &amp; Full-Stack Roles
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Full-Stack Web Developer
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Humain Islam Rabbi
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300">
            I build responsive interfaces and reliable backend APIs with React,
            Next.js, TypeScript, Node.js, Express, and PostgreSQL—focusing on
            clean architecture, predictable state, and smooth deployments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://i.ibb.co.com/wFGMmtkM/Humain-Islam-Rabbi-Resume.png"
            download="Humain_Islam_Rabbi_Resume.pdf"
            onClick={handleResumeClick}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            <Download size={18} />
            Download Resume
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500"
          >
            View Projects
            <ArrowUpRight size={16} />
          </a>
        </div>

        {resumeStatus && (
          <p className="text-xs text-slate-400" role="status">
            {resumeStatus}
          </p>
        )}

        <div className="flex items-center gap-3 pt-1">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-400"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      {/* Right: Studio Portrait with Spotlight & Bottom Blend */}
      <div className="flex justify-center md:col-span-6 md:justify-end">
        <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
          <div className="pointer-events-none absolute inset-x-6 top-8 bottom-2 rounded-full bg-cyan-500/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-[28px] border border-slate-800/80 bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-950 pt-4">
            <img
              src="https://i.ibb.co.com/8DZL6JPc/Whats-App-Image-2026-12-22-at-6-13-53-PM.png"
              alt="Humain Islam Rabbi — Full-Stack Web Developer"
              className="relative z-10 h-[420px] w-full object-cover object-[50%_14%] sm:h-[450px]"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;