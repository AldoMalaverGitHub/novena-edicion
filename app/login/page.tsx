import Link from "next/link";
import { AuthForm } from "@/features/auth/AuthForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <h1 className="text-2xl font-bold text-gray-900">Iniciar sesión</h1>
      <AuthForm mode="login" />
      <p className="text-sm text-gray-600">
        ¿No tienes cuenta?{" "}
        <Link href="/register" className="font-medium text-gray-900 underline">
          Regístrate
        </Link>
      </p>
    </main>
  );
}
