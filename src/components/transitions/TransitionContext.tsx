"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

export interface TransitionPayload {
  slug: string;
  name: string;
  wordmark: string;
  slashMeta: string;
  themeColor: string;
  roleQuery?: string;
  rect: {
    top: number;
    left: number;
    width: number;
    height: number;
  };
}

export type TransitionPhase =
  | "idle"
  | "expanding"
  | "revealing"
  | "returning";

interface TransitionContextValue {
  phase: TransitionPhase;
  payload: TransitionPayload | null;
  startProjectTransition: (payload: TransitionPayload) => void;
  startBackTransition: (targetHref: string, themeColor?: string) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [payload, setPayload] = useState<TransitionPayload | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Once the destination /work/[slug] route mounts, fade the curtain out cleanly
  useEffect(() => {
    if (
      phase === "expanding" &&
      payload &&
      pathname === `/work/${payload.slug}`
    ) {
      const revealTimer = window.setTimeout(() => {
        setPhase("revealing");
      }, 140);

      const doneTimer = window.setTimeout(() => {
        setPhase("idle");
        setPayload(null);
      }, 460);

      timersRef.current.push(revealTimer, doneTimer);
    } else if (phase === "returning" && pathname === "/") {
      const doneTimer = window.setTimeout(() => {
        setPhase("idle");
        setPayload(null);
      }, 260);
      timersRef.current.push(doneTimer);
    }
  }, [pathname, phase, payload]);

  const startProjectTransition = useCallback(
    (nextPayload: TransitionPayload) => {
      clearTimers();
      const targetHref = `/work/${nextPayload.slug}${nextPayload.roleQuery ?? ""}`;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        router.push(targetHref);
        return;
      }

      setPayload(nextPayload);
      setPhase("expanding");

      // Navigate mid-transition (~320ms) so the full-bleed hero mounts under the curtain
      const navTimer = window.setTimeout(() => {
        router.push(targetHref);
      }, 310);

      // Safety fallback in case route transition takes longer
      const safetyTimer = window.setTimeout(() => {
        setPhase("idle");
        setPayload(null);
      }, 2400);

      timersRef.current.push(navTimer, safetyTimer);
    },
    [clearTimers, router]
  );

  const startBackTransition = useCallback(
    (targetHref: string, themeColor = "#FFFFFF") => {
      clearTimers();

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        router.push(targetHref);
        return;
      }

      setPayload({
        slug: "",
        name: "",
        wordmark: "",
        slashMeta: "",
        themeColor,
        rect: {
          top: 0,
          left: 0,
          width: typeof window !== "undefined" ? window.innerWidth : 1280,
          height: typeof window !== "undefined" ? window.innerHeight : 800,
        },
      });
      setPhase("returning");

      const navTimer = window.setTimeout(() => {
        router.push(targetHref);
      }, 180);

      const safetyTimer = window.setTimeout(() => {
        setPhase("idle");
        setPayload(null);
      }, 1400);

      timersRef.current.push(navTimer, safetyTimer);
    },
    [clearTimers, router]
  );

  return (
    <TransitionContext.Provider
      value={{
        phase,
        payload,
        startProjectTransition,
        startBackTransition,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}

export function useProjectTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error(
      "useProjectTransition must be used inside TransitionProvider"
    );
  }
  return ctx;
}
