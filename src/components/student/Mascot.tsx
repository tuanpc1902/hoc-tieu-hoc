export function Mascot({ size = 128 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/nghe.svg" alt="" width={size} height={size} />;
}
