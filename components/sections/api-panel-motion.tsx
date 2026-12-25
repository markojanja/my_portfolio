"use client";

import { createContext, use, useRef, useState } from "react";
import { useInView } from "motion/react";
import * as m from "motion/react-m";
import { Tabs } from "@/components/ui/tabs";

// Seconds. "intro" plays once, "quick" plays on every tab click after that.
const TIMING = {
  intro: {
    type: 0.4,
    letter: 0.07,
    press: 1,
    status: 1.3,
    lines: 1.45,
    line: 0.07,
  },
  quick: { type: 0, letter: 0, press: 0, status: 0.05, lines: 0.1, line: 0.02 },
};
const MAX_LINES_DELAY = 0.8;

const SHOWN = "motion-reduce:opacity-100!";

const PlaybackContext = createContext({
  playing: false,
  timing: TIMING.intro,
});

export function ApiPanelTabs({
  defaultValue,
  children,
}: {
  defaultValue: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const playing = useInView(ref, { once: true, amount: 0.5 });
  const [switched, setSwitched] = useState(false);

  return (
    <PlaybackContext
      value={{ playing, timing: switched ? TIMING.quick : TIMING.intro }}
    >
      <Tabs
        ref={ref}
        defaultValue={defaultValue}
        onValueChange={() => setSwitched(true)}
        className="gap-0"
      >
        {children}
      </Tabs>
    </PlaybackContext>
  );
}

export function MethodBadge({ children }: { children: React.ReactNode }) {
  const { playing, timing } = use(PlaybackContext);

  return (
    <m.span
      animate={playing ? { scale: [1, 0.88, 1] } : undefined}
      transition={{ delay: timing.press, duration: 0.25 }}
      className="rounded-md bg-syntax-key px-2 py-1 text-xs font-medium text-panel"
    >
      {children}
    </m.span>
  );
}

export function TypedPath({ path }: { path: string }) {
  const { playing, timing } = use(PlaybackContext);

  return (
    <>
      <span className="sr-only">{path}</span>
      <span aria-hidden="true">
        {[...path].map((letter, index) => (
          <m.span
            key={index}
            initial={{ opacity: 0 }}
            animate={playing ? { opacity: 1 } : undefined}
            transition={{
              delay: timing.type + index * timing.letter,
              duration: 0.01,
            }}
            className={SHOWN}
          >
            {letter}
          </m.span>
        ))}
      </span>
    </>
  );
}

export function ResponseStatus({ children }: { children: React.ReactNode }) {
  const { playing, timing } = use(PlaybackContext);

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={playing ? { opacity: 1 } : undefined}
      transition={{ delay: timing.status, duration: 0.15 }}
      className={`flex gap-4.5 ${SHOWN}`}
    >
      {children}
    </m.div>
  );
}

export function ResponseLine({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const { playing, timing } = use(PlaybackContext);

  return (
    <m.span
      initial={{ opacity: 0 }}
      animate={playing ? { opacity: 1 } : undefined}
      transition={{
        delay: timing.lines + Math.min(index * timing.line, MAX_LINES_DELAY),
        duration: 0.2,
      }}
      className={SHOWN}
    >
      {children}
    </m.span>
  );
}
