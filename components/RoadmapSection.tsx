"use client";

import { motion } from "framer-motion";
import { roadmap } from "@/data/about";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="mx-auto w-full max-w-4xl scroll-mt-24 px-6 py-28">
      <motion.h2
        className="mb-16 font-display text-5xl font-medium tracking-tight text-foreground sm:text-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
      >
        My full stack <em className="text-accent not-italic italic">roadmap</em>
      </motion.h2>

      <motion.ol
        className="relative flex flex-col"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={listVariants}
      >
        <div
          aria-hidden
          className="absolute left-[15px] top-2 bottom-2 w-px bg-white/10"
        />

        {roadmap.map((milestone) => (
          <motion.li
            key={milestone.title}
            className="relative flex gap-6 pb-12 last:pb-0"
            variants={itemVariants}
          >
            <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-background font-mono text-xs text-accent">
              {roadmap.indexOf(milestone) + 1}
            </div>
            <div className="flex flex-col gap-1.5 pt-0.5">
              <h3 className="font-display text-xl font-medium text-foreground">
                {milestone.title}
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-foreground/60">
                {milestone.description}
              </p>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
