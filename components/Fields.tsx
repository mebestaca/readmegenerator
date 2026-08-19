import { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="text-xs font-medium text-ink">{label}</span>
        {hint && <span className="text-[11px] text-subtle">{hint}</span>}
      </span>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p className="mt-1 flex items-center gap-1 text-[11px] text-del">
          <span className="font-mono">−</span>
          {error}
        </p>
      )}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={
        "w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-ink placeholder:text-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-accent-soft " +
        (props.className ?? "")
      }
    />
  );
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={
        "w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-ink placeholder:text-subtle outline-none transition focus:border-accent focus:ring-2 focus:ring-accent-soft " +
        (props.className ?? "")
      }
    />
  );
}
