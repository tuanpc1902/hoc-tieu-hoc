/** A touchable card showing text, a picture, or both. */
import type { ComponentProps } from "react";

export type CardData = { id: string; text?: string; image?: string; alt?: string };

export function CardFace({ card }: { card: CardData }) {
  return (
    <>
      {card.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/media/${card.image}`} alt={card.alt ?? ""} className="card-image" />
      )}
      {card.text}
    </>
  );
}

export function Card({
  card,
  state,
  ...props
}: { card: CardData; state?: "model" | "wrong" | "right" } & ComponentProps<"button">) {
  return (
    <button type="button" className="tile" data-state={state} {...props}>
      <CardFace card={card} />
    </button>
  );
}
