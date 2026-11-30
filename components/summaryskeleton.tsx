export default function SummarySkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse rounded-lg border border-neutral-300 bg-white p-4"
    >
      <div className="h-5 w-1/2 rounded bg-neutral-300" />

      <div className="mt-1 h-7 w-3/4 rounded bg-neutral-300" />
    </div>
  );
}