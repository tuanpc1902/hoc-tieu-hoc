/** Sending again after the network drops (docs/design/07-architecture.md). */

const RETRY_MS = 5_000;

/** A server action that never reached the server fails in `fetch`, with a TypeError. */
export const isOffline = (error: unknown) => !navigator.onLine || error instanceof TypeError;

/** The `online` event, or a few seconds: some drops never fire the event. */
const pause = (signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const done = () => {
      window.clearTimeout(timer);
      window.removeEventListener("online", done);
      signal.removeEventListener("abort", done);
      if (signal.aborted) reject(signal.reason);
      else resolve();
    };
    const timer = window.setTimeout(done, RETRY_MS);
    window.addEventListener("online", done);
    signal.addEventListener("abort", done);
  });

/** Keeps sending until it gets through. Any other failure is passed on. */
export async function sendWhenOnline<T>(
  send: () => Promise<T>,
  onWait: () => void,
  signal: AbortSignal,
): Promise<T> {
  for (;;) {
    signal.throwIfAborted();
    try {
      return await send();
    } catch (error) {
      if (!isOffline(error)) throw error;
      onWait();
      await pause(signal);
    }
  }
}
