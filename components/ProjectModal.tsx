"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { withVersion } from "@/data/asset-version";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);

  const screenshots = project.screenshots;
  const activeScreenshot = screenshots[activeIndex];

  const goToPrevious = () =>
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);

  const goToNext = () =>
    setActiveIndex((prev) => (prev + 1) % screenshots.length);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        goToPrevious();
      } else if (event.key === "ArrowRight") {
        goToNext();
      } else if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screenshots.length, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-y-auto rounded-2xl border border-white/10 bg-surface shadow-[0_40px_80px_-24px_rgba(0,0,0,0.8)] outline-none"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 rounded-full bg-black/40 p-2 text-white transition-colors hover:bg-black/60 hover:text-accent"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col gap-4 p-6 pb-0">
          <h2
            id="project-modal-title"
            className="font-display text-2xl font-medium text-foreground"
          >
            {project.title}
          </h2>
          <div className="flex flex-col gap-3 text-sm leading-relaxed text-foreground/60">
            {project.description
              .split("\n")
              .map((paragraph) => paragraph.trim())
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[.05] px-2.5 py-1 font-mono text-xs text-foreground/70"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 px-6">
          <div className="relative h-[45vh] w-full overflow-hidden rounded-xl bg-[#241a15] sm:h-[55vh]">
            <Image
              key={activeScreenshot.url + activeIndex}
              src={withVersion(activeScreenshot.url)}
              alt={activeScreenshot.caption}
              fill
              sizes="(min-width: 1024px) 768px, 100vw"
              className="object-contain"
            />

            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white transition-colors hover:bg-black/60 hover:text-accent"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white transition-colors hover:bg-black/60 hover:text-accent"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center gap-1 p-6 text-center">
          <p className="text-sm text-foreground/80">{activeScreenshot.caption}</p>
          <p className="font-mono text-xs text-foreground/45">
            {activeIndex + 1} / {screenshots.length}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
