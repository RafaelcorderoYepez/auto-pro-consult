import { Check } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { OTROS, type Multi } from "@/lib/consultoria";
import { cn } from "@/lib/utils";

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string | undefined;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  hint,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string | undefined;
  hint?: string | undefined;
  type?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <Input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export function OptionButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors",
        active
          ? "border-primary bg-accent text-accent-foreground"
          : "border-border bg-card hover:bg-muted/60",
      )}
    >
      <span
        className={cn(
          "grid h-5 w-5 shrink-0 place-items-center rounded-md border",
          active ? "border-primary bg-primary text-primary-foreground" : "border-border",
        )}
      >
        {active ? <Check className="h-3.5 w-3.5" /> : null}
      </span>
      <span className="min-w-0">{label}</span>
    </button>
  );
}

export function MultiSelect({
  label,
  options,
  value,
  onChange,
  single = false,
  otrosPlaceholder = "Especifique otros...",
}: {
  label: string;
  options: string[];
  value: Multi;
  onChange: (m: Multi) => void;
  single?: boolean;
  otrosPlaceholder?: string;
}) {
  const all = [...options, OTROS];
  const toggle = (opt: string) => {
    if (single) {
      onChange({ ...value, values: value.values[0] === opt ? [] : [opt] });
      return;
    }
    const has = value.values.includes(opt);
    onChange({ ...value, values: has ? value.values.filter((v) => v !== opt) : [...value.values, opt] });
  };
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="grid gap-2 sm:grid-cols-2">
        {all.map((opt) => (
          <OptionButton key={opt} label={opt} active={value.values.includes(opt)} onClick={() => toggle(opt)} />
        ))}
      </div>
      {value.values.includes(OTROS) ? (
        <Textarea
          value={value.otros}
          placeholder={otrosPlaceholder}
          onChange={(e) => onChange({ ...value, otros: e.target.value })}
        />
      ) : null}
    </div>
  );
}
