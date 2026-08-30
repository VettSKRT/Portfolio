"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";

const EMAIL = "auveta.rpratama@gmail.com";
// Drop your own photo at public/profile.jpg (or update this path) to replace the initials.
const PROFILE_PHOTO = "/profile.jpg";

export default function HeroSection() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section className="relative flex min-h-[92vh] w-full flex-col justify-center overflow-hidden px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[60vh] w-[60vh] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-10 sm:flex-row sm:items-center sm:justify-between">
        <motion.div
          className="flex max-w-2xl flex-col gap-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-7xl">
            Auveta Rizky
            <br />
            <em className="text-accent not-italic italic">Pratama</em>
          </h1>

          <p className="font-mono text-sm uppercase tracking-[0.2em] text-foreground/50">
            Full Stack Developer
          </p>

          <p className="max-w-lg text-base leading-relaxed text-foreground/70 sm:text-lg">
            A Junior Full Stack Developer with hands-on experience across frontend
            interfaces, backend services, and database-driven systems — from
            React applications to Laravel, Express.js, and FastAPI APIs
            backed by MySQL.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              View projects
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-foreground/80 transition-colors duration-300 hover:border-accent/50 hover:text-accent"
            >
              <Mail size={16} />
              Get in touch
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative flex h-52 w-52 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-surface font-display text-3xl text-foreground/80 sm:h-72 sm:w-72 sm:text-4xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
        >
          {photoFailed ? (
            "ARP"
          ) : (
            <Image
              src={PROFILE_PHOTO}
              alt="Auveta Rizky Pratama"
              fill
              sizes="288px"
              className="object-cover"
              onError={() => setPhotoFailed(true)}
            />
          )}
        </motion.div>
      </div>

      <motion.a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-foreground/40 transition-colors hover:text-accent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
