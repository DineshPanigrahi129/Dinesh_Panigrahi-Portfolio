"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import { FaBrain, FaFileAlt, FaShieldAlt, FaWallet } from "react-icons/fa";
import { FaArrowUpRightFromSquare, FaChevronDown } from "react-icons/fa6";

/** Serializable key used by the Server Component project data. */
export type ProjectIcon = "brain" | "wallet" | "file" | "shield";
export type ProjectAccent = "red" | "ember" | "dark";

/** Props passed from the Projects Server Component to this Client Component. */
export interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  status: string;
  stack: string[];
  icon: ProjectIcon;
  accent: ProjectAccent;
  repoUrl?: string;
}

// Icon components are resolved here, inside the Client Component. Only the
// serializable string key is passed from the Server Component.
const projectIcons: Record<ProjectIcon, IconType> = {
  brain: FaBrain,
  wallet: FaWallet,
  file: FaFileAlt,
  shield: FaShieldAlt,
};

const accentClasses: Record<ProjectAccent, string> = {
  red: "from-red-500/25 via-red-950/30 to-black/20 text-red-200",
  ember: "from-orange-500/20 via-red-950/35 to-black/20 text-orange-200",
  dark: "from-neutral-700/30 via-red-950/25 to-black/20 text-red-100",
};

function makeDetailsId(title: string): string {
  return `project-details-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function ProjectCard({
  title,
  description,
  category,
  status,
  stack,
  icon,
  accent,
  repoUrl,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const Icon = projectIcons[icon];
  const detailsId = makeDetailsId(title);

  return (
    <article
      className={`project-card group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-[#0d090a]/90 p-4 backdrop-blur-md transition-colors duration-300 ${
        expanded ? "border-red-400/40" : "border-red-300/15"
      }`}
    >
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => setExpanded((current) => !current)}
        className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0d090a]"
      >
        <div
          className={`relative mb-4 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-red-300/15 bg-gradient-to-br ${accentClasses[accent]}`}
        >
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="absolute h-28 w-28 rounded-full border border-current/20 transition duration-700 group-hover:scale-125 group-hover:border-red-200/40" />
          <Icon
            aria-hidden="true"
            className="relative z-10 h-12 w-12 drop-shadow-[0_0_18px_rgba(239,35,60,.45)] transition duration-500 group-hover:scale-110"
          />
          <span className="absolute right-3 top-3 text-[9px] font-semibold tracking-[0.2em] opacity-70">
            PROJECT FILE
          </span>
        </div>

        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-red-300">
          {category}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-6 text-white">{title}</h3>

        <div className="mt-4 flex items-center justify-between border-t border-red-300/10 pt-3">
          <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
            {status}
          </span>
          <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-red-200">
            {expanded ? "Hide details" : "Explore project"}
            <FaChevronDown
              aria-hidden="true"
              className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
            />
          </span>
        </div>
      </button>

      {expanded ? (
        <div
          id={detailsId}
          className="project-details mt-4 border-t border-red-300/15 pt-4"
        >
          <p className="text-sm leading-6 text-gray-300">{description}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {stack.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-red-300/15 bg-red-400/[0.06] px-2 py-1 text-[10px] leading-4 text-gray-300"
              >
                {technology}
              </span>
            ))}
          </div>

          {repoUrl ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary mt-5 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white"
            >
              View GitHub repository
              <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
