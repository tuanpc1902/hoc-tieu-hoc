import { TopBar } from "@/components/student/TopBar";
import { db } from "@/lib/db";
import { localDate, STARS_PER_BADGE, streak } from "@/lib/learn/rules";
import { student } from "@/lib/session";

export const metadata = { title: "Phiếu bé ngoan" };

export default async function RewardsPage() {
  const { child } = await student();
  const where = { childId: child.id };
  const stars = await db.reward.count({ where: { ...where, type: "star" } });
  const badges = await db.reward.count({ where: { ...where, type: "badge" } });
  const days = await db.dailyUsage.findMany({ where, select: { localDate: true } });
  const run = streak(
    days.map((d) => d.localDate),
    localDate(new Date()),
  );

  return (
    <main className="mx-auto max-w-3xl p-4 text-center">
      <TopBar back="/learn" label="Quay lại trang chủ" child={child.nickname} />
      <h1 className="title">Phiếu bé ngoan</h1>
      <section className="exercise">
        {stars === 0 ? (
          <p>Phiếu còn trống. Học xong một bài để dán sao đầu tiên nhé.</p>
        ) : (
          <>
            <p className="star" aria-hidden="true">
              {"★".repeat(stars)}
            </p>
            <p>
              Con có {stars} sao. Còn {STARS_PER_BADGE - (stars % STARS_PER_BADGE)} sao nữa được huy
              hiệu.
            </p>
          </>
        )}
        <p>Huy hiệu: {badges}</p>
        {run > 1 && <p>Con đã học {run} ngày liên tiếp.</p>}
      </section>
    </main>
  );
}
