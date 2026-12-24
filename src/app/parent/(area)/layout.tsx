import Link from "next/link";
import type { ReactNode } from "react";
import { lockAction } from "@/app/parent/actions";
import { AutoLock } from "@/components/parent/AutoLock";
import { requireParent } from "@/lib/parent/access";

export default async function ParentLayout({ children }: { children: ReactNode }) {
  await requireParent();
  return (
    <div className="parent">
      <nav className="parent-nav" aria-label="Khu vực phụ huynh">
        <Link className="button" href="/parent">
          Tiến độ
        </Link>
        <Link className="button" href="/parent/children">
          Hồ sơ
        </Link>
        <form action={lockAction}>
          <button type="submit" className="button">
            Khóa và thoát
          </button>
        </form>
      </nav>
      <main className="mx-auto max-w-3xl p-4">{children}</main>
      <AutoLock />
    </div>
  );
}
