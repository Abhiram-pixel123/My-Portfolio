import { education } from "@/content/portfolio";
import { Reveal, SplitText } from "./Reveal";

export function Education() {
  return (
    <section className="relative px-6 py-24 md:px-12 md:py-36">
      <div className="grid gap-12 border-t border-border pt-16 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <h2 className="display-md">
            <SplitText text="EDUCATION" />
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-7 md:col-start-6">
          <p className="font-display text-2xl leading-snug tracking-tight text-foreground/90 md:text-3xl">
            {education.school}
          </p>
          <p className="eyebrow mt-6 text-accent">{education.degree}</p>
        </Reveal>
      </div>
    </section>
  );
}
