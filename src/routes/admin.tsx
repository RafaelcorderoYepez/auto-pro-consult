import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Copy, Download, Mail, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AppHeader } from "@/components/AppHeader";
import { headerButtonClass } from "@/components/survey-kit";
import { Field, TextField } from "@/components/form-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CLP, loadLeads, saveLeads, type Lead, type PriceItem } from "@/lib/consultoria";
import { automationBlueprint, downloadPdf, propuestaComercial, websitePRD } from "@/lib/docs";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Panel Consultor | Diagnósticos de Talleres" },
      {
        name: "description",
        content:
          "Panel privado del consultor para revisar diagnósticos, ajustar el motor de precios y enviar propuestas comerciales a talleres mecánicos.",
      },
      { property: "og:title", content: "Panel Consultor" },
      { property: "og:description", content: "Revisión de diagnósticos de talleres mecánicos." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

const DEMO_EMAIL = "consultor@demo.cl";
const DEMO_PASS = "consultor123";

function AdminPage() {
  const [auth, setAuth] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (auth) setLeads(loadLeads());
  }, [auth]);

  const lead = leads.find((l) => l.id === selected) ?? null;

  const persist = (next: Lead[]) => {
    setLeads(next);
    saveLeads(next);
  };

  if (!auth) return <Login onOk={() => setAuth(true)} />;

  return (
    <div className="surface-grid min-h-screen bg-background">
      <AppHeader
        title="Panel Consultor"
        subtitle="Revisión de diagnósticos de talleres"
        right={
          <Button asChild variant="outline" size="sm" className={headerButtonClass}>
            <Link to="/">Salir</Link>
          </Button>
        }
      />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {lead ? (
          <Detail
            lead={lead}
            onBack={() => setSelected(null)}
            onSave={(l) => {
              persist(leads.map((x) => (x.id === l.id ? l : x)));
              toast.success("Cambios guardados");
            }}
          />
        ) : (
          <Dashboard
            leads={leads}
            onOpen={setSelected}
            onDelete={(id) => persist(leads.filter((l) => l.id !== id))}
          />
        )}
      </main>
    </div>
  );
}

function Login({ onOk }: { onOk: () => void }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  return (
    <div className="surface-grid flex min-h-screen items-center justify-center bg-background px-4">
      <div className="surface-elegant w-full max-w-sm p-8">
        <h1 className="font-display text-2xl font-semibold">Acceso Consultor</h1>
        <p className="mt-1 text-sm text-muted-foreground">Ingrese sus credenciales para continuar.</p>
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim().toLowerCase() === DEMO_EMAIL && pass === DEMO_PASS) onOk();
            else setErr("Credenciales inválidas.");
          }}
        >
          <TextField label="Email" type="email" value={email} onChange={setEmail} />
          <TextField label="Contraseña" type="password" value={pass} onChange={setPass} />
          {err ? <p className="text-xs text-destructive">{err}</p> : null}
          <Button type="submit" className="w-full">
            Ingresar
          </Button>
        </form>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Demo: {DEMO_EMAIL} / {DEMO_PASS}
        </p>
        <div className="mt-4 text-center">
          <Link to="/" className="text-xs text-muted-foreground underline">
            Volver al sitio
          </Link>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="surface-elegant p-5">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold">{value}</p>
    </div>
  );
}

function Dashboard({
  leads,
  onOpen,
  onDelete,
}: {
  leads: Lead[];
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Total leads" value={leads.length} />
        <Stat label="Nuevos" value={leads.filter((l) => l.estado === "Nuevo").length} />
        <Stat
          label="Propuestas enviadas"
          value={leads.filter((l) => l.estado === "Propuesta enviada").length}
        />
      </div>

      <div className="surface-elegant overflow-hidden">
        <div className="border-b border-border px-5 py-4">
          <h2 className="font-display text-lg font-semibold">Solicitudes recibidas</h2>
        </div>
        {leads.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-muted-foreground">
            Aún no hay solicitudes. Complete el formulario público para generar una.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Taller</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell className="font-medium">{l.survey.taller || "—"}</TableCell>
                    <TableCell>{l.survey.contactoNombre || "—"}</TableCell>
                    <TableCell className="text-muted-foreground">{l.survey.contactoEmail}</TableCell>
                    <TableCell>
                      <Badge variant={l.estado === "Propuesta enviada" ? "default" : "secondary"}>
                        {l.estado}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" onClick={() => onOpen(l.id)}>
                          Revisar
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => onDelete(l.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}

function Detail({
  lead,
  onBack,
  onSave,
}: {
  lead: Lead;
  onBack: () => void;
  onSave: (l: Lead) => void;
}) {
  const [draft, setDraft] = useState<Lead>(lead);
  const [tab, setTab] = useState("prd");

  const docs = useMemo(
    () => ({
      prd: { title: "Website PRD", md: websitePRD(draft) },
      auto: { title: "Automation Blueprint", md: automationBlueprint(draft) },
      prop: { title: "Propuesta Comercial", md: propuestaComercial(draft) },
    }),
    [draft],
  );

  const current = docs[tab as keyof typeof docs];
  const total = draft.precios.reduce((a, b) => a + b.amount, 0);

  const updatePrice = (i: number, patch: Partial<PriceItem>) =>
    setDraft({ ...draft, precios: draft.precios.map((p, idx) => (idx === i ? { ...p, ...patch } : p)) });

  const enviar = () => {
    const next: Lead = { ...draft, estado: "Propuesta enviada" };
    setDraft(next);
    onSave(next);
    const body = encodeURIComponent(docs.prop.md);
    const subject = encodeURIComponent(`Propuesta Comercial — ${draft.survey.taller}`);
    window.location.href = `mailto:${draft.survey.contactoEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="flex min-w-0 items-start gap-3">
          <Button variant="outline" size="icon" onClick={onBack} className="shrink-0">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="min-w-0">
            <h2 className="truncate font-display text-2xl font-semibold">
              {draft.survey.taller || "Solicitud"}
            </h2>
            <p className="truncate text-sm text-muted-foreground">
              {draft.survey.contactoNombre} · {draft.survey.contactoEmail}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => onSave(draft)}>
            <Save className="mr-2 h-4 w-4" /> Guardar
          </Button>
          <Button variant="outline" onClick={() => downloadPdf(current.title, current.md, draft.survey.taller)}>
            <Download className="mr-2 h-4 w-4" /> Descargar .PDF
          </Button>
          <Button onClick={enviar}>
            <Mail className="mr-2 h-4 w-4" /> Aprobar y enviar propuesta
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <section className="surface-elegant p-5">
            <h3 className="font-display text-lg font-semibold">Diagnóstico sintetizado</h3>
            <Textarea
              className="mt-3 min-h-40"
              value={draft.diagnostico}
              onChange={(e) => setDraft({ ...draft, diagnostico: e.target.value })}
            />
          </section>

          <section className="surface-elegant p-5">
            <h3 className="font-display text-lg font-semibold">Motor de precios</h3>
            <div className="mt-3 space-y-2">
              {draft.precios.map((p, i) => (
                <div key={i} className="grid grid-cols-[minmax(0,1fr)_120px_auto] items-center gap-2">
                  <Input value={p.label} onChange={(e) => updatePrice(i, { label: e.target.value })} />
                  <Input
                    type="number"
                    value={p.amount}
                    onChange={(e) => updatePrice(i, { amount: Number(e.target.value) || 0 })}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      setDraft({ ...draft, precios: draft.precios.filter((_, idx) => idx !== i) })
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setDraft({ ...draft, precios: [...draft.precios, { label: "Nuevo ítem", amount: 0 }] })
                }
              >
                <Plus className="mr-2 h-4 w-4" /> Agregar ítem
              </Button>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <span className="text-sm text-muted-foreground">Total neto</span>
              <span className="font-display text-xl font-semibold">{CLP(total)}</span>
            </div>
          </section>

          <section className="surface-elegant space-y-4 p-5">
            <h3 className="font-display text-lg font-semibold">Notas y condiciones</h3>
            <Field label="Términos de pago">
              <Textarea
                value={draft.condicionesPago}
                onChange={(e) => setDraft({ ...draft, condicionesPago: e.target.value })}
              />
            </Field>
            <Field label="Observaciones del consultor">
              <Textarea
                value={draft.observaciones}
                onChange={(e) => setDraft({ ...draft, observaciones: e.target.value })}
              />
            </Field>
          </section>
        </div>

        <div className="surface-elegant p-5">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="w-full">
              <TabsTrigger value="prd" className="flex-1">
                Website PRD
              </TabsTrigger>
              <TabsTrigger value="auto" className="flex-1">
                Automation
              </TabsTrigger>
              <TabsTrigger value="prop" className="flex-1">
                Propuesta
              </TabsTrigger>
            </TabsList>
            {(["prd", "auto", "prop"] as const).map((k) => (
              <TabsContent key={k} value={k} className="mt-4">
                <div className="mb-3 flex justify-end">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      void navigator.clipboard.writeText(docs[k].md);
                      toast.success("Markdown copiado");
                    }}
                  >
                    <Copy className="mr-2 h-4 w-4" /> Copiar Markdown
                  </Button>
                </div>
                <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap rounded-xl bg-muted/50 p-4 text-xs leading-relaxed">
                  {docs[k].md}
                </pre>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
}
