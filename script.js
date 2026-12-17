

/* =========================================================
   FORMA. — SISTEMA PRINCIPAL
   Biblioteca, filtros, editor, personalización y Word.
========================================================= */

/* 1. BIBLIOTECA DE PLANTILLAS */

const templates = [
  {
    id: "ensayo",
    name: "Ensayo",
    category: "Académicas",
    desc: "Organiza tus argumentos y desarrolla una idea con claridad.",
    steps: ["Título", "Introducción", "Planteamiento de la tesis", "Desarrollo de argumentos", "Conclusión", "Referencias"],
    facts: ["Presenta una idea central clara.", "Utiliza argumentos y ejemplos.", "Revisa la ortografía y las fuentes."],
    lengths: ["2 páginas", "3 páginas", "5 páginas", "8 páginas", "10 páginas"],
    text: `TÍTULO DEL ENSAYO

Nombre del estudiante:
Institución:
Asignatura:
Docente:
Fecha:

INTRODUCCIÓN

Presenta el tema que vas a desarrollar. Explica por qué es importante y cuál es la idea principal que quieres defender.

TESIS

Escribe aquí tu postura o argumento central. Esta idea debe orientar todo el desarrollo del ensayo.

DESARROLLO

Primer argumento:
Explica tu primera idea y acompáñala con ejemplos o información que la respalde.

Segundo argumento:
Desarrolla una segunda idea que permita fortalecer tu posición.

Tercer argumento:
Agrega otro argumento o una perspectiva diferente sobre el tema.

CONCLUSIÓN

Resume las ideas principales y presenta una reflexión final relacionada con la tesis.

REFERENCIAS

Escribe aquí las fuentes consultadas.`
  },
  {
    id: "apa",
    name: "Documento APA",
    category: "Académicas",
    desc: "Estructura tus trabajos académicos siguiendo un formato organizado.",
    steps: ["Portada", "Resumen", "Introducción", "Desarrollo", "Conclusiones", "Referencias"],
    facts: ["Mantén un formato uniforme.", "Incluye citas cuando utilices fuentes.", "Organiza las referencias al final."],
    lengths: ["3 páginas", "5 páginas", "8 páginas", "10 páginas", "15 páginas"],
    text: `TÍTULO DEL TRABAJO

Nombre del estudiante
Nombre de la institución
Asignatura
Nombre del docente
Fecha

RESUMEN

Escribe una síntesis breve del contenido del trabajo, sus objetivos y sus principales ideas.

INTRODUCCIÓN

Presenta el tema, explica su importancia y describe el propósito del documento.

DESARROLLO

Organiza la información en apartados y subtítulos. Incluye las explicaciones, argumentos y fuentes que respalden el trabajo.

CONCLUSIONES

Expón los principales aprendizajes y resultados del trabajo.

REFERENCIAS

Incluye las fuentes utilizadas siguiendo las normas APA correspondientes.`
  },
  {
    id: "informe",
    name: "Informe académico",
    category: "Académicas",
    desc: "Presenta resultados, información y conclusiones de manera ordenada.",
    steps: ["Título", "Introducción", "Objetivos", "Metodología", "Resultados", "Conclusiones", "Bibliografía"],
    facts: ["Utiliza información verificable.", "Separa resultados y opiniones.", "Presenta conclusiones relacionadas con los objetivos."],
    lengths: ["2 páginas", "4 páginas", "6 páginas", "8 páginas", "10 páginas"],
    text: `TÍTULO DEL INFORME

INTRODUCCIÓN

Describe el tema que se aborda y explica el propósito del informe.

OBJETIVOS

Objetivo general:
Escribe el propósito principal.

Objetivos específicos:
- Objetivo específico 1.
- Objetivo específico 2.
- Objetivo específico 3.

METODOLOGÍA

Explica cómo se realizó el trabajo, qué materiales se utilizaron y qué procedimiento se siguió.

RESULTADOS

Presenta los datos y la información obtenida durante el desarrollo de la actividad.

ANÁLISIS

Explica qué significan los resultados y qué aspectos importantes se pueden identificar.

CONCLUSIONES

Resume los resultados más importantes.

BIBLIOGRAFÍA

Registra las fuentes consultadas.`
  },
  {
    id: "resena",
    name: "Reseña",
    category: "Académicas",
    desc: "Describe y analiza una obra, libro, película o contenido.",
    steps: ["Datos de la obra", "Introducción", "Resumen", "Análisis", "Valoración", "Conclusión"],
    facts: ["Identifica correctamente la obra.", "Evita contar todos los detalles.", "Justifica tu opinión."],
    lengths: ["1 página", "2 páginas", "3 páginas", "4 páginas"],
    text: `TÍTULO DE LA RESEÑA

DATOS DE LA OBRA

Nombre:
Autor o director:
Año:
Género:

INTRODUCCIÓN

Presenta la obra y explica brevemente de qué trata.

RESUMEN

Describe los aspectos más importantes de su contenido sin revelar necesariamente todos los detalles.

ANÁLISIS

Explica los temas principales, los elementos destacados y el mensaje que transmite.

VALORACIÓN PERSONAL

Presenta tu opinión y explica qué aspectos consideras positivos o mejorables.

CONCLUSIÓN

Cierra la reseña con una valoración general de la obra.`
  },
  {
    id: "investigacion",
    name: "Proyecto de investigación",
    category: "Académicas",
    desc: "Planifica una investigación desde el problema hasta los resultados.",
    steps: ["Título", "Problema", "Justificación", "Objetivos", "Marco teórico", "Metodología", "Cronograma", "Referencias"],
    facts: ["Formula una pregunta investigable.", "Define objetivos alcanzables.", "Utiliza fuentes confiables."],
    lengths: ["5 páginas", "8 páginas", "10 páginas", "15 páginas", "20 páginas"],
    text: `TÍTULO DEL PROYECTO

PLANTEAMIENTO DEL PROBLEMA

Describe la situación que deseas investigar y explica cuál es la pregunta principal.

PREGUNTA DE INVESTIGACIÓN

Escribe la pregunta que orientará el proyecto.

JUSTIFICACIÓN

Explica por qué es importante realizar esta investigación y qué aportes puede generar.

OBJETIVO GENERAL

Describe el propósito principal de la investigación.

OBJETIVOS ESPECÍFICOS

1. Primer objetivo.
2. Segundo objetivo.
3. Tercer objetivo.

MARCO TEÓRICO

Desarrolla los conceptos y antecedentes relacionados con el tema.

METODOLOGÍA

Explica cómo se realizará la investigación.

CRONOGRAMA

Organiza las actividades y sus tiempos.

REFERENCIAS

Registra las fuentes consultadas.`
  },
  {
    id: "correo",
    name: "Correo electrónico",
    category: "Comunicación",
    desc: "Redacta mensajes claros, respetuosos y bien organizados.",
    steps: ["Asunto", "Saludo", "Presentación", "Mensaje principal", "Despedida", "Firma"],
    facts: ["Utiliza un asunto concreto.", "Ve directamente al propósito.", "Revisa el destinatario antes de enviar."],
    lengths: ["Breve", "Intermedio", "Detallado"],
    text: `ASUNTO: Escribe aquí el motivo del correo.

SALUDO

Cordial saludo:

PRESENTACIÓN

Mi nombre es [nombre] y me comunico con usted para...

MENSAJE PRINCIPAL

Escribe aquí la información que deseas comunicar. Organiza tus ideas en párrafos breves y claros.

DESPEDIDA

Agradezco su atención y quedo atento/a a su respuesta.

Atentamente,

[Nombre completo]
[Información de contacto]`
  },
  {
    id: "carta",
    name: "Carta formal",
    category: "Comunicación",
    desc: "Comunica solicitudes, agradecimientos o información formal.",
    steps: ["Lugar y fecha", "Destinatario", "Asunto", "Saludo", "Contenido", "Despedida", "Firma"],
    facts: ["Mantén un tono respetuoso.", "Explica claramente el motivo.", "Incluye los datos del destinatario."],
    lengths: ["1 página", "2 páginas", "3 páginas"],
    text: `[Ciudad], [fecha]

Señor(a):
[Nombre del destinatario]
[Cargo o institución]

Asunto: [Motivo de la carta]

Cordial saludo:

Por medio de la presente, me permito comunicarle que...

[Desarrolla aquí el motivo de la carta y explica los detalles necesarios.]

Agradezco su atención y espero una respuesta favorable.

Atentamente,

[Firma]
[Nombre completo]
[Datos de contacto]`
  },
  {
    id: "guion",
    name: "Guion de video",
    category: "Creativas",
    desc: "Organiza escenas, diálogos y recursos para una producción audiovisual.",
    steps: ["Título", "Objetivo", "Público", "Escenas", "Diálogos", "Recursos", "Cierre"],
    facts: ["Define el mensaje principal.", "Organiza las escenas.", "Considera imagen, sonido y duración."],
    lengths: ["30 segundos", "1 minuto", "2 minutos", "3 minutos", "5 minutos"],
    text: `TÍTULO DEL VIDEO

OBJETIVO

Describe qué quieres comunicar con el video.

PÚBLICO OBJETIVO

Define a quién va dirigido.

ESCENA 1 — INTRODUCCIÓN

Imagen:
Describe lo que aparecerá en pantalla.

Audio:
Escribe la narración, diálogo o música.

ESCENA 2 — DESARROLLO

Imagen:
Describe la acción o los planos.

Audio:
Escribe el texto que acompañará la escena.

ESCENA 3 — CIERRE

Imagen:
Describe cómo termina el video.

Audio:
Escribe el mensaje final o llamado a la acción.

RECURSOS

- Cámara o celular.
- Iluminación.
- Micrófono.
- Música y edición.`
  },
  {
    id: "presentacion",
    name: "Presentación",
    category: "Creativas",
    desc: "Planea diapositivas con una secuencia visual y fácil de seguir.",
    steps: ["Portada", "Contexto", "Ideas principales", "Desarrollo", "Conclusión", "Fuentes"],
    facts: ["Evita saturar las diapositivas.", "Utiliza imágenes pertinentes.", "Mantén una misma línea visual."],
    lengths: ["5 diapositivas", "8 diapositivas", "10 diapositivas", "12 diapositivas", "15 diapositivas"],
    text: `DIAPOSITIVA 1 — PORTADA

Título:
Nombre:
Institución:
Fecha:

DIAPOSITIVA 2 — INTRODUCCIÓN

Presenta el tema y explica por qué es importante.

DIAPOSITIVA 3 — CONTEXTO

Incluye los antecedentes y conceptos necesarios.

DIAPOSITIVA 4 — IDEA PRINCIPAL 1

Desarrolla la primera idea con información e imágenes.

DIAPOSITIVA 5 — IDEA PRINCIPAL 2

Explica la segunda idea.

DIAPOSITIVA 6 — IDEA PRINCIPAL 3

Presenta otra idea importante.

DIAPOSITIVA 7 — CONCLUSIONES

Resume los aprendizajes principales.

DIAPOSITIVA 8 — FUENTES

Incluye las referencias consultadas.`
  },
  {
    id: "hoja-vida",
    name: "Hoja de vida",
    category: "Profesionales",
    desc: "Presenta tu perfil, formación y experiencia de manera organizada.",
    steps: ["Información personal", "Perfil", "Formación", "Experiencia", "Habilidades", "Referencias"],
    facts: ["Utiliza información actualizada.", "Destaca habilidades relacionadas con el cargo.", "Mantén un diseño limpio."],
    lengths: ["1 página", "2 páginas", "3 páginas"],
    text: `HOJA DE VIDA

INFORMACIÓN PERSONAL

Nombre completo:
Ciudad:
Teléfono:
Correo electrónico:

PERFIL

Escribe una presentación breve sobre tus capacidades, intereses y objetivos profesionales.

FORMACIÓN ACADÉMICA

Institución:
Título o programa:
Año:

EXPERIENCIA

Empresa o institución:
Cargo:
Periodo:
Funciones principales:

HABILIDADES

- Habilidad 1.
- Habilidad 2.
- Habilidad 3.

REFERENCIAS

Nombre:
Cargo:
Contacto:`
  },
  {
    id: "propuesta",
    name: "Propuesta comercial",
    category: "Profesionales",
    desc: "Presenta una idea de negocio, servicio o colaboración.",
    steps: ["Presentación", "Necesidad", "Solución", "Alcance", "Presupuesto", "Beneficios", "Contacto"],
    facts: ["Explica el valor de tu propuesta.", "Presenta costos claros.", "Define qué incluye el servicio."],
    lengths: ["2 páginas", "4 páginas", "6 páginas", "8 páginas"],
    text: `PROPUESTA COMERCIAL

PRESENTACIÓN

Nombre del proyecto o empresa:
Responsable:
Fecha:

NECESIDAD IDENTIFICADA

Describe la necesidad o situación que busca atender la propuesta.

SOLUCIÓN PROPUESTA

Explica el producto, servicio o idea que ofreces.

ALCANCE

Describe las actividades, entregables y condiciones.

PRESUPUESTO

Concepto:
Valor:
Descripción:

BENEFICIOS

Explica los beneficios principales de la propuesta.

CIERRE

Presenta una invitación a continuar con el proyecto.

DATOS DE CONTACTO

Nombre:
Teléfono:
Correo:`
  },
  {
    id: "cronograma",
    name: "Cronograma",
    category: "Organización",
    desc: "Distribuye actividades y tiempos para alcanzar un objetivo.",
    steps: ["Nombre del proyecto", "Objetivo", "Actividades", "Responsables", "Fechas", "Seguimiento"],
    facts: ["Establece fechas realistas.", "Asigna responsables.", "Actualiza el avance de las actividades."],
    lengths: ["1 semana", "1 mes", "3 meses", "6 meses", "1 año"],
    text: `CRONOGRAMA DE ACTIVIDADES

PROYECTO:

OBJETIVO:

PERIODO:

ACTIVIDAD 1

Descripción:
Responsable:
Fecha de inicio:
Fecha de finalización:
Estado:

ACTIVIDAD 2

Descripción:
Responsable:
Fecha de inicio:
Fecha de finalización:
Estado:

ACTIVIDAD 3

Descripción:
Responsable:
Fecha de inicio:
Fecha de finalización:
Estado:

SEGUIMIENTO

Describe los avances y las actividades pendientes.`
  },
  {
    id: "acta",
    name: "Acta de reunión",
    category: "Organización",
    desc: "Registra los temas tratados, acuerdos y compromisos.",
    steps: ["Datos de la reunión", "Asistentes", "Orden del día", "Desarrollo", "Acuerdos", "Firmas"],
    facts: ["Registra los acuerdos con claridad.", "Identifica responsables.", "Incluye fecha y asistentes."],
    lengths: ["1 página", "2 páginas", "3 páginas"],
    text: `ACTA DE REUNIÓN

Número del acta:
Fecha:
Hora:
Lugar:

ASISTENTES

1.
2.
3.

OBJETIVO DE LA REUNIÓN

Describe el propósito del encuentro.

ORDEN DEL DÍA

1.
2.
3.

DESARROLLO

Registra los temas tratados y las intervenciones principales.

ACUERDOS Y COMPROMISOS

Compromiso:
Responsable:
Fecha de cumplimiento:

CIERRE

Hora de finalización:

FIRMAS

Nombre y firma de los participantes.`
  },
  {
    id: "presupuesto",
    name: "Presupuesto mensual",
    category: "Organización",
    desc: "Organiza ingresos, gastos y recursos disponibles.",
    steps: ["Periodo", "Ingresos", "Gastos fijos", "Gastos variables", "Balance", "Observaciones"],
    facts: ["Registra todos los movimientos.", "Diferencia gastos fijos y variables.", "Revisa el balance."],
    lengths: ["1 mes", "3 meses", "6 meses", "12 meses"],
    text: `PRESUPUESTO MENSUAL

MES:
AÑO:

INGRESOS

Concepto:
Valor:

Concepto:
Valor:

TOTAL DE INGRESOS:

GASTOS FIJOS

Concepto:
Valor:

Concepto:
Valor:

GASTOS VARIABLES

Concepto:
Valor:

Concepto:
Valor:

TOTAL DE GASTOS:

BALANCE

Ingresos:
Gastos:
Saldo disponible:

OBSERVACIONES

Escribe aquí los ajustes o metas para el siguiente periodo.`
  },
  {
    id: "calendario",
    name: "Calendario de contenidos",
    category: "Organización",
    desc: "Planea publicaciones y organiza una estrategia de contenido.",
    steps: ["Objetivo", "Público", "Canales", "Temas", "Calendario", "Evaluación"],
    facts: ["Define una frecuencia de publicación.", "Adapta el contenido al público.", "Evalúa los resultados."],
    lengths: ["1 semana", "2 semanas", "1 mes", "3 meses"],
    text: `CALENDARIO DE CONTENIDOS

MARCA O PROYECTO:

OBJETIVO DE COMUNICACIÓN:

PÚBLICO OBJETIVO:

CANALES

- Canal 1.
- Canal 2.
- Canal 3.

PLAN DE PUBLICACIONES

PUBLICACIÓN 1

Fecha:
Tema:
Formato:
Canal:
Objetivo:

PUBLICACIÓN 2

Fecha:
Tema:
Formato:
Canal:
Objetivo:

PUBLICACIÓN 3

Fecha:
Tema:
Formato:
Canal:
Objetivo:

EVALUACIÓN

Indicadores:
Resultados:
Mejoras para próximas publicaciones:`
  }
];


/* 2. CONFIGURACIÓN GENERAL */

const categories = [
  "Todas",
  "Académicas",
  "Comunicación",
  "Creativas",
  "Profesionales",
  "Organización"
];

const $ = id => document.getElementById(id);

let activeCategory = "Todas";
let selected = templates[0];
let searchTerm = "";

const cards = $("cards");
const filters = $("filters");
const strip = $("strip");

let searchTimeout;


/* 3. SEGURIDAD */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function xmlEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;"
  })[char]);
}


/* 4. PALETA DE TARJETAS */

const cardPalettes = [
  { bg: "#254A91", text: "#FFFFFF", muted: "#DCE8FF", accent: "#8BE0BD" },
  { bg: "#3657A5", text: "#FFFFFF", muted: "#E3E9FF", accent: "#A8D9FF" },
  { bg: "#56449A", text: "#FFFFFF", muted: "#EAE2FF", accent: "#B9E8D2" },
  { bg: "#176B75", text: "#FFFFFF", muted: "#DDF5F1", accent: "#A4EACB" },
  { bg: "#3C5EAE", text: "#FFFFFF", muted: "#E6ECFF", accent: "#B5F0D5" },
  { bg: "#17634F", text: "#FFFFFF", muted: "#E1F5EC", accent: "#B2F1D3" }
];


/* 5. CATEGORÍAS */

function renderFilters() {
  if (!filters) return;

  filters.innerHTML = categories.map(category => `
    <button
      type="button"
      class="filter-chip ${category === activeCategory ? "active" : ""}"
      data-category="${escapeHTML(category)}">
      ${escapeHTML(category)}
    </button>
  `).join("");

  filters.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderFilters();
      renderCards();
    });
  });
}


/* 6. BÚSQUEDA */

function getVisibleTemplates() {
  return templates.filter(template => {
    const matchesCategory =
      activeCategory === "Todas" ||
      template.category === activeCategory;

    const searchable = [
      template.name,
      template.category,
      template.desc
    ].join(" ").toLowerCase();

    return matchesCategory &&
      searchable.includes(searchTerm.toLowerCase());
  });
}


/* 7. SÍMBOLOS */

function getSymbol(category) {
  const symbols = {
    "Académicas": "✦",
    "Comunicación": "✉",
    "Creativas": "✳",
    "Profesionales": "◇",
    "Organización": "▦"
  };

  return symbols[category] || "✦";
}


/* 8. TARJETAS */

function renderCards() {
  if (!cards) return;

  const visible = getVisibleTemplates();

  if ($("resultCount")) {
    $("resultCount").textContent =
      `${visible.length} plantillas encontradas`;
  }

  if (!visible.length) {
    cards.innerHTML = `
      <div class="empty-state">
        <h3>No encontramos resultados</h3>
        <p>Prueba con otra palabra o categoría.</p>
      </div>
    `;
    return;
  }

  cards.innerHTML = visible.map(template => {
    const index = templates.findIndex(item => item.id === template.id);
    const palette = cardPalettes[index % cardPalettes.length];

    return `
      <article class="template-card"
        style="
          --card-color:${palette.bg};
          --card-bg:${palette.bg};
          --card-text:${palette.text};
          --card-muted:${palette.muted};
          --card-accent:${palette.accent};
        ">

        <div class="card-topline">
          <span class="card-number">
            ${String(index + 1).padStart(2, "0")}
          </span>
          <span class="card-category">
            ${escapeHTML(template.category)}
          </span>
        </div>

        <div class="card-symbol">
          ${getSymbol(template.category)}
        </div>

        <h3>${escapeHTML(template.name)}</h3>
        <p>${escapeHTML(template.desc)}</p>

        <div class="card-bottom">
          <span>${template.steps.length} apartados</span>
          <button type="button" data-open="${escapeHTML(template.id)}">
            Ver plantilla <span>↗</span>
          </button>
        </div>
      </article>
    `;
  }).join("");

  cards.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      selectTemplate(button.dataset.open);

      $("visor")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
}


/* 9. NAVEGACIÓN ENTRE PLANTILLAS */

function renderStrip() {
  if (!strip) return;

  strip.innerHTML = templates.map(template => `
    <button
      type="button"
      class="strip-tab ${template.id === selected.id ? "active" : ""}"
      data-id="${escapeHTML(template.id)}"
      role="tab"
      aria-selected="${template.id === selected.id}">
      ${escapeHTML(template.name)}
    </button>
  `).join("");

  strip.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      selectTemplate(button.dataset.id);
    });
  });
}

function selectTemplate(id) {
  selected = templates.find(template => template.id === id) || templates[0];

  renderStrip();
  renderEditor();
}


/* 10. EDITOR */

function renderEditor() {
  if (!selected) return;

  if ($("v-badge")) {
    $("v-badge").textContent = getSymbol(selected.category);
    $("v-badge").style.background = "#DDF5EB";
    $("v-badge").style.color = "#176B55";
  }

  if ($("v-name")) $("v-name").textContent = selected.name;
  if ($("v-desc")) $("v-desc").textContent = selected.desc;
  if ($("v-cat")) $("v-cat").textContent = selected.category;

  if ($("steps")) {
    $("steps").innerHTML = selected.steps.map((step, index) => `
      <li>
        <span>${String(index + 1).padStart(2, "0")}</span>
        ${escapeHTML(step)}
      </li>
    `).join("");
  }

  if ($("facts")) {
    $("facts").innerHTML = selected.facts.map(fact => `
      <div class="fact-item">
        <span>✓</span>
        ${escapeHTML(fact)}
      </div>
    `).join("");
  }

  const lengthSelect = $("opt-length");

  if (lengthSelect) {
    lengthSelect.innerHTML = selected.lengths.map(length => `
      <option value="${escapeHTML(length)}">
        ${escapeHTML(length)}
      </option>
    `).join("");
  }

  if ($("fname")) {
    $("fname").textContent = `${selected.id}.docx`;
  }

  if ($("text")) {
    $("text").textContent = selected.text || "Esta plantilla todavía no tiene contenido.";
  }

  applyFormatting();
}


/* 11. CONTROLES DE FORMATO */

function prepareFormattingControls() {
  const controlIds = [
    "opt-length",
    "opt-font",
    "opt-size",
    "opt-spacing",
    "opt-margin"
  ];

  controlIds.forEach(id => {
    const element = $(id);
    if (!element) return;

    element.addEventListener("input", applyFormatting);
    element.addEventListener("change", applyFormatting);
  });
}


/* 12. MÁRGENES */

function getMarginValues() {
  const defaultMargin = Number($("opt-margin")?.value) || 2.54;

  return {
    top: defaultMargin,
    right: defaultMargin,
    bottom: defaultMargin,
    left: defaultMargin
  };
}


/* 13. APLICAR FORMATO */

function applyFormatting() {
  const doc = $("text");
  const page = document.querySelector(".document-page");

  if (!doc || !page) return;

  const font = $("opt-font")?.value || "Arial";
  const size = Number($("opt-size")?.value) || 12;
  const spacing = Number($("opt-spacing")?.value) || 1.5;
  const margins = getMarginValues();

  doc.style.fontFamily = font;
  doc.style.fontSize = `${size}pt`;
  doc.style.lineHeight = spacing;
  doc.style.whiteSpace = "pre-wrap";
  doc.style.overflowWrap = "break-word";
  doc.style.boxSizing = "border-box";
  doc.style.width = "100%";
  doc.style.margin = "0";
  doc.style.color = "#17243D";

  page.style.boxSizing = "border-box";
  page.style.width = "100%";
  page.style.maxWidth = "21cm";
  page.style.minHeight = "29.7cm";
  page.style.margin = "0 auto";
  page.style.padding = `
    ${margins.top}cm
    ${margins.right}cm
    ${margins.bottom}cm
    ${margins.left}cm
  `;
  page.style.background = "#FFFFFF";
  page.style.color = "#17243D";

  const length = $("opt-length")?.value || "";

  const note = document.querySelector(".document-footnote");

  if (note) {
    note.textContent =
      `Extensión objetivo: ${length}. La cantidad real de páginas dependerá del contenido.`;
  }
}


/* 14. BÚSQUEDA EN TIEMPO REAL */

if ($("searchInput")) {
  $("searchInput").addEventListener("input", event => {
    searchTerm = event.target.value.trim();
    renderCards();
  });
}


/* 15. COPIAR TEXTO */

if ($("copy")) {
  $("copy").addEventListener("click", async () => {
    const button = $("copy");
    const originalText = button.textContent;
    const content = $("text")?.textContent || "";

    try {
      await navigator.clipboard.writeText(content);
      button.textContent = "¡Copiado!";
    } catch {
      const range = document.createRange();
      range.selectNodeContents($("text"));

      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);

      button.textContent = "Texto seleccionado";
    }

    setTimeout(() => {
      button.textContent = originalText;
    }, 2000);
  });
}


/* 16. CONVERSIÓN DE CM A TWIPS */

function cmToTwips(cm) {
  return Math.round(Number(cm) * 566.929);
}


/* 17. DESCARGA WORD */

if ($("dl")) {
  $("dl").addEventListener("click", async () => {
    const button = $("dl");
    const originalText = button.innerHTML;

    try {
      if (typeof JSZip === "undefined") {
        throw new Error("JSZip no está cargado.");
      }

      button.textContent = "Preparando documento...";

      const content = $("text")?.textContent || "";
      const font = $("opt-font")?.value || "Arial";
      const size = Math.round((Number($("opt-size")?.value) || 12) * 2);
      const spacing = Number($("opt-spacing")?.value) || 1.5;
      const margins = getMarginValues();

      const paragraphs = content.split(/\r?\n/).map(line => {
        if (!line.trim()) return "<w:p/>";

        return `
          <w:p>
            <w:pPr>
              <w:spacing
                w:line="${Math.round(spacing * 240)}"
                w:lineRule="auto"/>
            </w:pPr>
            <w:r>
              <w:rPr>
                <w:rFonts
                  w:ascii="${xmlEscape(font)}"
                  w:hAnsi="${xmlEscape(font)}"/>
                <w:sz w:val="${size}"/>
                <w:szCs w:val="${size}"/>
              </w:rPr>
              <w:t xml:space="preserve">${xmlEscape(line)}</w:t>
            </w:r>
          </w:p>
        `;
      }).join("");

      const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${paragraphs}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar
        w:top="${cmToTwips(margins.top)}"
        w:right="${cmToTwips(margins.right)}"
        w:bottom="${cmToTwips(margins.bottom)}"
        w:left="${cmToTwips(margins.left)}"
        w:header="720"
        w:footer="720"
        w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

      const zip = new JSZip();

      zip.file("[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override
    PartName="/word/document.xml"
    ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`);

      zip.folder("_rels").file(".rels", `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship
    Id="rId1"
    Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument"
    Target="word/document.xml"/>
</Relationships>`);

      zip.folder("word").file("document.xml", documentXml);

      const blob = await zip.generateAsync({
        type: "blob",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `${selected.id}.docx`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1500);

      button.textContent = "¡Documento descargado!";

    } catch (error) {
      console.error("Error al generar Word:", error);
      alert("No se pudo generar el documento. Verifica que JSZip esté cargado.");
    }

    setTimeout(() => {
      button.innerHTML = originalText;
    }, 2200);
  });
}


/* 18. ESTADÍSTICAS */

if ($("s1")) $("s1").textContent = templates.length;
if ($("s2")) $("s2").textContent = categories.length - 1;


/* 19. INICIALIZACIÓN */

function initializeForma() {
  prepareFormattingControls();
  renderFilters();
  renderCards();
  renderStrip();
  renderEditor();

  console.log("FORMA. se ha iniciado correctamente.");
}

initializeForma();
