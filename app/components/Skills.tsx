"use client";

import { JSX } from "react";
import AnimatedMuiCard from "./custom/AnimatedMuiCard";
import { PROFILE_INFO } from "../const/my-profile-info.constant";

export default function Skills(): JSX.Element {
  return (
    <div className="px-4">
      <div className="max-w-3xl">
        <h2 className="text-center text-primary text-float md:text-left">Skills</h2>
        <p className="mt-3 text-center text-sm leading-7 text-primary opacity-75 md:text-left">
          Technologies and practices I work with, grouped by discipline.
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {PROFILE_INFO.SkillCategories.map((category, index) => (
          <div key={category.id} className={index === 0 ? "md:col-span-2" : ""}>
            <AnimatedMuiCard hoverScale={1.01} duration={0.7} fullHeight>
              <section
                aria-labelledby={`skills-${category.id}`}
                className="flex h-full flex-col bg-[var(--color-primary-bg)] p-5 sm:p-6"
              >
                <h3 id={`skills-${category.id}`} className="text-lg font-black leading-snug text-primary">
                  {category.title}
                </h3>
                <ul role="list" className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[var(--color-primary-border)] bg-white/5 px-3 py-1.5 text-sm font-medium text-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </AnimatedMuiCard>
          </div>
        ))}
      </div>
    </div>
  );
}
