"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/button";
import SearchBar from "@/components/searchbar";
import Alert from "@/components/alert";
import StandarCard from "@/components/standarcard";
import perlengkapanData from "@/data/perlengkapan.json";
import standarData from "@/data/standarpemakaian.json";
import {
  hitungBaris,
  totalBiaya,
  type Perlengkapan,
  type StandarPemakaian,
} from "@/lib/kalkulasi";

const daftarPerlengkapan: Perlengkapan[] = perlengkapanData;
const daftarStandar: StandarPemakaian[] = standarData;

export default function StandarPemakaianPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  // Cocokkan kueri dengan nama layanan atau nama perlengkapan
  const hasil = daftarStandar.filter((item) => {
    if (!query) return true;
    const baris = hitungBaris(item, daftarPerlengkapan);
    return (
      item.jenis.toLowerCase().includes(query) ||
      baris.some((b) => b.nama.toLowerCase().includes(query))
    );
  });

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-3xl font-bold text-neutral-900 sm:text-5xl">
        Standar Pemakaian
      </h1>

      <p className="mt-1 text-lg text-neutral-700">
        Perkiraan perlengkapan yang terpakai untuk setiap jenis layanan rias.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-xs">
          <SearchBar
            id="cari-standar"
            label="Cari pemakaian standar"
            placeholder="Cari jenis rias atau perlengkapan..."
            onSearchChange={setQuery}
          />
        </div>

        <Button
          label="Tambah Pemakaian Standar"
          onClick={() => router.push("/std-pemakaian/tambah")}
        />
      </div>

      <div className="mt-4">
        <Alert>
          <strong>Perhatian:</strong> angka ini baru estimasi biaya bahan dan
          belum memperhitungkan biaya transportasi, honor perias mitra, dan
          biaya opsional lainnya.
        </Alert>
      </div>

      <section
        aria-label="Daftar pemakaian standar"
        className="mt-6 grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {hasil.map((item) => {
          const baris = hitungBaris(item, daftarPerlengkapan);
          return (
            <StandarCard
              key={item.id}
              jenis={item.jenis}
              harga={item.harga}
              baris={baris}
              total={totalBiaya(baris)}
            />
          );
        })}
      </section>

      {hasil.length === 0 && (
        <p role="status" className="mt-6 text-sm text-neutral-700">
          Tidak ada pemakaian standar yang cocok.
        </p>
      )}
    </main>
  );
}
