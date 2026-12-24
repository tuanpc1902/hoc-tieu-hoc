import { notFound } from "next/navigation";
import { LessonPath } from "@/components/student/LessonPath";
import { TopBar } from "@/components/student/TopBar";
import { progressOf } from "@/lib/learn/queries";
import { lessonStates } from "@/lib/learn/rules";
import { student } from "@/lib/session";

export const metadata = { title: "Bản đồ bài học" };

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: slug } = await params;
  const { child, curriculum } = await student();
  const subject = curriculum.subjects.find((s) => s.slug === slug);
  if (!subject) notFound();
  const progress = await progressOf(child.id);

  return (
    <main className="mx-auto max-w-3xl p-4">
      <TopBar back="/learn" label="Quay lại trang chủ" child={child.nickname} />
      <h1 className="title">{subject.title}</h1>
      {subject.topics.map((topic) => {
        const states = lessonStates(
          topic.lessons.map((l) => l.id),
          progress,
        );
        return (
          <section key={topic.id}>
            <h2 className="topic">{topic.title}</h2>
            <LessonPath
              lessons={topic.lessons.map((l, i) => ({
                id: l.id,
                title: l.title,
                state: states[i]!,
              }))}
            />
          </section>
        );
      })}
    </main>
  );
}
