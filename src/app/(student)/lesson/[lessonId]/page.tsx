import Link from "next/link";
import { ExampleCard } from "@/components/student/ExampleCard";
import { TopBar } from "@/components/student/TopBar";
import { openLesson } from "@/lib/learn/open-lesson";

export default async function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const { child, curriculum, subject, lesson } = await openLesson(lessonId);

  return (
    <main className="mx-auto max-w-3xl p-4">
      <TopBar back={`/learn/${subject.slug}`} label="Quay lại bản đồ" child={child} />
      <h1 className="title">{lesson.title}</h1>
      <ExampleCard
        text={lesson.example?.text ?? lesson.objective}
        stimulus={lesson.example?.stimulus}
        lang={subject.slug === "english" ? "en" : undefined}
        autoSpeak={curriculum.grade.autoSpeak}
      />
      <p className="text-center">
        <Link className="button primary" href={`/lesson/${lesson.id}/play`}>
          Bắt đầu
        </Link>
      </p>
    </main>
  );
}
