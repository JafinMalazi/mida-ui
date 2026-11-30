"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/breadcrumbs";
import Button from "@/components/button";

const kelompokList = ["Wajah", "Mata", "Bibir", "Alis", "Rambut", "Lainnya"];

const labelStyle = "mb-1 block text-sm font-medium text-neutral-900";
const inputStyle =
  "w-full rounded-md border border-neutral-500 bg-white p-2 text-sm text-neutral-900 placeholder:text-neutral-600";

export default function TambahPerlengkapanPage() {
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [kelompok, setKelompok] = useState(kelompokList[0]);
  const [harga, setHarga] = useState("");
  const [standarN, setStandarN] = useState("");
  const [terpakai, setTerpakai] = useState("0");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaved(true); // simulasi: belum tersambung ke basis data
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <Breadcrumb
        items={[
          { label: "Perlengkapan", href: "/perlengkapan" },
          { label: "Tambah Perlengkapan" },
        ]}
      />

      <h1 className="text-3xl font-bold text-neutral-900 sm:text-5xl">
        Tambah Perlengkapan
      </h1>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
        <div>
          <label htmlFor="nama" className={labelStyle}>
            Nama perlengkapan
          </label>
          <input
            id="nama"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Blush on"
            className={inputStyle}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="kelompok" className={labelStyle}>
              Kelompok
            </label>
            <select
              id="kelompok"
              value={kelompok}
              onChange={(e) => setKelompok(e.target.value)}
              className={inputStyle}
            >
              {kelompokList.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="harga" className={labelStyle}>
              Harga per kemasan (Rp)
            </label>
            <input
              id="harga"
              required
              inputMode="numeric"
              value={harga ? Number(harga).toLocaleString("id-ID") : ""}
              onChange={(e) => setHarga(e.target.value.replace(/\D/g, ""))}
              placeholder="0"
              className={inputStyle}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="standarN" className={labelStyle}>
              Pemakaian standar per kemasan (n)
            </label>
            <input
              id="standarN"
              type="number"
              min={1}
              required
              value={standarN}
              onChange={(e) => setStandarN(e.target.value)}
              placeholder="30"
              className={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="terpakai" className={labelStyle}>
              Sudah terpakai (x)
            </label>
            <input
              id="terpakai"
              type="number"
              min={0}
              max={standarN || undefined}
              required
              value={terpakai}
              onChange={(e) => setTerpakai(e.target.value)}
              className={inputStyle}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button
            label="Batal"
            variant="secondary"
            onClick={() => router.push("/perlengkapan")}
          />
          <Button label="Simpan Perlengkapan" type="submit" />
        </div>

        <p role="status" className="text-sm text-neutral-700">
          {saved ? "Tersimpan (simulasi, belum tersambung ke basis data)." : ""}
        </p>
      </form>
    </main>
  );
}