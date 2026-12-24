import Link from "next/link";
import { redirect } from "next/navigation";
import { loginAction, registerAction } from "@/app/parent/actions";
import { ActionForm } from "@/components/parent/ActionForm";
import { Field, PinField } from "@/components/parent/Field";
import { signedInParent } from "@/lib/session";

export const metadata = { title: "Phụ huynh bắt đầu" };

export default async function SetupPage() {
  if (await signedInParent()) redirect("/parent/unlock");
  return (
    <main className="mx-auto max-w-md p-4">
      <p>
        <Link className="button" href="/profiles">
          Quay lại
        </Link>
      </p>
      <h1 className="title">Phụ huynh đăng nhập</h1>
      <ActionForm action={loginAction} submit="Đăng nhập">
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field label="Mật khẩu" name="password" type="password" autoComplete="current-password" />
      </ActionForm>

      <h2 className="title">Tạo tài khoản mới</h2>
      <ActionForm action={registerAction} submit="Tạo tài khoản">
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field
          label="Mật khẩu (ít nhất 8 ký tự)"
          name="password"
          type="password"
          minLength={8}
          autoComplete="new-password"
        />
        <PinField label="PIN 4 chữ số để vào khu vực phụ huynh" name="pin" />
        <PinField label="Nhập lại PIN" name="pinAgain" />
      </ActionForm>
    </main>
  );
}
