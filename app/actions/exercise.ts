"use server";

import { ExerciseService } from "@/services/exercise.service";
import { getTeacher } from "@/lib/auth";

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
