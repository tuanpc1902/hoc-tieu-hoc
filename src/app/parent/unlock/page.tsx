import Link from "next/link";
import { redirect } from "next/navigation";
import { logoutAction, resetPinAction, unlockAction } from "@/app/parent/actions";
import { ActionForm } from "@/components/parent/ActionForm";
import { Field, PinField } from "@/components/parent/Field";
import { signedInParent } from "@/lib/session";

export const metadata = { title: "Nhập PIN" };

export default async function UnlockPage() {
  if (!(await signedInParent())) redirect("/parent/setup");
  return (
    <main className="mx-auto max-w-md p-4">
      <p>
        <Link className="button" href="/profiles">
          Quay lại
        </Link>
      </p>
      <h1 className="title">Nhập PIN</h1>
      <ActionForm action={unlockAction} submit="Mở khóa">
        <PinField label="PIN phụ huynh" name="pin" />
      </ActionForm>
      <details className="details">
        <summary>Quên PIN?</summary>
        <ActionForm action={resetPinAction} submit="Đặt PIN mới">
          <Field label="Mật khẩu tài khoản" name="password" type="password" />
          <PinField label="PIN mới" name="pin" />
        </ActionForm>
      </details>
      <form action={logoutAction}>
        <button type="submit" className="button">
          Đăng xuất
        </button>
      </form>
    </main>
  );
}
