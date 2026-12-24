import Link from "next/link";
import { Mascot } from "@/components/student/Mascot";

export const metadata = { title: "Nghỉ thôi" };

export default function RestPage() {
  return (
    <main className="mx-auto max-w-3xl p-4 text-center">
      <Mascot />
      <h1 className="title">Nghỉ thôi!</h1>
      <p>Hôm nay con học đủ rồi. Bài của con đã được lưu.</p>
      <Link className="button" href="/profiles">
        Đổi hồ sơ
      </Link>
    </main>
  );
}
