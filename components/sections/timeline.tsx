"use client";
import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";

const STEPS = [
  {
    period: "2021 to 2022",
    text: "HTML, CSS and JavaScript. Landing pages, a calculator, Tic-Tac-Toe and Etch-a-Sketch.",
  },
  {
    period: "2023",
    text: "Bigger JavaScript apps and React: a CV maker, a memory game and Battleship.",
  },
  {
    period: "2024",
    text: "Node, Express and SQL. A message board, the Inventory App and the Bookstore.",
  },
  {
    period: "2025 to 2026",
    text: "Prisma and PostgreSQL. File Uploader, then BTCalculator.",
  },
];

type Step = (typeof STEPS)[number];

type TrackProps = {
  progress: MotionValue<number>;
  className: string;
};

function Track({ progress, className }: TrackProps) {
  const dotOpacity = useTransform(progress, [0, 0.15], [0, 1]);
  const dotScale = useTransform(progress, [0, 0.15], [0.4, 1]);

  return (
    <span aria-hidden="true" className={className}>
      <m.span
        style={{ scaleX: progress }}
        className="absolute inset-x-0 -top-px h-px origin-left bg-primary motion-reduce:transform-none!"
      />
      <span className="absolute -top-1.25 left-0 size-2.5 rounded-full bg-border" />
      <m.span
        style={{ opacity: dotOpacity, scale: dotScale }}
        className="absolute -top-1.25 left-0 size-2.5 rounded-full bg-primary motion-reduce:transform-none! motion-reduce:opacity-100!"
      />
    </span>
  );
}

type TimelineStepProps = {
  step: Step;
  index: number;
  listProgress: MotionValue<number>;
};

function TimelineStep({ step, index, listProgress }: TimelineStepProps) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress: ownProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "start 50%"],
  });

  const start = index / STEPS.length;
  const end = (index + 1) / STEPS.length;
  const sharedProgress = useTransform(listProgress, [start, end], [0, 1]);

  return (
    <li ref={ref} className="relative border-t border-border pt-5 pr-6">
      <Track progress={ownProgress} className="lg:hidden" />
      <Track progress={sharedProgress} className="hidden lg:inline" />
      <span className="mb-1.5 block text-sm text-muted-foreground">
        {step.period}
      </span>
      {step.text}
    </li>
  );
}

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "start 45%"],
  });

  return (
    <ol
      ref={ref}
      aria-labelledby="timeline-title"
      className="grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
    >
      {STEPS.map((step, index) => (
        <TimelineStep
          key={step.period}
          step={step}
          index={index}
          listProgress={scrollYProgress}
        />
      ))}
    </ol>
  );
}
