import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  GitBranch,
  AlertTriangle,
  Rocket,
  Layers,
} from "lucide-react";
import { PROJECTS } from "../../data/projects";

const ProjectDetails = () => {
  const { id } = useParams();

  const project = PROJECTS.find(
    (item) => String(item.id) === id || item.slug === id
  );

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-white">Project not found</h1>
        <p className="mt-3 text-slate-400">
          No project matched ID: <span className="text-cyan-400">{id}</span>
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 md:py-20">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:underline"
      >
        <ArrowLeft size={16} />
        Back to Projects
      </Link>

      <div className="mt-6 space-y-6">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-300">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Live Project
            <ExternalLink size={16} />
          </a>

          <a
            href={project.clientRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500"
          >
            Client GitHub Repo
            <GitBranch size={16} />
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <img
            src={project.image}
            alt={`${project.title} full preview`}
            className="aspect-video w-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-cyan-400">
              <Layers size={18} />
              <h2 className="text-base font-semibold text-white">Tech Stack</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {(project.techStack || []).map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-amber-400">
              <AlertTriangle size={18} />
              <h2 className="text-base font-semibold text-white">Challenges Faced</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {project.challenges}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-emerald-400">
              <Rocket size={18} />
              <h2 className="text-base font-semibold text-white">Future Plans</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
              {(project.futurePlans || []).map((plan) => (
                <li key={plan} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{plan}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetails;