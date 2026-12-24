import { notFound } from "next/navigation";
import { Sandbox } from "./Sandbox";

export const metadata = { title: "Thử các dạng bài" };

export default function SandboxPage() {
  // A development tool: its sample answers must not ship to children.
  if (process.env.NODE_ENV === "production") notFound();
  return <Sandbox />;
}
