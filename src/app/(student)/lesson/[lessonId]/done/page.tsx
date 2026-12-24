import Link from "next/link";
import { redirect } from "next/navigation";
import { Mascot } from "@/components/student/Mascot";
import { openLesson } from "@/lib/learn/open-lesson";

type Props = {
  params: Promise<{ lessonId: string }>;
  searchParams: Promise<{ star?: string; badge?: string }>;
};

export default async function DonePage({ params, searchParams }: Props) {
  const { lessonId } = await params;
  const { star, badge } = await searchParams;
  const { subject, next, completed } = await openLesson(lessonId, { untimed: true });
  if (!completed) redirect(`/lesson/${lessonId}`);

  return (
    <main className="mx-auto max-w-3xl p-4 text-center">
      <Mascot />
      <h1 className="title">Con làm xong bài rồi!</h1>
      {star ? (
        <p>
          <span className="star new" aria-hidden="true">
            ★
          </span>
          <br />
          Thêm 1 sao mới vào phiếu bé ngoan.
        </p>
      ) : (
        <p>Con đã ôn lại rất chăm.</p>
      )}
      {badge && <p className="badge-new">Con được huy hiệu mới!</p>}
      <div className="row">
        {next && (
          <Link className="button primary" href={`/lesson/${next.id}`}>
            Bài tiếp theo
          </Link>
        )}
        <Link className="button" href={`/learn/${subject.slug}`}>
          Về bản đồ
        </Link>
        <Link className="button" href="/rewards">
          Xem phiếu
        </Link>
      </div>
    </main>
  );
}
