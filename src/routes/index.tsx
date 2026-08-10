import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "framer-motion";
import { Atmosphere } from "@/components/portfolio/Atmosphere";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Philosophy } from "@/components/portfolio/Philosophy";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Timeline } from "@/components/portfolio/Timeline";
import { Education } from "@/components/portfolio/Education";
import { Exploring } from "@/components/portfolio/Exploring";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const title = "Abhiram — Machine Learning, MLOps & Software Engineering";
const description =
  "Cinematic portfolio of Abhiram: intelligent systems, scalable ML pipelines and production-oriented MLOps engineering.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <div className="relative min-h-screen bg-background">
      <Atmosphere />
      <CustomCursor />
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-primary"
      />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Philosophy />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Education />
        <Exploring />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
