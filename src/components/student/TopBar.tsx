import Link from "next/link";

/** Back on the left, the child's picture on the right. */
type Props = { back: string; label: string; child: { nickname: string; avatar: string } };

export function TopBar({ back, label, child }: Props) {
  return (
    <header className="topbar">
      <Link className="button round" href={back} aria-label={label}>
        ‹
      </Link>
      <Link
        className="avatar"
        data-color={child.avatar}
        href="/profiles"
        aria-label={`${child.nickname.charAt(0)}, đổi hồ sơ của ${child.nickname}`}
      >
        {child.nickname.charAt(0)}
      </Link>
    </header>
  );
}
