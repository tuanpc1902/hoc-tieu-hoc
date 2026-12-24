import Link from "next/link";
import { logoutAction } from "@/app/parent/actions";
import { db } from "@/lib/db";
import { requireParent } from "@/lib/parent/access";
import { childrenOf } from "@/lib/parent/children";

export const metadata = { title: "Hồ sơ của con" };

export default async function ChildrenPage() {
  const children = await childrenOf(db, await requireParent());
  return (
    <>
      <h1 className="title">Hồ sơ</h1>
      <ul className="stack">
        {children.map((child) => (
          <li key={child.id}>
            <Link className="button" href={`/parent/children/${child.id}`}>
              {child.nickname}, lớp {child.grade}, {child.dailyMinutes} phút mỗi ngày
            </Link>
          </li>
        ))}
      </ul>
      <p className="row">
        <Link className="button primary" href="/parent/children/new">
          Thêm hồ sơ
        </Link>
      </p>
      <form action={logoutAction}>
        <button type="submit" className="button">
          Đăng xuất khỏi thiết bị này
        </button>
      </form>
    </>
  );
}
