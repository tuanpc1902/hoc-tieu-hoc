"use client";

import { useState } from "react";
import type { PublicExercise } from "@/lib/exercise/public";
import { Icon } from "./Icon";

type Data = NonNullable<PublicExercise["stimulus"]>;

const money = new Intl.NumberFormat("vi-VN");

function ObjectArt({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 48 48" className="object" role="img" aria-label="một hình">
      {name === "orange" ? (
        <>
          <circle cx="24" cy="27" r="18" fill="#ff9d2e" stroke="currentColor" strokeWidth="2" />
          <path d="M24 9c4-8 12-6 13-4-3 6-9 6-13 4z" fill="var(--color-correct)" />
        </>
      ) : (
        <circle cx="24" cy="24" r="18" fill="#7fb5ee" stroke="currentColor" strokeWidth="2" />
      )}
    </svg>
  );
}

function Clock({ hour, minute }: { hour: number; minute: number }) {
  const hand = (turn: number, length: number, width: number) => (
    <line
      x1="50"
      y1="50"
      x2={50 + length * Math.sin(turn * 2 * Math.PI)}
      y2={50 - length * Math.cos(turn * 2 * Math.PI)}
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
  return (
    <svg viewBox="0 0 100 100" className="figure" role="img" aria-label="Mặt đồng hồ">
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = ((i + 1) / 12) * 2 * Math.PI;
        return (
          <text
            key={i}
            x={50 + 38 * Math.sin(angle)}
            y={50 - 38 * Math.cos(angle) + 3}
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
          >
            {i + 1}
          </text>
        );
      })}
      {hand(((hour % 12) + minute / 60) / 12, 22, 4)}
      {hand(minute / 60, 32, 2)}
    </svg>
  );
}

const shapes: Record<Extract<Data, { kind: "shape" }>["shape"], string> = {
  square: "M20 20h60v60H20z",
  rectangle: "M10 28h80v44H10z",
  triangle: "M50 16l36 66H14z",
  circle: "M50 14a36 36 0 110 72 36 36 0 110-72z",
};

function AudioClip({ src, transcript, lang, onUnavailable }: AudioProps) {
  const [failed, setFailed] = useState(false);
  const play = async () => {
    try {
      await new Audio(`/media/${src}`).play();
      setFailed(false);
    } catch {
      setFailed(true);
      onUnavailable();
    }
  };
  return (
    <div>
      <button type="button" className="button" onClick={play}>
        <Icon name="speaker" /> {failed ? "Thử lại" : "Nghe"}
      </button>
      {failed && transcript && <p lang={lang}>{transcript}</p>}
    </div>
  );
}

type AudioProps = {
  src: string;
  transcript?: string;
  lang?: string;
  onUnavailable: () => void;
};

type Props = { data: Data; lang?: string; onUnavailable: () => void };

export function Stimulus({ data, lang, onUnavailable }: Props) {
  switch (data.kind) {
    case "objects":
      return (
        <ul className="row" aria-label={data.alt}>
          {Array.from({ length: data.count }, (_, i) => (
            <li key={i}>
              <ObjectArt name={data.object} />
            </li>
          ))}
        </ul>
      );
    case "clock":
      return <Clock hour={data.hour} minute={data.minute} />;
    case "money":
      // Placeholder notes until approved illustrations exist.
      return (
        <ul className="row" aria-label="Tiền">
          {data.notes.map((note, i) => (
            <li key={i} className="note">
              {money.format(note)} đồng
            </li>
          ))}
        </ul>
      );
    case "shape":
      return (
        <figure>
          <svg viewBox="0 0 100 100" className="figure" role="img" aria-label={data.alt}>
            <path d={shapes[data.shape]} fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
          {data.marks.length > 0 && <figcaption>{data.marks.join(", ")}</figcaption>}
        </figure>
      );
    case "image":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={`/media/${data.src}`} alt={data.alt} className="picture" />;
    case "passage":
      return (
        <article className="passage">
          <h2>{data.title}</h2>
          {data.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>
      );
    case "table":
      return (
        <table className="table">
          <thead>
            <tr>
              {data.headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "audio":
      return (
        <AudioClip
          src={data.src}
          transcript={data.transcript}
          lang={lang}
          onUnavailable={onUnavailable}
        />
      );
  }
}
