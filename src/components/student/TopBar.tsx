import Link from "next/link";

/** Back on the left, the child's picture on the right. */
export function TopBar({ back, label, child }: { back: string; label: string; child: string }) {
  return (
    <header className="topbar">
      <Link className="button round" href={back} aria-label={label}>
        ‹
      </Link>
      <Link className="avatar" href="/profiles" aria-label={`Đổi hồ sơ, đang là ${child}`}>
        {child.charAt(0)}
      </Link>
    </header>
  );
}
