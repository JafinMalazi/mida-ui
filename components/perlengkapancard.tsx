import { formatRupiah } from "@/lib/format";
import { tingkatSisa } from "@/lib/kalkulasi";

type PerlengkapanCardProps = {
  nama: string;
  kelompok: string;
  hargaKemasan: number;
  terpakai: number;
  standarN: number;
};

export default function PerlengkapanCard({
  nama,
  kelompok,
  hargaKemasan,
  terpakai,
  standarN,
}: PerlengkapanCardProps) {
  const persen = Math.min(100, Math.round((terpakai / standarN) * 100));
  const sisa = tingkatSisa(terpakai, standarN);
  const hampirHabis = sisa === "Hampir habis";
  const label = sisa === "Penuh" || hampirHabis ? sisa : `Sisa ${sisa}`;

  return (
    <article className="rounded-lg border border-neutral-300 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-neutral-900">{nama}</h2>
        <span className="rounded bg-neutral-200 px-2 py-1 text-xs text-neutral-900">
          {kelompok}
        </span>
      </div>

      <p className="mt-1 text-sm text-neutral-700">
        {formatRupiah(hargaKemasan)} per kemasan
      </p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p>
          <span className="text-2xl font-bold text-neutral-900">
            {terpakai}/{standarN}
          </span>{" "}
          <span className="text-sm text-neutral-700">terpakai</span>
        </p>

        {/* Teks dan warna dipakai bersamaan agar tidak mengandalkan warna saja */}
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
            hampirHabis
              ? "bg-red-100 text-red-900"
              : "bg-neutral-200 text-neutral-900"
          }`}
        >
          {label}
        </span>
      </div>

      <div
        role="progressbar"
        aria-label={`Pemakaian ${nama}`}
        aria-valuemin={0}
        aria-valuemax={standarN}
        aria-valuenow={Math.min(terpakai, standarN)}
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-neutral-200"
      >
        <div
          className={`h-full ${hampirHabis ? "bg-red-700" : "bg-neutral-900"}`}
          style={{ width: `${persen}%` }}
        />
      </div>
    </article>
  );
}