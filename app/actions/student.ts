"use server";

import { StudentService } from "@/services/student.service";
import { revalidatePath } from "next/cache";
import { getTeacher } from "@/lib/auth";

const SESSION_EXPIRED = "Sua sessão expirou. Entre de novo no painel.";

export async function createStudentAction(formData: FormData) {
  if (!(await getTeacher())) return;

  const name = formData.get("name") as string;

  if (!name) return;

  await StudentService.createStudent(name);

  revalidatePath("/dashboard/alunos");
}

export async function deleteStudentAction(id: string) {
  if (!(await getTeacher())) return { success: false, error: SESSION_EXPIRED };

  try {
    await StudentService.delete(id);

    revalidatePath("/dashboard/alunos", "layout");

    return { success: true };
  } catch (error) {
    console.error("Erro ao eliminar o aluno:", error);
    return {
      success: false,
      error: "Não foi possível eliminar o aluno da base de dados.",
    };
  }
}

export async function updateStudentAction(
  id: string,
  name: string,
  registration: string,
) {
  if (!(await getTeacher())) return { success: false, error: SESSION_EXPIRED };

  try {
    const existingStudent =
      await StudentService.getByRegistration(registration);

    if (existingStudent && existingStudent.id !== id) {
      return {
        success: false,
        error: "Esta matrícula já está em uso por outro aluno.",
      };
    }

    await StudentService.update(id, name, registration);

    revalidatePath("/dashboard/alunos", "layout");
    revalidatePath(`/dashboard/alunos/${id}`);

    return { success: true };
  } catch (error) {
    console.error("Erro ao atualizar aluno:", error);
    return {
      success: false,
      error: "Ocorreu um erro interno ao salvar o aluno.",
    };
  }
}
