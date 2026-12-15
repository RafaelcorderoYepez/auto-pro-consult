import { ChoiceCard, OptionGrid, OptionPicker } from "@/components/survey-kit";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { OTROS, type Multi } from "@/lib/consultoria";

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
      {single ? (
        <OptionGrid cols={3}>
          {all.map((opt) => (
            <ChoiceCard key={opt} label={opt} active={value.values.includes(opt)} onClick={() => toggle(opt)} />
          ))}
        </OptionGrid>
      ) : (
        <OptionPicker
          options={all}
          value={value.values}
          onChange={(vals: string[]) => onChange({ ...value, values: vals })}
          multiple
          other={false}
        />
      )}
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
