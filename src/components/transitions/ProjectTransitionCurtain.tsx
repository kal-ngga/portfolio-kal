"use client";

import { AnimatePresence, motion } from "motion/react";
import { useProjectTransition } from "./TransitionContext";

export function ProjectTransitionCurtain() {
  const { phase, payload } = useProjectTransition();

  return (
    <AnimatePresence>
      {phase !== "idle" && payload && phase !== "returning" && (
        <motion.div
          key={`expand-${payload.slug}`}
          aria-hidden="true"
          initial={{
            top: payload.rect.top,
            left: payload.rect.left,
            width: payload.rect.width,
            height: payload.rect.height,
            borderRadius: 12,
            opacity: 1,
          }}
          animate={{
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            borderRadius: 0,
            opacity: phase === "revealing" ? 0 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{
            top: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
            left: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
            width: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
            height: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
            borderRadius: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
          }}
          style={{ backgroundColor: payload.themeColor }}
          className="bg-dot-matrix-dark pointer-events-none fixed z-50 flex flex-col justify-between overflow-hidden p-8 md:p-14"
        >
          <motion.div
            initial={{ opacity: 0.9 }}
            animate={{ opacity: phase === "revealing" ? 0 : 1 }}
            transition={{ duration: 0.22 }}
            className="mx-auto flex h-full w-full max-w-[820px] flex-col justify-between py-6"
          >
            <span className="font-mono text-xs tracking-[0.14em] text-white/80">
              {payload.wordmark}
            </span>

            <div>
              <h2 className="heading-display text-3xl font-semibold text-white md:text-5xl">
                {payload.name}
              </h2>
              <p className="mt-4 font-mono text-xs text-white/80">
                {payload.slashMeta}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}

      {phase === "returning" && (
        <motion.div
          key="return-curtain"
          aria-hidden="true"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-50 bg-white/95"
        />
      )}
    </AnimatePresence>
  );
}
