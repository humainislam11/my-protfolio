import { useState } from "react";
import { Calendar, Clock, ArrowRight, X, BookOpen } from "lucide-react";

const STORIES = [
  {
    id: 1,
    title: "Preventing Overbooking in EventHive with Atomic SQL Transactions",
    category: "Backend Engineering",
    date: "November 2026",
    readTime: "4 min read",
    excerpt:
      "How I replaced naive seat-count updates with PostgreSQL row-level locking (FOR UPDATE) and parameterized raw SQL to keep ticket inventory 100% consistent.",
    content: [
      "When building EventHive—an event and ticket booking API using Express 5, TypeScript, and native PostgreSQL (pg)—one of the trickiest requirements was preventing overbooking when multiple users try to reserve the last few seats at the same time.",
      "Initially, checking available_seats in one query and decrementing it in a separate query looked simple, but under concurrent requests it creates a classic race condition. Two requests can both read 2 seats left and both confirm a booking, pushing available_seats below zero.",
      "To fix this cleanly without an ORM, I wrapped the booking and cancellation flows inside explicit PostgreSQL transactions (BEGIN / COMMIT / ROLLBACK) and locked the target event row with SELECT ... FOR UPDATE. Combined with database-level CHECK constraints (available_seats >= 0 AND available_seats <= total_seats) and dynamic parameterized queries, seat counts stay accurate even under load.",
      "Takeaway: Learning to rely on real database transactions and constraints gave me much more confidence in designing reliable, production-ready APIs.",
    ],
  },
  {
    id: 2,
    title: "Shipping Bilal Zone: From Full-Stack Build to Custom Domain Live",
    category: "Full-Stack Deployment",
    date: "December 2026",
    readTime: "3 min read",
    excerpt:
      "Lessons learned while building a role-based e-commerce platform with React, Express, MongoDB, Firebase Auth, and JWT—and taking it live on a custom domain.",
    content: [
      "Bilal Zone started as a practical goal: build a complete e-commerce platform where real customers can browse, filter, and check out smoothly, while admins manage inventory and orders from a protected dashboard.",
      "Along the way, handling both Firebase Authentication and backend JWT verification taught me how to structure role-based routes cleanly so unauthorized users can never hit admin endpoints. Managing cart state across reloads and keeping the UI responsive on mobile screens also required plenty of hands-on debugging.",
      "The final stretch—deploying the frontend and backend, configuring environment variables, and pointing the custom domain (bilalzone.com) via DNS—showed me that shipping a project is just as important as writing the code itself.",
      "Takeaway: Taking a project from localhost to a real live domain reveals edge cases you never notice in development, and solving them turns you into a stronger developer.",
    ],
  },
];

const BlogSection = () => {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section
      id="stories"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-24"
    >
      {/* Header */}
      <div className="mb-10 space-y-3">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          <BookOpen size={15} />
          Stories &amp; Insights
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Real-life lessons from building projects
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Short write-ups on real bugs, architecture choices, and deployment
          lessons I picked up while shipping full-stack applications.
        </p>
      </div>

      {/* Story Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {STORIES.map((story) => (
          <article
            key={story.id}
            className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 transition hover:border-cyan-500/40 hover:bg-slate-900/80"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-medium text-cyan-300">
                  {story.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar size={13} />
                  {story.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={13} />
                  {story.readTime}
                </span>
              </div>

              <h3 className="text-xl font-semibold leading-snug text-white transition group-hover:text-cyan-300">
                {story.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-400">
                {story.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/70">
              <button
                type="button"
                onClick={() => setActiveStory(story)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 transition hover:gap-2.5 hover:text-cyan-300"
              >
                Read full story
                <ArrowRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Story Reader Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveStory(null)}
              aria-label="Close story"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-slate-400 transition hover:border-slate-600 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="space-y-4 pr-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-medium text-cyan-300">
                  {activeStory.category}
                </span>
                <span>{activeStory.date}</span>
                <span>• {activeStory.readTime}</span>
              </div>

              <h3 className="text-2xl font-bold leading-snug text-white">
                {activeStory.title}
              </h3>

              <div className="space-y-4 pt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeStory.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BlogSection;