import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

const EDUCATION = [
  {
    degree: "Diploma in Engineering — Computer Technology",
    institution: "Sylhet Professional Technical Institute (SPTI)",
    location: "Sylhet, Bangladesh",
    period: "6th Semester (Ongoing)",
    details:
      "Focused on core computer science fundamentals including programming, database management systems, web technologies, and computer networks.",
    highlights: [
      "Hands-on coursework in SQL, data structures, and web development",
      "Built multiple full-stack and frontend academic and practical projects",
    ],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Sreemangal Govt. College",
    location: "Sreemangal, Moulvibazar, Bangladesh",
    period: "2026",
    details:
      "Completed higher secondary studies with emphasis on analytical thinking, communication, and academic discipline.",
    highlights: [
      "Balanced college coursework with self-paced web development practice",
      "Participated in group activities and campus initiatives",
    ],
  },
];

const Education = () => {
  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mb-10 space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
          Academic Background
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Education
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {EDUCATION.map((item) => (
          <div
            key={item.degree}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-cyan-500/40"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <GraduationCap size={22} />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <Calendar size={12} />
                {item.period}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-semibold text-white">
              {item.degree}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-400">
              {item.institution}
            </p>

            <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-400">
              <MapPin size={13} />
              {item.location}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {item.details}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              {item.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <Award size={15} className="mt-0.5 shrink-0 text-cyan-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;