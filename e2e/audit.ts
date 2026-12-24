/** WCAG AA checks for one screen, at tablet (first), phone and desktop widths. */
import { expect, type Page } from "@playwright/test";
import { createRequire } from "node:module";

const axePath = createRequire(import.meta.url).resolve("axe-core/axe.min.js");

const WIDTHS = [
  { width: 768, height: 1024 },
  { width: 320, height: 640 },
  { width: 1280, height: 800 },
];
const MIN_TOUCH = 44;

export async function audit(page: Page, name: string) {
  // axe cannot judge contrast over the squared-paper gradient, so it looks at the plain colour.
  const plain = await page.addStyleTag({ content: "body { background-image: none !important; }" });
  for (const size of WIDTHS) {
    await page.setViewportSize(size);
    const at = `${name} at ${size.width}px`;
    await page.addScriptTag({ path: axePath });
    const violations = await page.evaluate(async () => {
      const axe = (window as unknown as { axe: typeof import("axe-core") }).axe;
      const result = await axe.run(document, {
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
      });
      // Anything axe could not decide about contrast counts too, or it would pass unseen.
      // Except lone symbols (✕, ★), which axe never judges: they were checked by hand.
      const unsure = result.incomplete
        .filter((v) => v.id === "color-contrast")
        .map((v) => ({
          ...v,
          nodes: v.nodes.filter((n) => !n.any[0]?.message.includes("non-text characters")),
        }))
        .filter((v) => v.nodes.length > 0);
      return [...result.violations, ...unsure].map(
        (v) => `${v.id}: ${v.nodes.map((n) => `${n.target} (${n.any[0]?.message})`).join(" ")}`,
      );
    });
    expect.soft(violations, `axe, ${at}`).toEqual([]);

    const layout = await page.evaluate((min) => {
      const controls = document.querySelectorAll<HTMLElement>(
        "a[href], button, input:not([type=hidden]), select, textarea, summary",
      );
      const small = [...controls].flatMap((control) => {
        // A checkbox is touched through its label.
        const target = control.matches("[type=checkbox]") ? control.closest("label")! : control;
        const box = target.getBoundingClientRect();
        const hidden = box.width === 0 || control.closest("nextjs-portal");
        if (hidden || (box.width >= min - 0.5 && box.height >= min - 0.5)) return [];
        return [`${control.outerHTML.slice(0, 80)} ${box.width}x${box.height}`];
      });
      const root = document.documentElement;
      return { small, overflow: root.scrollWidth - root.clientWidth };
    }, MIN_TOUCH);
    expect.soft(layout.small, `touch targets, ${at}`).toEqual([]);
    expect.soft(layout.overflow, `horizontal scroll, ${at}`).toBeLessThanOrEqual(0);
  }
  await plain.evaluate((style) => (style as Element).remove());
  await page.setViewportSize(WIDTHS[0]!);
}
