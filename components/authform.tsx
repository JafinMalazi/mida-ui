"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import Button from "./button";

type AuthFormProps = {
  mode: "login" | "daftar";
};

const labelStyle = "mb-1 block text-sm font-medium text-neutral-900";
const inputStyle =
  "w-full rounded-md border border-neutral-500 bg-white p-2 text-sm text-neutral-900 placeholder:text-neutral-600";

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isLogin = mode === "login";

  // Simulasi: belum ada autentikasi sungguhan, langsung ke dashboard
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-100 p-4">
      <div className="w-full max-w-sm rounded-lg border border-neutral-300 bg-white p-6">
        <Link
          href="/main-menu"
          className="text-xl font-bold tracking-tight text-neutral-900"
        >
          MIDA
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-neutral-900">
          {isLogin ? "Masuk" : "Daftar"}
        </h1>

        <p className="mt-1 text-sm text-neutral-700">
          {isLogin
            ? "Masuk untuk melihat keuangan usahamu."
            : "Buat akun untuk mulai mencatat keuangan usahamu."}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          {!isLogin && (
            <>
              <div>
                <label htmlFor="nama" className={labelStyle}>
                  Nama lengkap
                </label>
                <input
                  id="nama"
                  required
                  autoComplete="name"
                  placeholder="Nama kamu"
                  className={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="usaha" className={labelStyle}>
                  Nama usaha
                </label>
                <input
                  id="usaha"
                  required
                  placeholder="Contoh: Puspita Makeup"
                  className={inputStyle}
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="email" className={labelStyle}>
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="nama@email.com"
              className={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="sandi" className={labelStyle}>
              Kata sandi
            </label>
            <input
              id="sandi"
              type="password"
              required
              minLength={6}
              autoComplete={isLogin ? "current-password" : "new-password"}
              className={inputStyle}
            />
          </div>

          <div className="pt-2 [&>button]:w-full">
            <Button label={isLogin ? "Masuk" : "Daftar"} type="submit" />
          </div>
        </form>

        <p className="mt-4 text-sm text-neutral-700">
          {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
          <Link
            href={isLogin ? "/daftar" : "/login"}
            className="font-medium text-neutral-900 underline"
          >
            {isLogin ? "Daftar" : "Masuk"}
          </Link>
        </p>
      </div>
    </main>
  );
}