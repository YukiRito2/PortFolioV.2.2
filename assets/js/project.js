AOS.init();

/*
 * Proyectos del portafolio.
 * Para añadir uno nuevo basta con agregar un objeto a este array:
 *   category: "web" | "apps" | "seguridad" | "python" | "juegos" | "inicios"
 *   image:    miniatura 16:10 en assets/images/project-page/
 *   demo:     enlace a la versión publicada ("" si no hay)
 *   repo:     enlace al repositorio ("" si es privado)
 *   featured: true para mostrarlo primero con la etiqueta "Destacado"
 */
const categories = {
  web: "Webs para negocios",
  apps: "Apps y e-commerce",
  seguridad: "Redes y ciberseguridad",
  python: "Automatización y Python",
  juegos: "Juegos y directos",
  inicios: "Primeros proyectos",
};

const projects = [
  // ── Webs para negocios ─────────────────────────────────────────────
  {
    title: "Ecuanet",
    category: "web",
    featured: true,
    image: "assets/images/project-page/ecuanet.jpg",
    description:
      "Landing premium para una empresa de limpieza en Andorra: servicios, galería de trabajos, casos de antes/después y contacto directo por WhatsApp. Disponible en español, catalán y francés.",
    tech: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    demo: "",
    repo: "https://github.com/YukiRito2/ecuanet",
  },
  {
    title: "Joggys Tours",
    category: "web",
    featured: true,
    image: "assets/images/project-page/joggys.jpg",
    description:
      "Web de una empresa de transporte turístico en Perú con catálogo de la flota, servicios, solicitud de cotización y soporte multidioma.",
    tech: ["React", "TypeScript", "Tailwind CSS", "i18next", "Framer Motion"],
    demo: "",
    repo: "https://github.com/YukiRito2/JoggysTours",
  },
  {
    title: "APTTUR",
    category: "web",
    featured: true,
    image: "assets/images/project-page/apttur.jpg",
    description:
      "Sitio institucional de la Asociación Peruana de Transporte Turístico: misión, flota asociada, marco legal, noticias y un backend propio con contador de visitas.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQLite"],
    demo: "",
    repo: "https://github.com/YukiRito2/APTTUR-WEB2",
  },
  {
    title: "Celina Estilo Que Une",
    category: "web",
    image: "assets/images/project-page/celina-bisuteria.jpg",
    description:
      "Catálogo online para una tienda de bisutería en La Seu d'Urgell. Cada producto abre WhatsApp con un mensaje listo para consultar disponibilidad. En español y catalán.",
    tech: ["React", "Vite", "Tailwind CSS"],
    demo: "https://celina-estilo-que-une.vercel.app",
    repo: "https://github.com/YukiRito2/CelinaEstiloQueUne",
  },
  {
    title: "Celina Studio",
    category: "web",
    image: "assets/images/project-page/celina-studio.jpg",
    description:
      "Web de una agencia de diseño y desarrollo web con un hero 3D interactivo (gema facetada en CSS 3D) y animaciones al hacer scroll.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    demo: "https://celina-studio-app.vercel.app",
    repo: "",
  },
  {
    title: "Cotizador de vuelos",
    category: "web",
    featured: true,
    image: "assets/images/project-page/cotizador.jpg",
    description:
      "Sistema interno de cotizaciones para una agencia de viajes: varios agentes crean, editan y exportan cotizaciones compartidas, con login y API propia.",
    tech: ["JavaScript", "Node.js", "Express", "PostgreSQL", "JWT"],
    demo: "https://celina-cotizador.netlify.app",
    repo: "https://github.com/YukiRito2/TarifaVuelos",
  },
  {
    title: "Formulario de envíos de dinero",
    category: "web",
    image: "assets/images/project-page/datos-envio.jpg",
    description:
      "Wizard de 5 pasos, pensado para el móvil, que recoge los datos de un envío de dinero y los manda redactados por WhatsApp. Multiidioma.",
    tech: ["React 19", "TypeScript", "Tailwind CSS", "Vite"],
    demo: "https://datosdeenvio.vercel.app",
    repo: "",
  },
  {
    title: "Facturación para carpintería",
    category: "web",
    image: "assets/images/project-page/carpinteria.jpg",
    description:
      "Aplicación de facturación a medida: clientes, albaranes que se convierten en facturas, tarifario, impresión de documentos, usuarios y registro de auditoría.",
    tech: ["TypeScript", "Fastify", "Vite", "Vitest"],
    demo: "",
    repo: "",
  },

  // ── Apps y e-commerce ──────────────────────────────────────────────
  {
    title: "Idoogo",
    category: "apps",
    image: "assets/images/project-page/idoogo.jpg",
    description:
      "Tienda online de tecnología con buscador, categorías, banners de campañas, métodos de pago y carrito.",
    tech: ["React", "TypeScript", "Tailwind CSS", "React Router"],
    demo: "",
    repo: "https://github.com/YukiRito2/idoogo",
  },
  {
    title: "Intranet empresarial",
    category: "apps",
    image: "assets/images/project-page/intranet.jpg",
    description:
      "Intranet con dashboard, gestión de documentos y proyectos, calendario, chat interno, equipos y analíticas.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    demo: "",
    repo: "https://github.com/YukiRito2/ProyectoFinal",
  },
  {
    title: "Sistema de ventas",
    category: "apps",
    image: "assets/images/project-page/sistema_ventas.jpg",
    description:
      "Sistema de gestión con ventas, compras, almacén, categorías, proveedores, usuarios y roles.",
    tech: ["PHP", "MySQL", "Bootstrap"],
    demo: "",
    repo: "https://github.com/YukiRito2/www.sistemadeventas.com",
  },
  {
    title: "Diseño web en Figma",
    category: "apps",
    image: "assets/images/project-page/Figma_01.jpg",
    description: "Prototipo de sitio web diseñado en Figma.",
    tech: ["Figma", "UI/UX"],
    demo: "https://www.figma.com/design/XtJTuCGN1JOr0qevYx3KNZ/Dise%C3%B1o-Web?m=auto&t=QH16zpZ4i9LDf6NE-1",
    repo: "",
  },
  {
    title: "E-commerce en Figma",
    category: "apps",
    image: "assets/images/project-page/Figma_02.jpg",
    description: "Diseño de una tienda online: home, catálogo y ficha de producto.",
    tech: ["Figma", "UI/UX"],
    demo: "https://www.figma.com/design/bEFTlDJhOnPjjOnBKKSG7R/E-commerce?m=auto&t=mFrc1u7UMggw3sBI-1",
    repo: "",
  },
  {
    title: "Plásticos M&A en Figma",
    category: "apps",
    image: "assets/images/project-page/Figma_03.jpg",
    description: "Diseño de la web corporativa de una empresa de plásticos.",
    tech: ["Figma", "UI/UX"],
    demo: "https://www.figma.com/design/4vXJ4rhdgOyfwyLDfMDNKm/Plasticos-M%26A?m=auto&t=q9GU6sXwTNkVjNif-1",
    repo: "",
  },

  // ── Redes y ciberseguridad ─────────────────────────────────────────
  {
    title: "Práctica de cabeceras",
    category: "seguridad",
    featured: true,
    image: "assets/images/project-page/cabeceras.jpg",
    description:
      "Herramienta para memorizar los campos de las cabeceras TCP, UDP, IPv4 y Ethernet rellenando diagramas proporcionales a los bits. Corrige al instante y acepta respuestas en catalán, castellano e inglés.",
    tech: ["HTML", "CSS", "JavaScript", "Redes"],
    demo: "https://yukirito2.github.io/cabeceras-redes/",
    repo: "https://github.com/YukiRito2/cabeceras-redes",
  },
  {
    title: "Examen OSI / TCP-IP",
    category: "seguridad",
    image: "assets/images/project-page/examen-osi.jpg",
    description:
      "Quiz con más de 50 preguntas sobre el modelo OSI, TCP/IP, TCP vs UDP, ARP, ICMP y encapsulación. Cada intento es distinto y explica cada respuesta.",
    tech: ["HTML", "CSS", "JavaScript", "Redes"],
    demo: "https://yukirito2.github.io/examen-osi-tcpip/",
    repo: "https://github.com/YukiRito2/examen-osi-tcpip",
  },
  {
    title: "Keylogger (prueba de concepto)",
    category: "seguridad",
    image: "assets/images/project-page/Keylogger.jpg",
    description:
      "Prueba de concepto educativa para entender cómo funciona el registro de pulsaciones y cómo se exfiltran datos a un webhook. Solo para entornos de prueba propios.",
    tech: ["Python", "pynput", "Webhooks"],
    demo: "",
    repo: "https://github.com/YukiRito2/KeyLoggerFile",
  },

  // ── Automatización y Python ────────────────────────────────────────
  {
    title: "OCR Screen Watcher",
    category: "python",
    featured: true,
    image: "assets/images/project-page/ocr-watcher.jpg",
    description:
      "Vigila una zona de la pantalla que marcas con el ratón, detecta con OCR un código que aparece de forma breve (por ejemplo, en un directo) y lo copia al portapapeles. Funciona en GNOME/Wayland sin permisos de administrador.",
    tech: ["Python", "Tesseract", "PipeWire", "GStreamer"],
    demo: "",
    repo: "https://github.com/YukiRito2/ocr-watcher",
  },
  {
    title: "Gestor de rutas y prompts",
    category: "python",
    image: "assets/images/project-page/ListarRutas.jpg",
    description:
      "App de escritorio que recorre la estructura de un proyecto (ignorando node_modules, .git, dist…), guarda un historial y genera un prompt con la estructura y dependencias para documentarlo.",
    tech: ["Python", "Tkinter", "PyInstaller"],
    demo: "",
    repo: "https://github.com/YukiRito2/ListarRutasArchivos",
  },
  {
    title: "Compresor de vídeos",
    category: "python",
    image: "assets/images/project-page/compresor.jpg",
    description:
      "Reduce el peso de un vídeo ajustando el bitrate para llegar a un tamaño objetivo. Admite .mp4, .mkv y otros formatos.",
    tech: ["Python", "MoviePy", "FFmpeg"],
    demo: "",
    repo: "https://github.com/YukiRito2/CompresorVideos",
  },
  {
    title: "Herramientas Python",
    category: "python",
    image: "assets/images/project-page/herramientas.jpg",
    description:
      "Colección de utilidades: generador de QR para WhatsApp, conversor de fotos RAW (.CR2) a JPG y un editor que clasifica fotos por calidad con IA.",
    tech: ["Python", "Pillow", "IA"],
    demo: "",
    repo: "",
  },
  {
    title: "WhatsApp Monitor",
    category: "python",
    image: "assets/images/project-page/whatsappMonitor.jpg",
    description:
      "Automatización con Selenium que registra cuándo un contacto aparece en línea en WhatsApp Web y calcula la duración de cada sesión.",
    tech: ["Python", "Selenium", "HTML"],
    demo: "",
    repo: "https://github.com/YukiRito2/WhatsAppMonitor",
  },

  // ── Juegos y directos ──────────────────────────────────────────────
  {
    title: "Carrera Arcade (TikTok Live → Roblox)",
    category: "juegos",
    featured: true,
    image: "assets/images/project-page/roblox-carreras.jpg",
    description:
      "Los espectadores de un directo de TikTok escriben su usuario de Roblox y su avatar corre una carrera de hasta 60 jugadores por 4 mundos, con cámara automática y buffs o sabotajes según los regalos.",
    tech: ["Roblox", "Luau", "Node.js", "Express", "WebSocket"],
    demo: "",
    repo: "",
  },
  {
    title: "Palacio de Hielo (TikTok Live → Roblox)",
    category: "juegos",
    image: "assets/images/project-page/roblox-pasarela.jpg",
    description:
      "Pasarela interactiva para directos: cada espectador que escribe su usuario hace una entrada con efectos y baila en el escenario; si está lleno, espera en las gradas por orden de llegada.",
    tech: ["Roblox", "Luau", "Node.js", "Express"],
    demo: "",
    repo: "",
  },
  {
    title: "Saltaportales",
    category: "juegos",
    image: "assets/images/project-page/roblox-obby.jpg",
    description:
      "Obby en kart por 4 mundos con rampas, saltos sobre lava, plataformas móviles, drift y portales. Modelos 3D propios hechos en Blender.",
    tech: ["Roblox", "Luau", "Rojo", "Blender"],
    demo: "",
    repo: "",
  },
  {
    title: "Neon Snake TOP",
    category: "juegos",
    image: "assets/images/project-page/neon-snake.jpg",
    description:
      "Snake neón para directos de TikTok que juega solo y llena el tablero. El público lo ayuda o lo sabotea con likes, follows y regalos vía TikFinity. Todo en un único archivo HTML.",
    tech: ["JavaScript", "Canvas", "TikFinity"],
    demo: "",
    repo: "https://github.com/YukiRito2/neon-snake-top",
  },

  // ── Primeros proyectos ─────────────────────────────────────────────
  {
    title: "Juego de memoria",
    category: "inicios",
    image: "assets/images/project-page/memorando.jpg",
    description: "Juego de memoria con cronómetro y reinicio.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://yukirito2.github.io/Memorando/",
    repo: "https://github.com/YukiRito2/Memorando",
  },
  {
    title: "Flores Amarillas",
    category: "inicios",
    image: "assets/images/project-page/flores.jpg",
    description: "Página animada con efectos de neón y flores dibujadas con CSS.",
    tech: ["HTML", "SCSS", "JavaScript"],
    demo: "https://yukirito2.github.io/FloresAmarilla/",
    repo: "https://github.com/YukiRito2/FloresAmarilla",
  },
  {
    title: "Calculadora",
    category: "inicios",
    image: "assets/images/project-page/calculadora.jpg",
    description: "Calculadora con interfaz propia.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "",
    repo: "https://github.com/YukiRito2/MiCalculadora",
  },
  {
    title: "Calculadora de IMC",
    category: "inicios",
    image: "assets/images/project-page/imc.jpg",
    description: "Calculadora de índice de masa corporal con un diseño temático.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "",
    repo: "https://github.com/YukiRito2/IMCParaPrincesas",
  },
  {
    title: "Lista de tareas",
    category: "inicios",
    image: "assets/images/project-page/lista-tareas.jpg",
    description: "To-do list para añadir y marcar las tareas del día.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "",
    repo: "https://github.com/YukiRito2/ListaTareas",
  },
  {
    title: "Login animado",
    category: "inicios",
    image: "assets/images/project-page/login.jpg",
    description: "Formulario de inicio de sesión con ilustración y contador de intentos.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "",
    repo: "https://github.com/YukiRito2/Login",
  },
  {
    title: "Mi primer portafolio",
    category: "inicios",
    image: "assets/images/project-page/Portfolio.jpg",
    description: "Primera versión de mi portafolio, con modo claro y oscuro.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://yukirito2.github.io/",
    repo: "https://github.com/YukiRito2/YukiRito2.github.io",
  },
];

/* ── Render ─────────────────────────────────────────────────────────── */

const projectcards = document.querySelector(".projectcards");
const filtersBox = document.querySelector(".project-filters");
const searchInput = document.querySelector("#projectSearch");
const emptyState = document.querySelector(".project-empty");
let activeCategory = "all";

const icons = {
  demo: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  code: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
  lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
};

const cardTemplate = (p) => {
  const links = [];
  if (p.demo) links.push(`<a class="pcard-btn pcard-btn--primary" href="${p.demo}" target="_blank" rel="noopener">${icons.demo} Ver demo</a>`);
  if (p.repo) links.push(`<a class="pcard-btn" href="${p.repo}" target="_blank" rel="noopener">${icons.code} Código</a>`);
  if (!p.repo) links.push(`<span class="pcard-private">${icons.lock} Repositorio privado</span>`);
  return `
    <article class="pcard" data-category="${p.category}" data-aos="fade-up" data-aos-duration="500">
      <div class="pcard-media">
        <img src="${p.image}" alt="Captura de ${p.title}" loading="lazy" width="960" height="600">
        <span class="pcard-cat">${categories[p.category]}</span>
        ${p.featured ? '<span class="pcard-featured">Destacado</span>' : ""}
      </div>
      <div class="pcard-body">
        <h3 class="pcard-title">${p.title}</h3>
        <p class="pcard-desc">${p.description}</p>
        <ul class="pcard-tech">${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>
        <div class="pcard-links">${links.join("")}</div>
      </div>
    </article>`;
};

const sorted = [...projects].sort((a, b) => Object.keys(categories).indexOf(a.category) - Object.keys(categories).indexOf(b.category) || (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

const showCards = () => {
  const q = (searchInput?.value || "").trim().toLowerCase();
  const visible = sorted.filter((p) => {
    const inCat = activeCategory === "all" || (activeCategory === "featured" ? p.featured : p.category === activeCategory);
    const text = `${p.title} ${p.description} ${p.tech.join(" ")}`.toLowerCase();
    return inCat && (!q || text.includes(q));
  });
  projectcards.innerHTML = visible.map(cardTemplate).join("");
  if (emptyState) emptyState.hidden = visible.length > 0;
  if (window.AOS) AOS.refreshHard();
};

const renderFilters = () => {
  const count = (c) => (c === "all" ? projects.length : c === "featured" ? projects.filter((p) => p.featured).length : projects.filter((p) => p.category === c).length);
  const entries = [["all", "Todos"], ["featured", "Destacados"], ...Object.entries(categories)];
  filtersBox.innerHTML = entries
    .map(([key, label]) => `<button type="button" class="pfilter${key === activeCategory ? " is-active" : ""}" data-filter="${key}" aria-pressed="${key === activeCategory}">${label} <span>${count(key)}</span></button>`)
    .join("");
};

document.addEventListener("DOMContentLoaded", () => {
  renderFilters();
  showCards();
  filtersBox.addEventListener("click", (e) => {
    const btn = e.target.closest(".pfilter");
    if (!btn) return;
    activeCategory = btn.dataset.filter;
    renderFilters();
    showCards();
  });
  if (searchInput) searchInput.addEventListener("input", showCards);
  const total = document.querySelector("#projectTotal");
  if (total) total.textContent = projects.length;
});
