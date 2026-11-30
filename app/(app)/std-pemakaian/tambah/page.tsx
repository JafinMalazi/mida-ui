"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/breadcrumbs";
import Button from "@/components/button";
import perlengkapanData from "@/data/perlengkapan.json";
import { formatRupiah } from "@/lib/format";
import type { Perlengkapan } from "@/lib/kalkulasi";

const daftarPerlengkapan: Perlengkapan[] = perlengkapanData;

const labelStyle = "mb-1 block text-sm font-medium text-neutral-900";
const inputStyle =
  "w-full rounded-md border border-neutral-500 bg-white p-2 text-sm text-neutral-900 placeholder:text-neutral-600";

type Baris = { key: number; perlengkapanId: string; bagi: string };

export default function TambahStandarPage() {
  const router = useRouter();
  const nextKey = useRef(2);

  const [jenis, setJenis] = useState("");
  const [harga, setHarga] = useState("");
  const [rows, setRows] = useState<Baris[]>([
    { key: 1, perlengkapanId: String(daftarPerlengkapan[0].id), bagi: "" },
  ]);
  const [saved, setSaved] = useState(false);

  const updateRow = (key: number, data: Partial<Baris>) =>
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, ...data } : r)));

  const addRow = () =>
    setRows((prev) => [
      ...prev,
      {
        key: nextKey.current++,
        perlengkapanId: String(daftarPerlengkapan[0].id),
        bagi: "",
      },
    ]);

  const removeRow = (key: number) =>
    setRows((prev) => prev.filter((r) => r.key !== key));

  // Estimasi biaya bahan langsung dihitung saat mengisi
  const totalBahan = rows.reduce((jumlah, r) => {
    const p = daftarPerlengkapan.find((x) => String(x.id) === r.perlengkapanId);
    const n = Number(r.bagi);
    return p && n > 0 ? jumlah + p.hargaKemasan / n : jumlah;
  }, 0);
  const tarif = Number(harga);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaved(true); // simulasi: belum tersambung ke basis data
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <Breadcrumb
        items={[
          { label: "Standar Pemakaian", href: "/std-pemakaian" },
          { label: "Tambah Pemakaian Standar" },
        ]}
      />

      <h1 className="text-3xl font-bold text-neutral-900 sm:text-5xl">
        Tambah Pemakaian Standar
      </h1>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
        <div>
          <label htmlFor="jenis" className={labelStyle}>
            Jenis rias
          </label>
          <input
            id="jenis"
            required
            value={jenis}
            onChange={(e) => setJenis(e.target.value)}
            placeholder="Contoh: Rias Pengantin"
            className={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="harga" className={labelStyle}>
            Tarif (Rp)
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

        <fieldset>
          <legend className={labelStyle}>Perlengkapan yang dipakai</legend>

          <div className="flex flex-col gap-3">
            {rows.map((r, i) => (
              <div key={r.key} className="flex flex-wrap items-center gap-2">
                <select
                  aria-label={`Perlengkapan ${i + 1}`}
                  value={r.perlengkapanId}
                  onChange={(e) =>
                    updateRow(r.key, { perlengkapanId: e.target.value })
                  }
                  className={`${inputStyle} min-w-0 flex-1`}
                >
                  {daftarPerlengkapan.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nama}
                    </option>
                  ))}
                </select>

                <span className="text-sm text-neutral-900">1 /</span>
                <input
                  aria-label={`Pembagi kemasan ${i + 1}`}
                  type="number"
                  min={1}
                  required
                  value={r.bagi}
                  onChange={(e) => updateRow(r.key, { bagi: e.target.value })}
                  placeholder="30"
                  className={`${inputStyle} w-20`}
                />

                <Button
                  label="Hapus"
                  variant="secondary"
                  onClick={() => removeRow(r.key)}
                  disabled={rows.length === 1}
                />
              </div>
            ))}
          </div>

          <div className="mt-3">
            <Button
              label="Tambah Perlengkapan"
              variant="secondary"
              onClick={addRow}
            />
          </div>
        </fieldset>

        <dl className="space-y-1 rounded-md border border-neutral-300 p-3 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-neutral-700">Estimasi biaya bahan</dt>
            <dd className="font-medium text-neutral-900">
              {formatRupiah(totalBahan)}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-neutral-700">Margin kontribusi bahan</dt>
            <dd className="font-semibold text-neutral-900">
              {formatRupiah(tarif - totalBahan)}
            </dd>
          </div>
        </dl>

        <div className="flex justify-end gap-3">
          <Button
            label="Batal"
            variant="secondary"
            onClick={() => router.push("/std-pemakaian")}
          />
          <Button label="Simpan Pemakaian Standar" type="submit" />
        </div>

        <p role="status" className="text-sm text-neutral-700">
          {saved ? "Tersimpan (simulasi, belum tersambung ke basis data)." : ""}
        </p>
      </form>
    </main>
  );
}