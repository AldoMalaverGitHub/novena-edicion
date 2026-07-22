import Link from "next/link";
import { AuthForm } from "@/features/auth/AuthForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <h1 className="text-2xl font-bold text-gray-900">Crear cuenta</h1>
      <AuthForm mode="register" />
      <p className="text-sm text-gray-600">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-gray-900 underline">
          Inicia sesión
        </Link>
      </p>
    </main>
  );
}
