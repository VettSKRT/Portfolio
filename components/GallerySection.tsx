"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { galleryPhotos } from "@/data/gallery";
import { withVersion } from "@/data/asset-version";

export default function GallerySection() {
  const [paused, setPaused] = useState(false);
  const loopPhotos = [...galleryPhotos, ...galleryPhotos];

  return (
    <section id="gallery" className="w-full scroll-mt-24 py-28">
      <div className="mx-auto mb-14 w-full max-w-6xl px-6">
        <motion.h2
          className="font-display text-5xl font-medium tracking-tight text-foreground sm:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
        >
          Behind the <em className="text-accent not-italic italic">scenes</em>
        </motion.h2>
      </div>

      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-32"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-32"
        />

        <motion.div
          className="flex w-max gap-5 px-6"
          animate={{ x: paused ? undefined : ["0%", "-50%"] }}
          transition={{ duration: 32, ease: "linear", repeat: Infinity }}
        >
          {loopPhotos.map((photo, index) => (
            <div
              key={`${photo.url}-${index}`}
              className="relative h-72 w-56 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-surface sm:h-80 sm:w-64"
            >
              <Image
                src={withVersion(photo.url)}
                alt={photo.caption}
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
