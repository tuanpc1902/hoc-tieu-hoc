import { LessonRunner } from "@/components/student/LessonRunner";
import { toPublic } from "@/lib/exercise/public";
import { openLesson } from "@/lib/learn/open-lesson";

export default async function PlayPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const { child, curriculum, subject, lesson, start } = await openLesson(lessonId);

  return (
    <LessonRunner
      key={lesson.id}
      childId={child.id}
      lessonId={lesson.id}
      exercises={lesson.exercises.map(toPublic)}
      start={start < lesson.exercises.length ? start : 0}
      grade={curriculum.grade.grade}
      autoSpeak={curriculum.grade.autoSpeak}
      exitHref={`/learn/${subject.slug}`}
    />
  );
}
