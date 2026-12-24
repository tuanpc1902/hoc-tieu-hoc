"use client";

import { useEffect, useRef } from "react";

/** A signal that fires when the screen goes away, to stop whatever it was still sending. */
export function useAbortOnLeave() {
  const controller = useRef<AbortController>(null);
  useEffect(() => {
    controller.current = new AbortController();
    return () => controller.current?.abort();
  }, []);
  return () => controller.current!.signal;
}
