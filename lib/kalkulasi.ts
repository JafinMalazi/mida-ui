export type Perlengkapan = {
  id: number;
  nama: string;
  kelompok: string;
  hargaKemasan: number;
  standarN: number; // jumlah pemakaian standar per kemasan
  terpakai: number; // pemakaian standar yang sudah terpakai (x)
};

export type BahanPemakaian = {
  perlengkapanId: number;
  bagi: number; // 1/bagi kemasan terpakai per layanan
};

export type StandarPemakaian = {
  id: number;
  jenis: string;
  harga: number;
  bahan: BahanPemakaian[];
};

export type BarisBahan = {
  nama: string;
  bagi: number;
  biaya: number;
};

// Mengubah daftar bahan standar menjadi baris tampilan beserta biayanya
export function hitungBaris(
  item: StandarPemakaian,
  daftar: Perlengkapan[]
): BarisBahan[] {
  return item.bahan.flatMap((b) => {
    const p = daftar.find((x) => x.id === b.perlengkapanId);
    if (!p) return [];
    return [{ nama: p.nama, bagi: b.bagi, biaya: p.hargaKemasan / b.bagi }];
  });
}

export function totalBiaya(baris: BarisBahan[]) {
  return baris.reduce((jumlah, b) => jumlah + b.biaya, 0);
}

// Taksiran sisa kemasan dari perbandingan x/n
export function tingkatSisa(terpakai: number, standarN: number) {
  const sisa = standarN > 0 ? 1 - terpakai / standarN : 0;
  if (sisa > 0.875) return "Penuh";
  if (sisa > 0.625) return "3/4";
  if (sisa > 0.375) return "1/2";
  if (sisa > 0.125) return "1/4";
  return "Hampir habis";
}