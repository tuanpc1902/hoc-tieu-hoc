import Link from "next/link";
import { Mascot } from "@/components/student/Mascot";
import { TopBar } from "@/components/student/TopBar";
import { findLesson, SUBJECTS } from "@/lib/content/load";
import { resumeLesson } from "@/lib/learn/queries";
import { requireTime, student } from "@/lib/session";

export const metadata = { title: "Trang chủ" };

export default async function LearnPage() {
  const { child, curriculum } = await student();
  await requireTime(child);
  const resumeId = await resumeLesson(child.id, curriculum);
  const resume = resumeId ? findLesson(curriculum, resumeId) : undefined;

  return (
    <main className="mx-auto max-w-3xl p-4">
      <TopBar back="/profiles" label="Quay lại chọn hồ sơ" child={child} />
      <h1 className="title">Chào {child.nickname}!</h1>
      {resume && (
        <Link className="card resume" href={`/lesson/${resume.lesson.id}/play`}>
          <Mascot size={64} />
          <span>
            <strong>Học tiếp</strong>
            <br />
            {resume.subject.title}, {resume.lesson.title.toLocaleLowerCase("vi")}
          </span>
        </Link>
      )}
      <ul className="cards">
        {SUBJECTS.map(({ slug, title, sample }) => {
          const ready = curriculum.subjects.some((s) => s.slug === slug);
          const inside = (
            <>
              <span className="sample">{sample}</span>
              <strong>{title}</strong>
              {slug === "english" && child.grade === 1 && <small>Làm quen</small>}
              {!ready && <small>Sắp có bài</small>}
            </>
          );
          return (
            <li key={slug}>
              {ready ? (
                <Link className="card" data-subject={slug} href={`/learn/${slug}`}>
                  {inside}
                </Link>
              ) : (
                <div className="card unavailable">{inside}</div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="text-center">
        <Link className="button" href="/rewards">
          ★ Phiếu bé ngoan
        </Link>{" "}
        <Link className="button" href="/parent/unlock">
          Phụ huynh
        </Link>
      </p>
    </main>
  );
}
