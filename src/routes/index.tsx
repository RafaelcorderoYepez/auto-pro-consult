import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Cog, Globe } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Field, MultiSelect, TextField } from "@/components/form-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { addLead, emptySurvey, OPCIONES, type Survey } from "@/lib/consultoria";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Consultoría Tecnológica para Talleres Mecánicos | Santiago" },
      {
        name: "description",
        content:
          "Diagnóstico y propuesta tecnológica a medida para talleres mecánicos en Santiago de Chile: sitio web, agendamiento, órdenes de trabajo y automatización operativa.",
      },
      { property: "og:title", content: "Consultoría Tecnológica para Talleres Mecánicos | Santiago" },
      {
        property: "og:description",
        content:
          "Diagnóstico y propuesta tecnológica a medida para talleres mecánicos en Santiago de Chile: sitio web, agendamiento, órdenes de trabajo y automatización operativa.",
      },
    ],
  }),
  component: SurveyPage,
});

const PASOS = [
  "Contacto",
  "Negocio",
  "Presencia digital",
  "Especialidades",
  "Funcionalidades",
  "Automatización",
];

function Stepper({ step }: { step: number }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 overflow-x-auto text-sm">
        {PASOS.map((p, i) => {
          const n = i + 1;
          const active = n === step;
          return (
            <div key={p} className="flex shrink-0 items-center gap-2">
              <span
                className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-semibold",
                  active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                )}
              >
                {n}
              </span>
              <span
                className={cn(
                  "hidden whitespace-nowrap lg:inline",
                  active ? "font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {p}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted/60">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${(step / PASOS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

function Toggle({
  icon,
  title,
  subtitle,
  checked,
  onChange,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-muted/40 p-4">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-medium">{title}</p>
        <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} className="mt-1 shrink-0" />
    </div>
  );
}

function SurveyPage() {
  const [step, setStep] = useState(1);
  const [s, setS] = useState<Survey>(emptySurvey);
  const [done, setDone] = useState(false);

  const set = <K extends keyof Survey>(k: K, v: Survey[K]) => setS((p) => ({ ...p, [k]: v }));

  const next = () => {
    let n = step + 1;
    if (!s.quiereWeb) while (n >= 3 && n <= 5) n++;
    setStep(Math.min(n, 6));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => {
    let n = step - 1;
    if (!s.quiereWeb) while (n >= 3 && n <= 5) n--;
    setStep(Math.max(n, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = () => {
    addLead(s);
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setS(emptySurvey());
    setStep(1);
    setDone(false);
  };

  return (
    <div className="surface-grid min-h-screen bg-background">
      <AppHeader
        title="Consultoría Tecnológica"
        subtitle="Para Talleres Mecánicos"
        right={
          <Button asChild variant="secondary" size="sm">
            <Link to="/admin">Admin</Link>
          </Button>
        }
      />

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        {done ? (
          <div className="surface-elegant p-8 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-primary">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold">Diagnóstico recibido</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              Un consultor revisará su solicitud y le enviará el diagnóstico junto a la propuesta comercial
              dentro de 48 horas hábiles al correo indicado.
            </p>
            <Button className="mt-6" onClick={reset}>
              Volver
            </Button>
          </div>
        ) : (
          <>
            <Stepper step={step} />

            <div className="surface-elegant mt-6 p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-wider text-primary">
                Paso {step} de 6 · {PASOS[step - 1]}
              </p>

              {step === 1 && (
                <StepBody title="Información de contacto">
                  <TextField
                    label="Nombre del contacto"
                    value={s.contactoNombre}
                    onChange={(v) => set("contactoNombre", v)}
                    placeholder="Ej: Juan Pérez"
                  />
                  <TextField
                    label="Email de contacto"
                    type="email"
                    value={s.contactoEmail}
                    onChange={(v) => set("contactoEmail", v)}
                    placeholder="contacto@taller.cl"
                  />
                  <TextField
                    label="Teléfono de contacto"
                    value={s.contactoTelefono}
                    onChange={(v) => set("contactoTelefono", v)}
                    placeholder="+56 9 1234 5678"
                  />
                </StepBody>
              )}

              {step === 2 && (
                <StepBody title="Información del negocio">
                  <TextField
                    label="Nombre del taller / centro automotriz"
                    value={s.taller}
                    onChange={(v) => set("taller", v)}
                  />
                  <TextField
                    label="Razón social"
                    value={s.razonSocial}
                    onChange={(v) => set("razonSocial", v)}
                  />
                  <TextField
                    label="Dirección"
                    value={s.direccion}
                    onChange={(v) => set("direccion", v)}
                    placeholder="Av. Vicuña Mackenna 1234, Santiago"
                  />
                  <TextField label="Teléfono" value={s.telefono} onChange={(v) => set("telefono", v)} />
                  <TextField
                    label="Horario de atención"
                    value={s.horario}
                    onChange={(v) => set("horario", v)}
                    placeholder="Lun a Vie 08:30–18:30, Sáb 09:00–14:00"
                  />
                  <MultiSelect
                    label="Público objetivo"
                    options={OPCIONES.publico}
                    value={s.publico}
                    onChange={(v) => set("publico", v)}
                  />
                  <Toggle
                    icon={<Globe className="h-5 w-5" />}
                    title="Solicitar sitio web y portal de clientes"
                    subtitle="Sitio corporativo completo con agendamiento, Google Maps, WhatsApp, cotizador online y widget de accesibilidad WCAG 2.1 AA"
                    checked={s.quiereWeb}
                    onChange={(v) => set("quiereWeb", v)}
                  />
                </StepBody>
              )}

              {step === 3 && (
                <StepBody title="Presencia digital">
                  <Field label="¿Tiene dominio propio?">
                    <div className="flex gap-2">
                      {(["si", "no"] as const).map((o) => (
                        <Button
                          key={o}
                          type="button"
                          variant={s.tieneDominio === o ? "default" : "outline"}
                          onClick={() => set("tieneDominio", o)}
                        >
                          {o === "si" ? "Sí" : "No"}
                        </Button>
                      ))}
                    </div>
                  </Field>
                  {s.tieneDominio === "si" && (
                    <Field label="Dominio">
                      <Input
                        value={s.dominio}
                        placeholder="www.mitaller.cl"
                        onChange={(e) => set("dominio", e.target.value)}
                      />
                    </Field>
                  )}
                  <TextField
                    label="Correo de la empresa"
                    value={s.emailEmpresa}
                    onChange={(v) => set("emailEmpresa", v)}
                    placeholder="contacto@mitaller.cl"
                  />
                  <MultiSelect
                    label="Tono de la marca"
                    options={OPCIONES.tono}
                    value={{ values: s.tono ? [s.tono] : [], otros: "" }}
                    onChange={(m) => set("tono", m.values[0] ?? "")}
                    single
                  />
                  <TextField
                    label="Preferencia de colores / Paleta"
                    value={s.paleta}
                    onChange={(v) => set("paleta", v)}
                    placeholder="Ej: Azul acero y Gris grafito"
                    hint="Indique colores o referencias visuales de su marca."
                  />
                </StepBody>
              )}

              {step === 4 && (
                <StepBody title="Especialidades y servicios mecánicos">
                  <MultiSelect
                    label="Seleccione los servicios que ofrece su taller"
                    options={OPCIONES.especialidades}
                    value={s.especialidades}
                    onChange={(v) => set("especialidades", v)}
                    otrosPlaceholder="Especifique otros servicios o especialidades..."
                  />
                </StepBody>
              )}

              {step === 5 && (
                <StepBody title="Funcionalidades avanzadas para el taller">
                  <MultiSelect
                    label="Add-ons del sitio"
                    options={OPCIONES.addons}
                    value={s.addons}
                    onChange={(v) => set("addons", v)}
                  />
                  <MultiSelect
                    label="Pasarela de pagos"
                    options={OPCIONES.pagos}
                    value={s.pagos}
                    onChange={(v) => set("pagos", v)}
                  />
                  <MultiSelect
                    label="Módulos de IA y automatización"
                    options={OPCIONES.ia}
                    value={s.ia}
                    onChange={(v) => set("ia", v)}
                  />
                </StepBody>
              )}

              {step === 6 && (
                <StepBody title="Automatización operativa y gestión de taller">
                  <Toggle
                    icon={<Cog className="h-5 w-5" />}
                    title="Solicitar Automatización Operativa y Control de Taller"
                    subtitle="Diagnóstico de cuellos de botella en bodega, tiempos de entrega y roadmap modular"
                    checked={s.quiereAutomatizacion}
                    onChange={(v) => set("quiereAutomatizacion", v)}
                  />
                  {s.quiereAutomatizacion && (
                    <MultiSelect
                      label="Procesos operativos a automatizar"
                      options={OPCIONES.procesos}
                      value={s.procesos}
                      onChange={(v) => set("procesos", v)}
                    />
                  )}
                </StepBody>
              )}

              <div className="mt-8 flex items-center justify-between gap-3">
                {step > 1 ? (
                  <Button variant="outline" onClick={back}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Atrás
                  </Button>
                ) : (
                  <span />
                )}
                {step < 6 ? (
                  <Button onClick={next}>Continuar</Button>
                ) : (
                  <Button onClick={submit}>Solicitar diagnóstico y propuesta</Button>
                )}
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Sus datos se procesan bajo Ley 19.628. No compartimos información con terceros.
            </p>
          </>
        )}
      </main>
    </div>
  );
}

function StepBody({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-2">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <div className="mt-6 space-y-5">{children}</div>
    </div>
  );
}
