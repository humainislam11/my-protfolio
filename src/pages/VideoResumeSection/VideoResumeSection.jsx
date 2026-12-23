import { useState } from "react";
import { Video, FileText, ChevronDown, ChevronUp, Sparkles } from "lucide-react";

const SCRIPT_BLOCKS = [
  {
    time: "0:00 – 0:15",
    label: "Designation",
    text: "Hi, I’m Humain Islam Rabbi, a Full-Stack Web Developer focused on clean UIs and reliable backend APIs.",
  },
  {
    time: "0:15 – 0:45",
    label: "Work Journey",
    text: "I started with frontend fundamentals and shipped Bilal Zone to a live domain, then engineered EventHive—a modular booking API with role-based access and atomic seat inventory.",
  },
  {
    time: "0:45 – 1:15",
    label: "What I’ve Learned",
    text: "React, Next.js, TypeScript, Tailwind CSS, Recharts, Express 5, JWT, Zod, and PostgreSQL raw SQL transactions without ORM shortcuts.",
  },
  {
    time: "1:15 – 1:40",
    label: "Future Plans",
    text: "System design, automated integration tests, CI/CD, Redis caching, and production monitoring.",
  },
];

const VideoResumeSection = ({
  videoSrc = "/public/WhatsApp Video 2026-12-23 at 6.16.15 PM.mp4",
  posterSrc = "https://i.ibb.co.com/8DZL6JPc/Whats-App-Image-2026-12-22-at-6-13-53-PM.png",
}) => {
  const [showTranscript, setShowTranscript] = useState(false);

  return (
    <section
      id="video-resume"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <Video size={15} />
            Video Resume (Under 2 Min)
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Quick intro, journey &amp; roadmap
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Full-Stack Web Developer — a concise walkthrough of my work journey,
            core stack, and what I am building toward next.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTranscript((prev) => !prev)}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-500/50 hover:text-cyan-300"
        >
          <FileText size={16} />
          {showTranscript ? "Hide Script" : "View Script"}
          {showTranscript ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Video Player */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">
            <video
              controls
              preload="metadata"
              poster={posterSrc}
              className="aspect-video w-full bg-slate-950 object-cover"
            >
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Highlights / Script */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
              <Sparkles size={16} className="text-cyan-400" />
              Breakdown
            </div>

            <ul className="space-y-3 text-sm">
              {SCRIPT_BLOCKS.map((item) => (
                <li
                  key={item.label}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5"
                >
                  <div className="flex items-center justify-between text-xs text-cyan-400">
                    <span className="font-semibold">{item.label}</span>
                    <span className="text-slate-400">{item.time}</span>
                  </div>
                  {showTranscript && (
                    <p className="mt-2 leading-relaxed text-slate-300">
                      {item.text}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoResumeSection;