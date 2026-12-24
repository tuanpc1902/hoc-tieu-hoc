const paths = {
  speaker: "M4 9h4l5-4v14l-5-4H4zM16 9q2 3 0 6M19 6q4 6 0 12",
  check: "M4 13l5 5L20 7",
  retry: "M20 11a8 8 0 10-2 6M20 4v7h-7",
  hint: "M9 18h6M10 21h4M8 14a6 6 0 118 0l-1 1H9z",
  point: "M4 12h15M13 6l6 6-6 6",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 018 0v3",
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
