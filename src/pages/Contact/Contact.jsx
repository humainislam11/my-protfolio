import { useState } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Copy,
  Check,
  Send,
} from "lucide-react";

const CONTACT_ITEMS = [
  {
    id: "email",
    label: "Email",
    value: "humainislam467@gmail.com",
    href: "mailto:humainislam467@gmail.com",
    icon: Mail,
    copyable: true,
  },
  {
    id: "phone",
    label: "Phone",
    value: "+880 1783970442",
    href: "tel:+8801783970442",
    icon: Phone,
    copyable: true,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+880 1783970442",
    href: "tel:+8801783970442",
    icon: MessageCircle,
    copyable: true,
  },
  {
    id: "location",
    label: "Location",
    value: "Sreemangal, Sylhet, Bangladesh",
    href: null,
    icon: MapPin,
    copyable: false,
  },
];

const Contact = () => {
  const [copiedId, setCopiedId] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleCopy = async (id, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(""), 1800);
    } catch {
      setStatus("Could not copy automatically. Please copy manually.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please fill in your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href = `mailto:humain.rabbi@example.com?subject=${subject}&body=${body}`;
    setStatus("Opening your mail client with the message pre-filled.");
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mb-10 space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
          Get In Touch
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Contact Information
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
          Available for remote frontend/full-stack roles, internships, and project
          collaborations. Reach out directly via email, phone, or WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Cards */}
        <div className="space-y-4 lg:col-span-5">
          {CONTACT_ITEMS.map(({ id, label, value, href, icon: Icon, copyable }) => (
            <div
              key={id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-cyan-500/40"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Icon size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="block truncate text-sm font-semibold text-white hover:text-cyan-400"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="truncate text-sm font-semibold text-white">
                      {value}
                    </p>
                  )}
                </div>
              </div>

              {copyable && (
                <button
                  type="button"
                  onClick={() => handleCopy(id, value)}
                  aria-label={`Copy ${label}`}
                  className="shrink-0 rounded-lg border border-slate-700 bg-slate-800/80 p-2 text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-400"
                >
                  {copiedId === id ? <Check size={16} /> : <Copy size={16} />}
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Right: Quick Message Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="text-xs font-medium text-slate-300">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Recruiter / Client Name"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="text-xs font-medium text-slate-300">
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="text-xs font-medium text-slate-300">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about the role, internship, or project..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            <Send size={16} />
            Send Message
          </button>

          {status && (
            <p className="text-xs text-cyan-300" role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;