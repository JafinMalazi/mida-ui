import { formatRupiah } from "@/lib/format";
import type { BarisBahan } from "@/lib/kalkulasi";

type StandarCardProps = {
  jenis: string;
  harga: number;
  baris: BarisBahan[];
  total: number;
};

export default function StandarCard({
  jenis,
  harga,
  baris,
  total,
}: StandarCardProps) {
  return (
    <article className="rounded-lg border border-neutral-300 bg-white p-4">
      <h2 className="text-lg font-semibold text-neutral-900">{jenis}</h2>
      <p className="text-sm text-neutral-700">Tarif {formatRupiah(harga)}</p>

      <ul className="mt-4 divide-y divide-neutral-200 text-sm">
        {baris.map((b) => (
          <li
            key={b.nama}
            className="flex items-center justify-between gap-3 py-2"
          >
            <span className="text-neutral-900">{b.nama}</span>
            <span className="whitespace-nowrap text-neutral-700">
              1/{Math.round(b.bagi)} · {formatRupiah(b.biaya)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-4 space-y-1 border-t border-neutral-300 pt-3 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-neutral-700">Estimasi biaya bahan</dt>
          <dd className="font-medium text-neutral-900">{formatRupiah(total)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-neutral-700">Margin kontribusi bahan</dt>
          <dd className="font-semibold text-neutral-900">
            {formatRupiah(harga - total)}
          </dd>
        </div>
      </dl>
    </article>
  );
}