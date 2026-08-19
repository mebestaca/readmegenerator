export function DiffToggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={
        "flex w-full items-start gap-3 rounded-md border px-3 py-2.5 text-left font-mono text-sm transition " +
        (checked
          ? "border-add/30 bg-add-bg/60 hover:bg-add-bg"
          : "border-del/20 bg-del-bg/40 hover:bg-del-bg/70")
      }
    >
      <span className={"mt-0.5 select-none font-bold " + (checked ? "text-add" : "text-del")}>
        {checked ? "+" : "−"}
      </span>
      <span className="flex-1">
        <span className={checked ? "text-ink" : "text-muted line-through decoration-del/40"}>
          {label}
        </span>
        {description && <span className="block text-xs font-sans text-muted">{description}</span>}
      </span>
      <span
        className={
          "mt-0.5 h-4 w-8 shrink-0 rounded-full transition " + (checked ? "bg-add" : "bg-border")
        }
        aria-hidden
      >
        <span
          className={
            "block h-4 w-4 rounded-full bg-white shadow transition-transform " +
            (checked ? "translate-x-4" : "translate-x-0")
          }
        />
      </span>
    </button>
  );
}
