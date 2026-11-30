import type { ReactNode } from "react";

export default function Alert({ children }: { children: ReactNode }) {
  return (
    <div
      role="note"
      className="rounded-md border border-neutral-400 bg-neutral-100 p-3 text-sm text-neutral-900"
    >
      {children}
    </div>
  );
}