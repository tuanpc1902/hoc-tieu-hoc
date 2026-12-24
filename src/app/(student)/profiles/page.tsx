import Link from "next/link";
import { selectProfile } from "@/app/actions";
import { Mascot } from "@/components/student/Mascot";
import { profiles, signedInParent } from "@/lib/session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Ai học hôm nay?" };

export default async function ProfilesPage() {
  const signedIn = await signedInParent();
  const children = await profiles();
  return (
    <main className="mx-auto max-w-3xl p-4 text-center">
      <Mascot />
      <h1 className="title">Ai học hôm nay?</h1>
      {children.length === 0 ? (
        <p>{signedIn ? "Chưa có hồ sơ." : "Phụ huynh đăng nhập để tạo hồ sơ cho con."}</p>
      ) : (
        <form action={selectProfile} className="cards">
          {children.map((child) => (
            <button key={child.id} className="card" name="childId" value={child.id}>
              <span className="avatar" data-color={child.avatar}>
                {child.nickname.charAt(0)}
              </span>
              <strong>{child.nickname}</strong>
              <span>Lớp {child.grade}</span>
            </button>
          ))}
        </form>
      )}
      <p>
        <Link className="button" href={signedIn ? "/parent/unlock" : "/parent/setup"}>
          Phụ huynh
        </Link>
      </p>
    </main>
  );
}
