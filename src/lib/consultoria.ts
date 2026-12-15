import { submitLead } from "@/lib/lead-sync";

export type Multi = { values: string[]; otros: string };

export type Survey = {
  // Paso 1
  contactoNombre: string;
  contactoEmail: string;
  contactoTelefono: string;
  // Paso 2
  taller: string;
  razonSocial: string;
  direccion: string;
  telefono: string;
  horario: string;
  /** Propuesta de valor / concepto del negocio (entra al PRD del sitio). */
  propuestaValor: string;
  publico: Multi;
  quiereWeb: boolean;
  // Paso 3
  tieneDominio: "si" | "no";
  dominio: string;
  emailEmpresa: string;
  tono: string;
  paleta: string;
  // Paso 4
  especialidades: Multi;
  // Paso 5
  addons: Multi;
  pagos: Multi;
  ia: Multi;
  // Paso 6
  quiereAutomatizacion: boolean;
  procesos: Multi;
};

export type PriceItem = { label: string; amount: number };

export type Lead = {
  id: string;
  createdAt: string;
  estado: "Nuevo" | "En revisión" | "Propuesta enviada";
  survey: Survey;
  diagnostico: string;
  precios: PriceItem[];
  condicionesPago: string;
  observaciones: string;
};

export const emptyMulti = (): Multi => ({ values: [], otros: "" });

export const emptySurvey = (): Survey => ({
  contactoNombre: "",
  contactoEmail: "",
  contactoTelefono: "",
  taller: "",
  razonSocial: "",
  direccion: "",
  telefono: "",
  horario: "Lun a Vie 09:00–20:00 · Sáb 10:00–14:00",
  propuestaValor: "",
  publico: emptyMulti(),
  quiereWeb: true,
  tieneDominio: "no",
  dominio: "",
  emailEmpresa: "",
  tono: "",
  paleta: "",
  especialidades: emptyMulti(),
  addons: emptyMulti(),
  pagos: emptyMulti(),
  ia: emptyMulti(),
  quiereAutomatizacion: true,
  procesos: emptyMulti(),
});

export const OPCIONES = {
  publico: [
    "Flotas corporativas y vehículos comerciales",
    "Vehículos particulares multimarca (Gama media/alta)",
    "Vehículos de altas prestaciones / Deportivos",
    "Vehículos eléctricos e híbridos",
  ],
  tono: ["Tradicional / Formal", "Moderno / Cercano", "Técnico / Experto", "Cálido / Consultivo"],
  especialidades: [
    "Mecánica General y Mantención Preventiva",
    "Diagnóstico Electrónico Avanzado y Scanner",
    "Frenos, Suspensión y Dirección",
    "Transmisión Mecánica y Automática",
    "Climatización y Aire Acondicionado Automotriz",
    "Hojalatería y Pintura (Detailing)",
  ],
  addons: [
    "Agendamiento online de horas en taller",
    "Seguimiento de orden de trabajo en tiempo real para el cliente",
    "Chatbot FAQ de atención rápida con IA",
    "Calculadora de presupuestos de repuestos y mano de obra",
  ],
  pagos: ["Flow", "Webpay", "Mercado Pago", "Transbank"],
  ia: [
    "Asistente virtual de pre-diagnóstico por síntomas",
    "Recordatorios inteligentes de mantención vía WhatsApp y SMS",
    "Encuestas automatizadas de satisfacción post-servicio",
  ],
  procesos: [
    "Emisión y recepción masiva de DTEs / integración con SII (Facturación electrónica)",
    "Conciliación bancaria automática (Fintoc / Belvo)",
    "Control de inventario de repuestos, insumos y bodegas",
    "Gestión de órdenes de trabajo (OT) y tiempos de mecánicos en línea",
    "Procesamiento OCR de facturas de proveedores de repuestos",
    "Gestión de remuneraciones y Previred para el equipo técnico",
  ],
};

export const OTROS = "Otros u Otras";

export const listOf = (m: Multi): string[] =>
  [...m.values.filter((v) => v !== OTROS), ...(m.values.includes(OTROS) && m.otros ? [m.otros] : [])];

export const CLP = (n: number) =>
  new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);

const OTHER_PRICE = 500000;

export function defaultPricing(s: Survey): PriceItem[] {
  const items: PriceItem[] = [];
  const reg = (m: Multi) => m.values.filter((v) => v !== OTROS).length;
  /** Cada "Otros" marcado es una línea aparte (monto editable en el motor). */
  const other = (cat: string, m: Multi) => {
    if (m.values.includes(OTROS))
      items.push({ label: `Otros (${cat}): ${m.otros.trim() || "sin especificar"}`, amount: OTHER_PRICE });
  };
  if (s.quiereWeb) {
    items.push({ label: "Sitio corporativo + portal de clientes (base)", amount: 1290000 });
    items.push({ label: "Widget de accesibilidad WCAG 2.1 AA", amount: 180000 });
    const esp = reg(s.especialidades);
    if (esp) items.push({ label: `Fichas de especialidades (${esp})`, amount: esp * 45000 });
    other("especialidad", s.especialidades);
    const ad = reg(s.addons);
    if (ad) items.push({ label: `Add-ons del sitio (${ad})`, amount: ad * 240000 });
    other("add-on", s.addons);
    const pg = reg(s.pagos);
    if (pg) items.push({ label: `Integración pasarelas de pago (${pg})`, amount: pg * 190000 });
    other("pasarela de pago", s.pagos);
    const ia = reg(s.ia);
    if (ia) items.push({ label: `Módulos de IA y automatización comercial (${ia})`, amount: ia * 320000 });
    other("módulo IA", s.ia);
  }
  if (s.quiereAutomatizacion) {
    items.push({ label: "Diagnóstico de cuellos de botella y roadmap modular", amount: 390000 });
    const pr = reg(s.procesos);
    if (pr) items.push({ label: `Módulos de automatización operativa (${pr})`, amount: pr * 420000 });
    other("automatización", s.procesos);
  }
  return items;
}

export function defaultDiagnostico(s: Survey): string {
  const partes: string[] = [];
  partes.push(
    `${s.taller || "El taller"} atiende principalmente a ${listOf(s.publico).join(", ") || "clientes particulares"} en ${s.direccion || "Santiago de Chile"}.`,
  );
  if (s.quiereWeb)
    partes.push(
      "Se detecta una presencia digital insuficiente para capturar demanda: sin agendamiento online ni trazabilidad de la orden de trabajo, la captación depende de llamadas y mensajería informal.",
    );
  if (s.quiereAutomatizacion)
    partes.push(
      "En operaciones, los principales cuellos de botella se ubican en bodega de repuestos, control de tiempos de mecánicos y administración documental (DTE/SII), generando retrasos en los tiempos de entrega comprometidos.",
    );
  partes.push(
    "Se recomienda una implementación modular en 3 sprints, priorizando el flujo de captación y la trazabilidad de la OT antes de escalar automatización contable.",
  );
  return partes.join("\n\n");
}

const KEY = "consultoria_talleres_leads";

export function loadLeads(): Lead[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as Lead[];
  } catch {
    return [];
  }
}

export function saveLeads(leads: Lead[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(leads));
}

export function addLead(survey: Survey): Lead {
  const lead: Lead = {
    id: `L-${Date.now()}`,
    createdAt: new Date().toISOString(),
    estado: "Nuevo",
    survey,
    diagnostico: defaultDiagnostico(survey),
    precios: defaultPricing(survey),
    condicionesPago: "50% a la firma, 30% al término del Sprint 2, 20% contra entrega final. Documentos tributarios electrónicos a 15 días.",
    observaciones: "",
  };
  const leads = [lead, ...loadLeads()];
  saveLeads(leads);
  submitLead({
    sector: "talleres",
    source: "auto-pro-consult",
    contact_name: survey.contactoNombre,
    company_name: survey.taller,
    email: survey.contactoEmail,
    phone: survey.contactoTelefono,
    wants_website: survey.quiereWeb,
    wants_automation: survey.quiereAutomatizacion,
    answers: survey,
  });
  return lead;
}
