"use client";

import { useEffect } from "react";
import { keepUnlocked, lockAction } from "@/app/parent/actions";

const IDLE_MS = 5 * 60_000;
const REFRESH_MS = 60_000;

/** Locks after five quiet minutes; activity keeps the area open. */
export function AutoLock() {
  useEffect(() => {
    // Back can bring this area out of the browser's cache, so ask the server again.
    void keepUnlocked();
    let active = Date.now();
    let refreshed = Date.now();
    const touch = () => {
      active = Date.now();
      if (active - refreshed < REFRESH_MS) return;
      refreshed = active;
      void keepUnlocked();
    };
    const events = ["pointerdown", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, touch));
    const timer = window.setInterval(() => {
      if (Date.now() - active >= IDLE_MS) void lockAction();
    }, 10_000);
    return () => {
      window.clearInterval(timer);
      events.forEach((name) => window.removeEventListener(name, touch));
    };
  }, []);
  return null;
}
