"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient, useSession } from "@/lib/auth-client";

export function Nav() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <nav className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
      <Link href="/" className="text-lg font-bold text-gray-900">
        Notas
      </Link>

      <div className="flex items-center gap-4 text-sm">
        {!isPending && session?.user ? (
          <>
            <Link href="/dashboard" className="text-gray-700 hover:text-gray-900">
              Mis notas
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-md bg-gray-900 px-3 py-1.5 font-medium text-white hover:bg-gray-700"
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          !isPending && (
            <>
              <Link href="/login" className="text-gray-700 hover:text-gray-900">
                Iniciar sesión
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-gray-900 px-3 py-1.5 font-medium text-white hover:bg-gray-700"
              >
                Registrarse
              </Link>
            </>
          )
        )}
      </div>
    </nav>
  );
}
