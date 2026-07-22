import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-4xl font-bold text-gray-900">
        Crea y comparte tus notas
      </h1>
      <p className="max-w-md text-gray-600">
        Escribe con un editor de texto enriquecido, guarda tus ideas y
        compártelas públicamente con un enlace cuando quieras.
      </p>
      <div className="flex gap-4">
        <Link
          href="/register"
          className="rounded-md bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-700"
        >
          Comenzar gratis
        </Link>
        <Link
          href="/login"
          className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-100"
        >
          Iniciar sesión
        </Link>
      </div>
    </main>
  );
}
