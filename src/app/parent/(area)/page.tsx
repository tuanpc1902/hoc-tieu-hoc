import Link from "next/link";
import { db } from "@/lib/db";
import { requireParent } from "@/lib/parent/access";
import { childrenOf } from "@/lib/parent/children";
import { overview } from "@/lib/parent/overview";

export const metadata = { title: "Tiến độ của con" };

export default async function ParentPage({
  searchParams,
}: {
  searchParams: Promise<{ child?: string }>;
}) {
  const parentId = await requireParent();
  const children = await childrenOf(db, parentId);
  const { child: chosen } = await searchParams;
  const child = children.find((c) => c.id === chosen) ?? children[0];

  if (!child) {
    return (
      <>
        <h1 className="title">Tiến độ</h1>
        <p>Chưa có hồ sơ nào.</p>
        <Link className="button primary" href="/parent/children/new">
          Thêm hồ sơ
        </Link>
      </>
    );
  }
  const report = await overview(child, new Date());

  return (
    <>
      <h1 className="title">Tiến độ của {child.nickname}</h1>
      {children.length > 1 && (
        <p className="row">
          {children.map((c) => (
            <Link
              key={c.id}
              className="button"
              href={`/parent?child=${c.id}`}
              aria-current={c.id === child.id ? "page" : undefined}
            >
              {c.nickname}, lớp {c.grade}
            </Link>
          ))}
        </p>
      )}
      <dl className="stats">
        <div>
          <dt>Hôm nay</dt>
          <dd>{report.minutesToday} phút</dd>
        </div>
        <div>
          <dt>Còn lại hôm nay</dt>
          <dd>{report.minutesLeft} phút</dd>
        </div>
        <div>
          <dt>7 ngày qua</dt>
          <dd>{report.minutesWeek} phút</dd>
        </div>
        <div>
          <dt>Sao</dt>
          <dd>{report.stars}</dd>
        </div>
      </dl>
      {!report.started && <p>Con chưa làm bài nào nên chưa có dữ liệu.</p>}
      {report.subjects.map((subject) => (
        <section key={subject.title} className="exercise report">
          <h2>{subject.title}</h2>
          <p>
            Đã xong {subject.done.length} / {subject.total} bài
            {subject.done.length > 0 && `: ${subject.done.join(", ")}`}
          </p>
          {subject.review.length > 0 && <p>Nên ôn: {subject.review.join(", ")}</p>}
        </section>
      ))}
    </>
  );
}
