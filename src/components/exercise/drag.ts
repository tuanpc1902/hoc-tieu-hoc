/** Dragging is an extra: every template also works by touching a card, then its place. */
import type { DragEvent } from "react";

export const dragSource = (id: string) => ({
  draggable: true,
  onDragStart: (e: DragEvent) => e.dataTransfer.setData("text/plain", id),
});

export const dropTarget = (drop: (id: string) => void) => ({
  onDragOver: (e: DragEvent) => e.preventDefault(),
  onDrop: (e: DragEvent) => {
    e.preventDefault();
    drop(e.dataTransfer.getData("text/plain"));
  },
});
