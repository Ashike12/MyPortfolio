"use client";

import { JSX } from "react";
import { motion } from "framer-motion";
import { FiArrowDown, FiArrowRight, FiCornerUpLeft, FiRepeat } from "react-icons/fi";
import {
  AI_ENGINEERING,
  WORKFLOW_OWNER_LABEL,
  WorkflowOwner,
  WorkflowStep,
} from "../const/ai-engineering.constant";

// Ownership is shown with a text label AND a border/chip style, never colour alone.
function chipClass(owner: WorkflowOwner): string {
  switch (owner) {
    case "human":
      return "bg-accent border border-transparent";
    case "shared":
      return "border border-accent text-accent";
    case "ai":
      return "border border-dashed border-accent text-accent";
    default:
      return "border border-primary text-primary";
  }
}

function cardBorderClass(owner: WorkflowOwner): string {
  return owner === "ai" || owner === "shared" ? "border-dashed border-accent" : "border-primary";
}

function StepCard({ step, number }: { step: WorkflowStep; number: number }): JSX.Element {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`h-full rounded-2xl border bg-[var(--color-primary-bg)] p-4 ${cardBorderClass(step.owner)}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span aria-hidden="true" className="text-2xl font-black tabular-nums text-accent">
          {String(number).padStart(2, "0")}
        </span>
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${chipClass(step.owner)}`}>
          {WORKFLOW_OWNER_LABEL[step.owner]}
        </span>
      </div>
      <h4 className="mt-3 text-base font-black leading-snug text-primary">{step.title}</h4>
      <p className="mt-2 text-sm leading-6 text-primary opacity-75">{step.detail}</p>
    </motion.div>
  );
}

// Arrow into the next step: downward on narrow screens, sideways between columns on wide ones.
function Connector({ showOnWide }: { showOnWide: boolean }): JSX.Element {
  return (
    <>
      <FiArrowDown aria-hidden="true" className="mx-auto mt-3 text-lg text-accent sm:hidden" />
      {showOnWide && (
        <span
          aria-hidden="true"
          className="absolute -right-6 top-1/2 hidden w-6 -translate-y-1/2 justify-center text-accent lg:flex"
        >
          <FiArrowRight />
        </span>
      )}
    </>
  );
}

function BranchLabel({ children }: { children: string }): JSX.Element {
  return (
    <p className="my-4 flex items-center justify-center gap-2 text-center text-sm font-semibold text-accent">
      <FiArrowDown aria-hidden="true" className="shrink-0" />
      {children}
    </p>
  );
}

export default function AiWorkflow(): JSX.Element {
  const { workflowIntro, workflowNote, workflowMain, workflowLoop, workflowFinal } = AI_ENGINEERING;
  const legend: WorkflowOwner[] = ["human", "shared", "ai"];

  return (
    <div className="mt-14">
      <h3 className="text-center text-2xl text-primary md:text-left">How a change moves from request to delivery</h3>
      <p className="mt-3 max-w-3xl text-center text-sm leading-7 text-primary opacity-80 md:text-left">
        {workflowIntro}
      </p>

      <ul role="list" aria-label="Legend" className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
        {legend.map((owner) => (
          <li key={owner} className={`rounded-full px-3 py-1 text-xs font-semibold ${chipClass(owner)}`}>
            {WORKFLOW_OWNER_LABEL[owner]}
          </li>
        ))}
      </ul>

      {/* Steps 1-8 */}
      <ol role="list" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {workflowMain.map((step, index) => (
          <li key={step.id} className="relative flex flex-col">
            <div className="flex-1">
              <StepCard step={step} number={index + 1} />
            </div>
            <Connector showOnWide={index % 4 !== 3} />
          </li>
        ))}
      </ol>

      <BranchLabel>If testing finds defects, the correction loop starts</BranchLabel>

      {/* Steps 9-11: loop */}
      <div className="rounded-3xl border border-dashed border-accent bg-black/10 p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <FiRepeat aria-hidden="true" className="shrink-0 text-xl text-accent" />
          <h4 className="text-lg font-black text-primary">{workflowLoop.title}</h4>
        </div>
        <p className="mt-1 text-sm leading-6 text-primary opacity-75">{workflowLoop.detail}</p>

        <ol
          role="list"
          start={workflowMain.length + 1}
          className="mt-5 grid gap-3 md:grid-cols-3 md:gap-6"
        >
          {workflowLoop.steps.map((step, index) => (
            <li key={step.id} className="relative flex flex-col">
              <div className="flex-1">
                <StepCard step={step} number={workflowMain.length + 1 + index} />
              </div>
              {index < workflowLoop.steps.length - 1 && (
                <>
                  <FiArrowDown aria-hidden="true" className="mx-auto mt-3 text-lg text-accent md:hidden" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-6 top-1/2 hidden w-6 -translate-y-1/2 justify-center text-accent md:flex"
                  >
                    <FiArrowRight />
                  </span>
                </>
              )}
            </li>
          ))}
        </ol>

        <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-accent">
          <FiCornerUpLeft aria-hidden="true" className="shrink-0" />
          {workflowLoop.returnNote}
        </p>
      </div>

      <BranchLabel>Once validated, the work is delivered</BranchLabel>

      {/* Step 12 */}
      <ol
        role="list"
        start={workflowMain.length + workflowLoop.steps.length + 1}
        className="mx-auto max-w-sm"
      >
        <li>
          <StepCard step={workflowFinal} number={workflowMain.length + workflowLoop.steps.length + 1} />
        </li>
      </ol>

      <p className="mt-6 text-center text-sm font-semibold leading-7 text-primary opacity-80">
        {workflowNote}
      </p>
    </div>
  );
}
