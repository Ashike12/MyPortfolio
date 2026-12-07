"use client";

import { JSX } from "react";
import { MotionConfig } from "framer-motion";
import { FiCheckCircle, FiGitMerge, FiImage, FiLayers, FiSliders } from "react-icons/fi";
import type { IconType } from "react-icons";
import { AI_ENGINEERING } from "../const/ai-engineering.constant";
import AnimatedMuiCard from "./custom/AnimatedMuiCard";
import AiWorkflow from "./AiWorkflow";

const pillarIcons: Record<string, IconType> = {
  harness: FiSliders,
  context: FiLayers,
  agentic: FiGitMerge,
  testing: FiCheckCircle,
  debugging: FiImage,
};

// Five cards fill a 6-column grid as 3 + 2 on large screens; the last one spans two columns on medium.
function pillarSpan(index: number): string {
  if (index < 3) return "lg:col-span-2";
  if (index === 4) return "md:col-span-2 lg:col-span-3";
  return "lg:col-span-3";
}

export default function AiEngineering(): JSX.Element {
  const { eyebrow, title, intro, ownership, pillars } = AI_ENGINEERING;

  return (
    <MotionConfig reducedMotion="user">
      <div className="px-4">
        <div className="max-w-3xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-accent md:text-left">
            {eyebrow}
          </p>
          <h2
            id="ai-engineering-heading"
            className="mt-2 text-center text-primary text-float md:text-left"
          >
            {title}
          </h2>
          <p className="mt-3 text-center text-sm leading-7 text-primary opacity-80 md:text-left">
            {intro}
          </p>
        </div>

        <p className="mt-6 rounded-r-2xl border-l-4 border-accent bg-black/10 p-4 text-sm font-semibold leading-7 text-primary">
          {ownership}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {pillars.map((pillar, index) => {
            const Icon = pillarIcons[pillar.id];
            return (
              <div key={pillar.id} className={pillarSpan(index)}>
                <AnimatedMuiCard hoverScale={1.01} duration={0.7} fullHeight>
                  <article className="flex h-full flex-col bg-[var(--color-primary-bg)] p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="bg-accent flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-black"
                      >
                        {pillar.letter}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-lg font-black leading-snug text-primary">{pillar.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-primary opacity-75">{pillar.summary}</p>
                      </div>
                      {Icon && (
                        <Icon aria-hidden="true" className="ml-auto mt-1 shrink-0 text-xl text-accent" />
                      )}
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {pillar.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-6 text-primary opacity-85">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </AnimatedMuiCard>
              </div>
            );
          })}
        </div>

        <AiWorkflow />
      </div>
    </MotionConfig>
  );
}
