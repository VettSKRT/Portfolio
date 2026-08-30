"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { skillGroups, experience, education, certifications } from "@/data/about";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-28">
      <motion.h2
        className="mb-16 font-display text-5xl font-medium tracking-tight text-foreground sm:text-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
      >
        About <em className="text-accent not-italic italic">me</em>
      </motion.h2>

      <motion.div
        className="mb-20 flex flex-col gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/40">
          Skills
        </p>
        <div className="flex flex-col gap-4">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="flex flex-col gap-3 border-t border-white/10 py-4 sm:flex-row sm:items-center sm:gap-8"
            >
              <p className="w-full shrink-0 text-sm text-foreground/50 sm:w-48">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-surface px-3 py-1 font-mono text-xs text-foreground/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.4fr_1fr]">
        <motion.div
          className="flex flex-col gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/40">
            Experience
          </p>
          <div className="flex flex-col">
            {experience.map((item) => (
              <div
                key={`${item.role}-${item.organization}`}
                className="flex flex-col gap-2 border-t border-white/10 py-6 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-xl font-medium text-foreground">
                    {item.role}
                  </h3>
                  <p className="font-mono text-xs text-foreground/40">{item.period}</p>
                </div>
                <p className="text-sm text-foreground/60">{item.organization}</p>
                {item.details && (
                  <ul className="mt-1 flex flex-wrap gap-2">
                    {item.details.map((detail) => (
                      <li
                        key={detail}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-foreground/50"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/40">
            Education
          </p>
          <div className="flex flex-col">
            {education.map((item) => (
              <div
                key={item.institution}
                className="flex flex-col gap-1 border-t border-white/10 py-6 first:border-t-0 first:pt-0"
              >
                <h3 className="font-display text-xl font-medium text-foreground">
                  {item.institution}
                </h3>
                {item.program && (
                  <p className="text-sm text-foreground/60">{item.program}</p>
                )}
                <p className="font-mono text-xs text-foreground/40">{item.period}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-foreground/40">
            Certifications
          </p>
          <div className="flex flex-col">
            {certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 border-t border-white/10 py-6 text-foreground transition-colors first:border-t-0 first:pt-0 hover:text-accent"
              >
                <span className="font-display text-xl font-medium">{cert.title}</span>
                <ExternalLink
                  size={16}
                  className="shrink-0 text-foreground/40 transition-colors group-hover:text-accent"
                />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
