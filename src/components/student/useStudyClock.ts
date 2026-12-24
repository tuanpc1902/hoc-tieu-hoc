"use client";

import { useEffect, type RefObject } from "react";
import { heartbeat } from "@/app/actions";

const IDLE_MS = 2 * 60_000;

/** Reports study time while the page is visible and touched within the last two minutes. */
export function useStudyClock(childId: string, timeUp: RefObject<boolean>) {
  useEffect(() => {
    let active = Date.now();
    const touch = () => (active = Date.now());
    const events = ["pointerdown", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, touch));

    const send = async () => {
      if (document.visibilityState !== "visible" || Date.now() - active > IDLE_MS) return;
      try {
        if ((await heartbeat(childId)).timeUp) timeUp.current = true;
      } catch {
        // Offline: the next heartbeat or answer will catch up.
      }
    };
    // The first one comes at half a tick, so short visits are counted fairly on average.
    let repeat: number | undefined;
    const first = window.setTimeout(() => {
      void send();
      repeat = window.setInterval(send, 30_000);
    }, 15_000);

    return () => {
      window.clearTimeout(first);
      window.clearInterval(repeat);
      events.forEach((name) => window.removeEventListener(name, touch));
    };
  }, [childId, timeUp]);
}
