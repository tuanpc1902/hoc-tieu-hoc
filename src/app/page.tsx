import Link from "next/link";
import { Mascot } from "@/components/student/Mascot";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl p-6 text-center">
      <Mascot />
      <h1 className="title">Học Tiểu học</h1>
      <p>Toán, Tiếng Việt và Tiếng Anh cho lớp 1 và lớp 3.</p>
      <p className="mt-6">
        <Link className="button primary" href="/profiles">
          Vào học
        </Link>
      </p>
    </main>
  );
}
