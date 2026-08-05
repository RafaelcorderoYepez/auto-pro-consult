import { CLP, listOf, type Lead } from "./consultoria";

const bullets = (items: string[]) => (items.length ? items.map((i) => `- ${i}`).join("\n") : "- No aplica");

export function websitePRD(lead: Lead): string {
  const s = lead.survey;
  if (!s.quiereWeb) return `# Website PRD\n\nEl cliente no solicitó desarrollo web en esta etapa.`;
  return `# Website PRD — ${s.taller}

## 1. Contexto
- Razón social: ${s.razonSocial || "—"}
- Dirección: ${s.direccion || "—"}
- Horario: ${s.horario || "—"}
- Teléfono: ${s.telefono || "—"}
- Email empresa: ${s.emailEmpresa || s.contactoEmail}
- Dominio: ${s.tieneDominio === "si" ? s.dominio || "por confirmar" : "Se debe adquirir dominio .cl"}

## 2. Público objetivo
${bullets(listOf(s.publico))}

## 3. Identidad
- Tono de marca: ${s.tono || "—"}
- Paleta preferida: ${s.paleta || "—"}

## 4. Páginas core
- Home con propuesta de valor y CTA de agendamiento
- Servicios y especialidades
- Nosotros / equipo técnico
- Cotizador online
- Contacto (Google Maps + WhatsApp + formulario Ley 19.628)

## 5. Especialidades a publicar
${bullets(listOf(s.especialidades))}

## 6. Funcionalidades / Add-ons
${bullets(listOf(s.addons))}

## 7. Pasarelas de pago
${bullets(listOf(s.pagos))}

## 8. Módulos de IA
${bullets(listOf(s.ia))}

## 9. Accesibilidad
Widget WCAG 2.1 AA con controles dinámicos: escalado tipográfico, alto contraste, escala de grises y fuente OpenDyslexic.

## 10. Requisitos no funcionales
- Core Web Vitals en verde, SSR y SEO local (Santiago)
- Backups diarios y certificado TLS
- Cumplimiento Ley 19.628 sobre datos personales`;
}

export function automationBlueprint(lead: Lead): string {
  const s = lead.survey;
  if (!s.quiereAutomatizacion)
    return `# Automation Blueprint\n\nEl cliente no solicitó automatización operativa en esta etapa.`;
  return `# Automation Blueprint — ${s.taller}

## 1. Diagnóstico operativo
${lead.diagnostico}

## 2. Procesos a automatizar
${bullets(listOf(s.procesos))}

## 3. Arquitectura propuesta
- Capa de integración vía API con SII para DTEs y guías de despacho
- Módulo de inventario de repuestos con alertas de stock crítico
- Tablero de órdenes de trabajo con tiempos por mecánico
- Motor de reglas para recordatorios y notificaciones

## 4. Roadmap modular
| Sprint | Foco | Duración |
| --- | --- | --- |
| 1 | Levantamiento, datos maestros e inventario | 1-2 semanas |
| 2 | OT, tiempos de taller e integraciones | 2 semanas |
| 3 | Documentos electrónicos, reportería y QA | 1-2 semanas |

## 5. KPIs
- Reducción del tiempo de ciclo de la OT
- Exactitud de inventario > 97%
- Tiempo de emisión de DTE < 2 minutos`;
}

export function propuestaComercial(lead: Lead): string {
  const s = lead.survey;
  const total = lead.precios.reduce((a, b) => a + b.amount, 0);
  const vigencia = new Date(Date.now() + 30 * 864e5).toLocaleDateString("es-CL");
  return `# Propuesta Comercial — Soluciones Tecnológicas Automotrices

**Cliente:** ${s.taller} (${s.razonSocial || "—"})
**Contacto:** ${s.contactoNombre} · ${s.contactoEmail} · ${s.contactoTelefono}
**Fecha:** ${new Date().toLocaleDateString("es-CL")} · **Vigencia:** 30 días (hasta ${vigencia})

## 1. Resumen ejecutivo
${lead.diagnostico}

## 2. Objetivo del negocio
Aumentar la captación de clientes y la trazabilidad operativa del taller, reduciendo tiempos de entrega y errores administrativos mediante una plataforma web y automatización de procesos.

## 3. Alcance Web
- Páginas core: Home, Servicios, Nosotros, Cotizador, Contacto
- Integración Google Maps y WhatsApp
- Cotizador online de repuestos y mano de obra
- Widget de Accesibilidad Universal WCAG 2.1 AA: tipografía escalable, alto contraste, escala de grises y fuente OpenDyslexic

### Especialidades
${bullets(listOf(s.especialidades))}

### Add-ons
${bullets(listOf(s.addons))}

### Pasarelas de pago
${bullets(listOf(s.pagos))}

### Módulos de IA
${bullets(listOf(s.ia))}

### Automatización operativa
${bullets(listOf(s.procesos))}

## 4. Inversión
| Ítem | Valor |
| --- | --- |
${lead.precios.map((p) => `| ${p.label} | ${CLP(p.amount)} |`).join("\n")}
| **Total (neto)** | **${CLP(total)}** |

## 5. Cumplimiento regulatorio y accesibilidad en Chile
- Ley 19.628 sobre Protección de la Vida Privada (datos personales)
- Ley 19.799 sobre Firma Electrónica y servicios de certificación
- Normativa del SII para DTEs, boletas y guías de despacho
- Accesibilidad WCAG 2.1 nivel AA

## 6. Plan de trabajo (3 sprints / 4-6 semanas)
| Sprint | Entregables | Duración |
| --- | --- | --- |
| 1 | Descubrimiento, UX, identidad y estructura base | 1-2 semanas |
| 2 | Desarrollo web, integraciones y automatizaciones | 2 semanas |
| 3 | QA, accesibilidad, capacitación y puesta en marcha | 1-2 semanas |

## 7. Condiciones de pago, SLA y mantenimiento
${lead.condicionesPago}

- Disponibilidad comprometida: 99,5%
- Respuesta a incidentes P1: menos de 4 horas hábiles
- Mantenimiento evolutivo mensual opcional

## 8. Supuestos y exclusiones
- El cliente entrega contenidos, logos y accesos a hosting/dominio
- No incluye compra de licencias de terceros ni pauta publicitaria
- Observaciones del consultor: ${lead.observaciones || "—"}

## 9. Aceptación y firma
| Por el cliente | Por el consultor |
| --- | --- |
| Nombre: ${s.contactoNombre || "____________"} | Nombre: ____________ |
| Cargo: ____________ | Cargo: Consultor Tecnológico |
| Firma: ____________ | Firma: ____________ |
| Fecha: ____________ | Fecha: ____________ |

_Documento confidencial. Su contenido no debe reproducirse sin autorización expresa._`;
}

export function downloadPdf(title: string, markdown: string) {
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${title}</title>
  <style>body{font-family:ui-sans-serif,system-ui,sans-serif;max-width:800px;margin:40px auto;padding:0 24px;color:#1c1c1e;line-height:1.55}
  pre{white-space:pre-wrap;font-family:inherit;font-size:13px}</style></head>
  <body><pre>${markdown.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c] as string)}</pre>
  <script>window.onload=()=>window.print()<\/script></body></html>`;
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(html);
  w.document.close();
}
