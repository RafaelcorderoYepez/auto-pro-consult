import { Wrench } from "lucide-react";
import type { ReactNode } from "react";

export function AppHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle: string;
  right?: ReactNode;
}) {
  return (
    <header className="bg-slate-header no-print">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Wrench className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate font-display text-lg font-semibold text-ink-foreground sm:text-xl">
              {title}
            </h1>
            <p className="truncate text-xs text-ink-foreground/70">{subtitle}</p>
          </div>
        </div>
        <div className="shrink-0">{right}</div>
      </div>
    </header>
  );
}
