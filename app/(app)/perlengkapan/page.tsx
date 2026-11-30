"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/button";
import SearchBar from "@/components/searchbar";
import PerlengkapanCard from "@/components/perlengkapancard";
import perlengkapanData from "@/data/perlengkapan.json";
import type { Perlengkapan } from "@/lib/kalkulasi";

const daftarPerlengkapan: Perlengkapan[] = perlengkapanData;

export default function PerlengkapanPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  // Cocokkan kueri dengan nama atau kelompok perlengkapan
  const hasil = daftarPerlengkapan.filter(
    (item) =>
      !query ||
      item.nama.toLowerCase().includes(query) ||
      item.kelompok.toLowerCase().includes(query)
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-3xl font-bold text-neutral-900 sm:text-5xl">
        Perlengkapan
      </h1>

      <p className="mt-1 text-lg text-neutral-700">
        Pantau pemakaian perlengkapan rias dalam satuan pemakaian standar.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-xs">
          <SearchBar
            id="cari-perlengkapan"
            label="Cari perlengkapan"
            placeholder="Cari nama atau kelompok..."
            onSearchChange={setQuery}
          />
        </div>

        <Button
          label="Tambah Perlengkapan"
          onClick={() => router.push("/perlengkapan/tambah")}
        />
      </div>

      <section
        aria-label="Daftar perlengkapan"
        className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {hasil.map((item) => (
          <PerlengkapanCard
            key={item.id}
            nama={item.nama}
            kelompok={item.kelompok}
            hargaKemasan={item.hargaKemasan}
            terpakai={item.terpakai}
            standarN={item.standarN}
          />
        ))}
      </section>

      {hasil.length === 0 && (
        <p role="status" className="mt-6 text-sm text-neutral-700">
          Tidak ada perlengkapan yang cocok.
        </p>
      )}
    </main>
  );
}
