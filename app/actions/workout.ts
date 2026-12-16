"use server";

import { WorkoutService, CreateWorkoutInput } from "@/services/workout.service";
import { ExerciseService } from "@/services/exercise.service";
import { revalidatePath } from "next/cache";
import { getStudentId, getTeacher } from "@/lib/auth";

export async function createWorkoutAction(data: CreateWorkoutInput) {
  const teacher = await getTeacher();
  if (!teacher) throw new Error("Sessão expirada");

  if (!data.studentId) {
    throw new Error("Faltam dados de identificação");
  }

  // a ficha fica no nome de quem está logado, não de um id vindo do navegador
  await WorkoutService.createProgram({ ...data, teacherId: teacher.id });

  revalidatePath("/dashboard/alunos", "layout");
  revalidatePath("/dashboard/alunos");

  return { success: true };
}

export async function finishWorkoutAction(prevState: any, formData: FormData) {
  // o aluno vem do cookie do login, não do formulário
  const studentId = await getStudentId();
  const splitId = formData.get("splitId") as string;

  if (!studentId || !splitId) {
    return { success: false, error: "Dados inválidos." };
  }

  try {
    const program = await WorkoutService.getProgramByStudentId(studentId);
    if (!program?.splits.some((split) => split.id === splitId)) {
      return { success: false, error: "Este treino não é da sua ficha." };
    }

    await WorkoutService.finishSplit(studentId, splitId);

    revalidatePath("/alunos/treino");

    return { success: true };
  } catch (error) {
    console.error("Erro ao finalizar treino:", error);
    return {
      success: false,
      error: "Erro ao registrar a conclusão do treino.",
    };
  }
}

export async function deleteWorkoutAction(studentId: string) {
  if (!(await getTeacher())) throw new Error("Sessão expirada");

  await WorkoutService.deleteProgram(studentId);
  revalidatePath("/dashboard/alunos");
}

export async function createExerciseAction(name: string, muscleGroup: string) {
  if (!(await getTeacher())) return null;

  try {
    const newExercise = await ExerciseService.create(name, muscleGroup);
    return newExercise;
  } catch (error) {
    console.error("Erro ao criar exercício:", error);
    return null;
  }
}
