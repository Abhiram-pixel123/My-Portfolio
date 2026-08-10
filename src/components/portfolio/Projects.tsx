import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { projects, type Project } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";

function ProjectPanel({ project, i }: { project: Project; i: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const numberX = useTransform(scrollYProgress, [0, 1], [i % 2 ? "8%" : "-8%", i % 2 ? "-8%" : "8%"]);
  const flip = i % 2 === 1;

  return (
    <article
      ref={ref}
      className="group relative grid items-center gap-10 border-t border-border py-20 md:py-28 md:grid-cols-12 md:gap-16"
    >
      <motion.span
        aria-hidden
        style={{ x: reduce ? 0 : numberX }}
        className="display-xl outline-type pointer-events-none absolute -top-10 left-0 hidden select-none opacity-25 md:block"
      >
        {project.index}
      </motion.span>

      <div
        className={`relative z-10 md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""}`}
        data-cursor="view"
      >
        <div className="relative overflow-hidden rounded-sm">
          <motion.div
            aria-hidden
            className="glow-orb absolute inset-0 z-0 opacity-0 transition-opacity duration-700 group-hover:opacity-60"
            style={{ background: "var(--gradient-crimson)" }}
          />
          <motion.img
            src={project.image}
            alt={`${project.title} interface preview`}
            width={1600}
            height={1008}
            loading="lazy"
            decoding="async"
            style={{ y: reduce ? 0 : imgY }}
            className="relative z-10 w-full scale-[1.03] object-cover transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.08] group-hover:brightness-110"
          />
        </div>
      </div>

      <div className={`relative z-10 md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : ""}`}>
        <Reveal>
          <p className="eyebrow mb-5 text-primary">Project {project.index}</p>
          <h3 className="display-md mb-6 transition-transform duration-700 group-hover:-translate-y-1">
            {project.title}
          </h3>
          <p className="mb-8 max-w-md text-base leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <ul className="mb-10 flex flex-wrap gap-x-5 gap-y-2">
            {project.stack.map((tech) => (
              <li key={tech} className="eyebrow text-foreground/60">
                {tech}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-accent/70 hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Live Demo <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="relative scroll-mt-24 px-6 py-24 md:px-12 md:py-36">
      <Reveal>
        <p className="eyebrow mb-10">Selected Work</p>
      </Reveal>
      <h2 className="display-lg mb-10 max-w-4xl">
        <SplitText text="SELECTED PROJECTS" />
      </h2>
      <div>
        {projects.map((p, i) => (
          <ProjectPanel key={p.index} project={p} i={i} />
        ))}
      </div>
    </section>
  );
}
