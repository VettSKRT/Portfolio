import Image from "next/image";
import type { Project } from "@/data/projects";
import { withVersion } from "@/data/asset-version";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const thumbnail = project.screenshots[0];

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[.03] text-left shadow-[0_18px_40px_-24px_rgba(0,0,0,0.7)] transition-[transform,box-shadow,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[.06] hover:shadow-[0_24px_48px_-20px_rgba(255,106,61,0.25)]"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#241a15]">
        <Image
          src={withVersion(thumbnail.url)}
          alt={thumbnail.caption}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-lg font-medium text-foreground">
          {project.title}
        </h3>
        <p className="line-clamp-2 text-sm text-foreground/60">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-3">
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
    </button>
  );
}
