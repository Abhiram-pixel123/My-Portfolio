import { about } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 px-6 py-28 md:px-12 md:py-40">
      <Reveal>
        <p className="eyebrow mb-10">Who I Am</p>
      </Reveal>

      <div className="grid gap-16 md:grid-cols-12">
        <h2 className="display-lg md:col-span-6">
          <SplitText text="WHO I AM" />
        </h2>
        <div className="space-y-8 md:col-span-5 md:col-start-8">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-24 border-t border-border md:mt-36">
        {about.pillars.map((pillar, i) => (
          <Reveal key={pillar.index} delay={i * 0.06}>
            <div className="group flex items-baseline gap-6 border-b border-border py-7 md:gap-14">
              <span className="font-display text-sm text-primary">{pillar.index}</span>
              <span className="display-md text-foreground/70 transition-colors duration-500 group-hover:text-foreground">
                {pillar.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
