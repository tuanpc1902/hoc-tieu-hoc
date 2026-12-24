import { notFound } from "next/navigation";
import { grantTime, removeChild, saveChild } from "@/app/parent/actions";
import { ActionForm } from "@/components/parent/ActionForm";
import { Field } from "@/components/parent/Field";
import { db } from "@/lib/db";
import { requireParent } from "@/lib/parent/access";
import { AVATARS, ownedChild } from "@/lib/parent/children";

export const metadata = { title: "Hồ sơ và giờ học" };

export default async function ChildPage({ params }: { params: Promise<{ id: string }> }) {
  const parentId = await requireParent();
  const { id } = await params;
  const child = id === "new" ? undefined : await ownedChild(db, parentId, id);
  if (child === null) notFound();

  return (
    <>
      <h1 className="title">{child ? `Hồ sơ của ${child.nickname}` : "Thêm hồ sơ"}</h1>
      <ActionForm action={saveChild} submit="Lưu hồ sơ">
        <input type="hidden" name="childId" value={child?.id ?? "new"} />
        <Field label="Biệt danh" name="nickname" maxLength={20} defaultValue={child?.nickname} />
        <label className="field">
          Lớp
          <select name="grade" defaultValue={child?.grade ?? 1}>
            <option value="1">Lớp 1</option>
            <option value="3">Lớp 3</option>
          </select>
        </label>
        <label className="field">
          Màu hình đại diện
          <select name="avatar" defaultValue={child?.avatar ?? "math"}>
            {AVATARS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        </label>
        <Field
          label="Số phút học mỗi ngày"
          name="dailyMinutes"
          type="number"
          min={5}
          max={120}
          defaultValue={child?.dailyMinutes ?? 20}
        />
      </ActionForm>

      {child && (
        <>
          <form action={grantTime} className="form">
            <input type="hidden" name="childId" value={child.id} />
            <button type="submit" className="button">
              Cho thêm 10 phút hôm nay
            </button>
          </form>
          <details className="details">
            <summary>Xóa hồ sơ</summary>
            <ActionForm action={removeChild} submit="Xóa hồ sơ này">
              <input type="hidden" name="childId" value={child.id} />
              <label className="check">
                <input type="checkbox" name="confirm" value="yes" /> Tôi hiểu toàn bộ tiến độ và sao
                của {child.nickname} sẽ mất.
              </label>
            </ActionForm>
          </details>
        </>
      )}
    </>
  );
}
