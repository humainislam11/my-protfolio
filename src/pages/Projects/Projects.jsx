import { Link } from "react-router-dom";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { PROJECTS } from "../../data/projects";
const Projects = () => {
   return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            Selected Work
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects
          </h2>
        </div>

        <p className="max-w-md text-sm text-slate-400">
          Open any project card to inspect its stack, client repository, engineering
          challenges, and roadmap.
        </p>
      </div>

      {!Array.isArray(PROJECTS) || PROJECTS.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 text-center text-sm text-slate-400">
          No projects added yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 transition hover:border-cyan-500/40"
            >
              <div className="aspect-video w-full overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <FolderGit2 size={17} />
                    <h3 className="text-xl font-semibold text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500 hover:text-slate-950"
                  >
                    View More / Details
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Projects;