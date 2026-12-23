import { Globe, Briefcase, Mail, ArrowUp } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/humainislam11", icon: Globe },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/humain-islam-rabbi/", icon: Briefcase },
  { label: "Email", href: "humainislam467@gmail.com", icon: Mail },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="space-y-2.5 md:col-span-5">
            <a
              href="#hero"
              className="inline-block text-lg font-bold tracking-tight text-white"
            >
              Humain Islam Rabbi
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Full-Stack Web Developer building responsive React &amp; Next.js interfaces
              and reliable Node/Express/PostgreSQL APIs from Sreemangal, Sylhet.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Quick Links
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-slate-300 transition hover:text-cyan-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex flex-col gap-4 md:col-span-3 md:items-end">
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-400"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-cyan-400"
            >
              Back to top
              <ArrowUp size={14} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {year} Humain Islam Rabbi. All rights reserved.</p>
          <p>Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;