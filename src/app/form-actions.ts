"use server";
import { signup, signin } from "./auth-actions";

interface FormState {
  error?: string | null;
  success?: boolean;
}

export async function signupAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    await signup(formData);
    return { success: true };
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "Une erreur s'est produite",
    };
  }
}

export async function signinAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    await signin(formData);
    return { success: true };
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "Une erreur s'est produite",
    };
  }
}
