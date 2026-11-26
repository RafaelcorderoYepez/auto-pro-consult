# Consultoria a Talleres mecanicos

# Prompt Unificado: Consultoría Tecnológica para Talleres Mecánicos en Santiago de Chile

Desarrolla una aplicación web completa, profesional, moderna e interactiva enfocada en la consultoría tecnológica para **talleres mecánicos en Santiago de Chile**. La aplicación debe permitir generar dinámicamente un Diagnóstico, un `PRD.md` y una Propuesta Comercial detallada basados en las respuestas de un formulario multi-step o en la gestión interna de un consultor, adaptada específicamente al sector automotriz y de servicios mecánicos.

---

## 1. Directrices de Diseño y Estilos (Basado en el sistema CSS adjunto)

*   **Configuración y Tokens:** Utiliza Tailwind CSS con las variables OKLCH provistas en el sistema (soporte completo para modo claro y oscuro, fuentes tipográficas `--font-sans: "DM Sans"` y `--font-display: "Space Grotesk"`).
*   **Colores Institucionales:** Respeta estrictamente los colores definidos en el tema (variables como `--color-primary`, `--color-muted`, `--color-card`, bordes redondeados `--radius-xl`, y sombras elegantes).
*   **Fondo y Estilos Globales:**
    *   **Trama de cuadrícula:** El contenedor principal de la aplicación debe aplicar la clase de utilidad `.surface-grid` para mostrar la textura de cuadrícula fina sobre el fondo general.
    *   **Contenedores de tarjetas:** Utiliza de forma consistente clases de utilidad como `.surface-elegant` o `bg-card` con bordes refinados y radios del sistema.
*   **Cabecera (Header):**
    *   La barra de navegación superior debe tener el fondo oscuro corporativo correcto (`bg-slate-header` / tono oscuro elegante o `--color-sidebar` / `--color-ink`) con textos claros.
    *   **Icono de la Aplicación:** El contenedor del icono situado a la izquierda del título principal en el header debe tener el fondo con el color primario/cobre exacto de la marca (`bg-primary` / `--color-copper`, `oklch(0.62 0.14 52)`) con el icono centrado en color blanco.

---

## 2. Estructura de Accesos

La aplicación contará con dos tipos de acceso claramente diferenciados:

1.  **Cliente / Usuario Normal (Público):**
    *   Sitio web interactivo con un formulario multi-step optimizado para talleres mecánicos.
    *   Solución orientada al diagnóstico y automatización de procesos, gestión de órdenes de trabajo, repuestos y cuellos de botella operativos.
2.  **Consultor (Panel Administrativo Protegido):**
    *   Acceso mediante credenciales (Email y contraseña).
    *   Panel de control para visualizar estadísticas, leads y revisar el detalle completo de las solicitudes, con capacidad de editar, guardar, descargar en PDF y enviar por correo mediante el cliente nativo (`mailto:`).

---

## 3. Panel de Usuario: Survey Multi-Step (Adaptado a Talleres Mecánicos)

Todos los pasos del formulario de cliente mantendrán estrictamente la siguiente estructura visual:

*   **Stepper Header:** Puntos/pasos horizontales alineados en un solo contenedor (`flex items-center justify-between overflow-x-auto gap-2 text-sm`).
    *   **Versión Desktop:** Muestra el número del paso dentro del círculo y el texto al lado.
    *   **Versión Mobile:** Muestra exclusivamente el número del paso dentro del círculo para evitar saltos de línea indeseados.
    *   **Círculo Activo:** Encierra exclusivamente el número (ej. `1`), con fondo primario/cobre (`bg-primary`) y texto blanco. Los inactivos muestran el número en un contenedor gris suave (`bg-muted` / `text-muted-foreground`). Centrado en pantalla.
*   **Barra de Progreso Continua:** Ubicada justo debajo del stepper header. Contenedor pista (`w-full h-2 rounded-full bg-muted/60 overflow-hidden`) y relleno activo (`h-full bg-primary transition-all duration-300`) con el porcentaje dinámico exacto según el paso actual.
*   **Estructura de Tarjeta de Paso:**
    *   **Etiqueta de contexto:** Encima del título principal dentro de la tarjeta, mostrar en tipografía pequeña y uppercase: `PASO X DE 6 · [NOMBRE DEL PASO]`.
    *   **Título principal:** Usar la tipografía de visualización (`font-display`).
    *   **Cuadro de Contenido:** Contenedor central con el formulario del paso correspondiente.
    *   **Botón "Atrás":** Visible a partir del Paso 2 en adelante (oculto en el Paso 1).
    *   **Botón "Continuar" / "Siguiente":** Usan los estilos y colores primarios corporativos (`bg-primary`).
*   **Texto Explicativo Obligatorio (Fuera y debajo de la tarjeta principal):** Centrado, sutil (`text-muted-foreground text-xs`), indicando: *"Sus datos se procesan bajo Ley 19.628. No compartimos información con terceros."*

### Flujo de Pasos del Survey (6 Pasos):

*   **Paso 1: Información de contacto**
    *   Nombre del contacto
    *   Email de contacto
    *   Teléfono de contacto

*   **Paso 2: Información del negocio**
    *   Nombre del taller / centro automotriz
    *   Razón social
    *   Dirección (Santiago, Chile)
    *   Teléfono
    *   Horario de atención
    *   Público objetivo (Opciones de selección: *Flotas corporativas y vehículos comerciales*, *Vehículos particulares multimarca (Gama media/alta)*, *Vehículos de altas prestaciones / Deportivos*, *Vehículos eléctricos e híbridos*).
    *   **Toggle principal de alcance web:**
        *   Icono descriptivo.
        *   Título: *Solicitar sitio web y portal de clientes*.
        *   Subtítulo: *Sitio corporativo completo con agendamiento, Google Maps, WhatsApp, cotizador online y widget de accesibilidad WCAG 2.1 AA*.
        *   Toggle interactivo para activar o desactivar el desarrollo web.

*   **Paso 3: Presencia digital (Activo solo si el toggle web está encendido)**
    *   ¿Tiene dominio propio? (Sí / No). Si responde "Sí", despliega campo de libre escritura para el dominio.
    *   Correo de la empresa.
    *   Tono de la marca (Selección simple: *Industrial / Robusto*, *Moderno / Tecnológico*, *Cercano / Confiable*).
    *   Preferencia de colores / Paleta (Campo de libre escritura con hint, ej: Azul acero y Gris grafito).

*   **Paso 4: Especialidades y Servicios Mecánicos (Activo solo si el toggle web está encendido)**
    *   Selección múltiple de servicios/especialidades del taller:
        *   Mecánica General y Mantención Preventiva
        *   Diagnóstico Electrónico Avanzado y Scanner
        *   Frenos, Suspensión y Dirección
        *   Transmisión Mecánica y Automática
        *   Climatización y Aire Acondicionado Automotriz
        *   Hojalatería y Pintura (Detailing)
        *   *Última opción:* **Otros u Otras** (Al seleccionarla, despliega un campo de libre escritura para especificar otros servicios).

*   **Paso 5: Funcionalidades avanzadas para el taller (Activo solo si el toggle web está encendido)**
    *   Add-ons del sitio (Selección múltiple: *Agendamiento online de horas en taller*, *Seguimiento de orden de trabajo en tiempo real para el cliente*, *Chatbot FAQ de atención rápida con IA*, *Calculadora de presupuestos de repuestos y mano de obra*).
    *   Pasarela de pagos (Selección múltiple: *Flow*, *Webpay*, *Mercado Pago*, *Transbank*).
    *   Módulos de IA y Automatización (Selección múltiple: *Asistente virtual de pre-diagnóstico por síntomas*, *Recordatorios inteligentes de mantención vía WhatsApp y SMS*, *Encuestas automatizadas de satisfacción post-servicio*).
    *   *Última opción con campo de libre escritura:* **Otros u Otras** en cada categoría de selección múltiple.

*   **Paso 6: Automatización operativa y Gestión de Taller (ERP/CRM)**
    *   **Toggle de Automatización Operativa:**
        *   Icono descriptivo.
        *   Título: *Solicitar Automatización Operativa y Control de Taller*.
        *   Subtítulo: *Diagnóstico de cuellos de botella en bodega, tiempos de entrega y roadmap modular*.
    *   Si está activo, despliega selección múltiple de procesos operativos a automatizar:
        *   Emisión y recepción masiva de DTEs / integración con SII (Facturación electrónica)
        *   Conciliación bancaria automática (Fintoc / Belvo)
        *   Control de inventario de repuestos, insumos y bodegas
        *   Gestión de órdenes de trabajo (OT) y tiempos de mecánicos en línea
        *   Procesamiento OCR de facturas de proveedores de repuestos
        *   Gestión de remuneraciones y Previred para el equipo técnico
        *   *Última opción con campo de libre escritura:* **Otros u Otras**.

*   **Botón de Envío (Último paso):** "Solicitar diagnóstico y propuesta". Al hacer clic, despliega un cuadro de éxito modal o integrado con icono de éxito, título *"Diagnóstico recibido"*, detalle indicando que un consultor revisará la solicitud y enviará respuesta en 48 horas hábiles, y botón "Volver" al Paso 1.

---

## 4. Header del Panel de Usuario

*   **Izquierda:** Título *"Consultoría Tecnológica"* y Subtítulo *"Para Talleres Mecánicos"*.
*   **Derecha:** Botón de acceso al panel de administración con el texto *"Admin"*.

---

## 5. Panel de Administración (Consultor)

*   **Acceso:** Pantalla de login simple con email y contraseña.
*   **Header del Admin:** Título *"Panel Consultor"* / Subtítulo *"Revisión de diagnósticos de talleres"*.
*   **Cuerpo del Panel:**
    *   3 Cards estadísticas: Total leads, Nuevos, Propuestas enviadas.
    *   Tabla de solicitudes recibidas (Campos: Nombre del Taller, Contacto, Email, Estado, Botón de "Revisar").

---

## 6. Pantalla de Detalle de la Solicitud (Vista Consultor)

*   **Header del Detalle:**
    *   Botón a la izquierda para volver a la lista de diagnósticos.
    *   Izquierda: Título con el nombre del taller, nombre e email del contacto.
    *   Derecha: Tres botones operativos:
        1.  **Guardar** (guarda cambios analíticos).
        2.  **Descargar .PDF** (descarga el reporte correspondiente a la pestaña activa).
        3.  **Aprobar y enviar propuesta por email** (lanza enlace `mailto:` con el email del cliente como destinatario y la propuesta integrada).
*   **Cuerpo del Detalle (Estructura de Dos Columnas):**
    *   **Columna 1:** Diagnóstico sintetizado del taller, Motor de precios dinámico, y Notas y condiciones (Términos de pago, Observaciones del consultor).
    *   **Columna 2 (Organizada en 3 pestañas con opción de copiar código Markdown en cada una):**
        *   **Pestaña 1: Website PRD:** Datos técnicos consolidados del proyecto web base + requerimientos específicos del taller.
        *   **Pestaña 2: Automation Blueprint:** Requerimientos de automatización operativa y control de inventario seleccionados.
        *   **Pestaña 3: Propuesta Comercial:**
            *   Título: *Propuesta Comercial - Soluciones Tecnológicas Automotrices*. Datos de cliente y vigencia (30 días).
            *   Resumen ejecutivo y Objetivo del negocio automotriz.
            *   Alcance Web detallado (Páginas core, Google Maps, WhatsApp, cotizador, Widget de Accesibilidad Universal WCAG 2.1 AA con controles dinámicos de tipografía, alto contraste, escala de grises y fuente OpenDyslexic).
            *   Especialidades, add-ons, pasarelas de pago elegidas y campos personalizados de "Otros".
            *   Inversión (con desglose del motor de precios).
            *   Cumplimiento Regulatorio y Accesibilidad en Chile (Ley 19.628 de Protección de Datos Personales, Ley 19.799 de Firma Electrónica, y normativa estricta del SII para DTEs y guías de despacho).
            *   Plan de Trabajo (Sprint Roadmap adaptado a 3 sprints / 4-6 semanas en formato tabla).
            *   Condiciones de pago, SLA y Mantenimiento (disponibilidad 99.5%, respuesta P1 < 4 horas hábiles).
            *   Supuestos, exclusiones y notas del consultor.
            *   Sección de Aceptación y Firma (cuadro a 2 columnas: Por el cliente y Por el consultor con nombre, cargo, firma y fecha).
            *   Rótulo final: *"Documento confidencial. Su contenido no debe reproducirse sin autorización expresa."*

---

## Requerimiento Transversal de Entradas Abiertas ("Otros")
*   Siempre que exista una pregunta con respuestas de selección múltiple, se incluirá obligatoriamente una última opción con el texto **"Otros" u "Otras"**.
*   Al ser seleccionada esta opción, se desplegará de forma dinámica un campo de libre escritura (input/textarea) donde el usuario podrá ingresar el detalle personalizado que desee.

Asegúrate de que toda la aplicación sea completamente funcional, interactiva, con gestión de estado local y un diseño impecable basado estrictamente en el diseño, las clases de utilidad (`.surface-grid`, etc.) y los tokens OKLCH del archivo CSS provisto.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://auto-pro-consult.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/94d05b7b-1e7e-4d97-9f65-28a4a219ece4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
