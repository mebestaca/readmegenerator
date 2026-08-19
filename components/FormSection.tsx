import { ReactNode } from "react";

export function FormSection({
  hunk,
  title,
  description,
  children,
}: {
  hunk: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-md border border-border bg-canvas-inset shadow-card overflow-hidden">
      <div className="bg-[#F6F8FA] border-b border-border px-4 py-2 font-mono text-xs text-accent">
        {hunk}
      </div>
      <div className="p-4 sm:p-5">
        <h2 className="font-mono text-sm font-semibold text-ink">{title}</h2>
        {description && <p className="mt-1 text-xs text-muted">{description}</p>}
        <div className="mt-4 space-y-4">{children}</div>
      </div>
    </section>
  );
}
