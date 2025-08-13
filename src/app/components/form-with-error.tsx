"use client";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface FormState {
  error?: string | null;
  success?: boolean;
}

interface FormWithErrorProps {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  children: React.ReactNode;
  className?: string;
  redirectTo?: string;
}

export function FormWithError({
  action,
  children,
  className,
  redirectTo = "/dashboard",
}: FormWithErrorProps) {
  const [state, formAction] = useActionState(action, { error: null });
  const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      router.push(redirectTo);
    }
  }, [state?.success, router, redirectTo]);

  return (
    <form action={formAction} className={className}>
      {state?.error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {state.error}
        </div>
      )}
      {children}
    </form>
  );
}
