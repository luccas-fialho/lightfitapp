import { redirect } from "next/navigation";
import { getTeacher } from "@/lib/auth";

// Nenhuma página do painel abre sem um professor logado.
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const teacher = await getTeacher();

  if (!teacher) redirect("/login");

  return children;
}
