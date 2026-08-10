import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, ArrowUpRight, Check } from "lucide-react";
import { profile } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
] as const;

export function Contact() {
  const reduce = useReducedMotion();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Opens the visitor's mail client — swap for an API call when a backend is added.
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Project enquiry from ${form.name || "your site"}`,
    )}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 px-6 py-28 md:px-12 md:py-44">
      <h2 className="display-lg max-w-5xl text-ember-gradient">
        <SplitText text="LET'S CREATE SOMETHING EXTRAORDINARY." stagger={0.06} />
      </h2>

      <div className="mt-20 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="max-w-sm text-lg leading-relaxed text-muted-foreground">
              Have an idea, project or opportunity?
              <br />
              Let&apos;s build something meaningful.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor="hover"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-accent/70 hover:text-accent"
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor="hover"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-accent/70 hover:text-accent"
              >
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="hover"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-accent/70 hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden /> Email
              </a>
            </div>
          </Reveal>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-6 md:col-start-7"
        >
        <form onSubmit={onSubmit} className="space-y-8">
          {fields.map((f) => (
            <div key={f.name}>
              <label htmlFor={f.name} className="eyebrow mb-3 block">
                {f.label}
              </label>
              <input
                id={f.name}
                name={f.name}
                type={f.type}
                required
                autoComplete={f.autoComplete}
                value={form[f.name]}
                onChange={(e) => setForm((s) => ({ ...s, [f.name]: e.target.value }))}
                className="w-full border-b border-input bg-transparent pb-3 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-accent"
                placeholder={f.name === "email" ? "you@company.com" : "Your name"}
              />
            </div>
          ))}
          <div>
            <label htmlFor="message" className="eyebrow mb-3 block">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
              placeholder="Tell me about it…"
              className="w-full resize-none border-b border-input bg-transparent pb-3 text-lg text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-accent"
            />
          </div>
          <button
            type="submit"
            data-cursor="hover"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {sent ? (
              <>
                Message ready <Check className="h-4 w-4" aria-hidden />
              </>
            ) : (
              <>
                Send Message <ArrowUpRight className="h-4 w-4" aria-hidden />
              </>
            )}
          </button>
          <p aria-live="polite" className="text-xs text-muted-foreground">
            {sent ? "Your mail client should now be open with the message drafted." : ""}
          </p>
        </form>
        </motion.div>
      </div>
    </section>
  );
}
