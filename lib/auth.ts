import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { StudentService } from "@/services/student.service";

// Toda leitura ou escrita do painel passa por aqui: a sessão do Supabase sozinha não basta,
// o e-mail também precisa estar cadastrado como professor no banco.

/** O professor logado, ou null. */
export async function getTeacher() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) return null;

  const teacher = await StudentService.getByEmail(user.email);
  return teacher?.role === "TEACHER" ? teacher : null;
}

/** O aluno logado (cookie gravado no login por matrícula), ou null. */
export async function getStudentId() {
  const cookieStore = await cookies();
  return cookieStore.get("student_id")?.value ?? null;
}
