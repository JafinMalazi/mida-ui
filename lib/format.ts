export function formatRupiah(nilai: number) {
  return `Rp ${Math.round(nilai).toLocaleString("id-ID")}`;
}