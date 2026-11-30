"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/button";

export default function MainMenuPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-neutral-100 p-4 text-center">
      <h1 className="text-5xl font-bold tracking-tight text-neutral-900">
        MIDA
      </h1>

      <p className="max-w-md text-lg text-neutral-700">
        Catat keuangan usaha rias dengan cepat dan mudah.
      </p>

      <div className="flex gap-3">
        <Button
          label="Coba"
          variant="secondary"
          onClick={() => router.push("/dashboard")}
        />
        <Button label="Masuk" onClick={() => router.push("/login")} />
      </div>

      <p className="text-sm text-neutral-700">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-medium text-neutral-900 underline">
          Daftar
        </Link>
      </p>
    </main>
  );
}