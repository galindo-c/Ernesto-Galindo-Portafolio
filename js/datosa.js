/**
 * datos.js
 * -----------------------------------------------------------------
 * Toda la información editable del portafolio vive aquí.
 * Cambia estos valores por los tuyos: el resto del sitio (index,
 * proyectos, sobre-mí, contacto) se genera solo a partir de este
 * archivo, así que no necesitas tocar el HTML para actualizar
 * contenido.
 * -----------------------------------------------------------------
 */

const SITE_DATA = {

  perfil: {
    nombre: "Ernesto Galindo",
    rol: "Desarrollador · Constructor de herramientas",
    tagline: "Diseño y construyo herramientas, documentación y sitios que la gente realmente usa.",
    ubicacion: "Ciudad, México",
    disponibilidad: "Disponible para proyectos freelance",
    email: "galindo.ernesto@outlook.com"
  },

  // Se muestran como ficha de datos debajo del hero de Inicio
  hechosHero: [
    { etiqueta: "Con base en", valor: "Ciudad, País" },
    { etiqueta: "Enfoque",     valor: "Herramientas & documentación técnica" },
    { etiqueta: "Stack",       valor: "JavaScript · Python" },
    { etiqueta: "Estado",      valor: "Disponible para proyectos" }
  ],

  bio: [
    "Construyo herramientas, sitios y documentación técnica con atención al detalle: desde manuales de referencia interactivos hasta utilidades de escritorio para flujos de trabajo específicos.",
    "Me interesa particularmente el diseño de sistemas —de datos, de interfaz, de contenido— que se mantengan claros y fáciles de extender con el tiempo, no solo el resultado visual inmediato.",
    "Trabajo principalmente con HTML, CSS y JavaScript para interfaces, y con Python cuando el proyecto necesita lógica del lado del sistema o automatización."
  ],

  skills: ["HTML", "CSS", "JavaScript", "React", "Python", "Linux", "Diseño de sistemas", "Documentación técnica"],

  colofon: [
    { etiqueta: "Ubicación", valor: "Ciudad, País" },
    { etiqueta: "Disponibilidad", valor: "Proyectos freelance" },
    { etiqueta: "Idiomas", valor: "Español, Inglés" },
    { etiqueta: "Formato preferido", valor: "Remoto" }
  ],

  redes: [
    { etiqueta: "Correo", valor: "galindo.ernesto@outlook.com", href: "mailto:galindo.ernesto@outlook.com" },
    { etiqueta: "GitHub", valor: "github.com/galindo-c", href: "https://github.com/galindo-c" },
    { etiqueta: "LinkedIn", valor: "linkedin.com/in/hernández-galindo-ernesto-zc/", href: "https://linkedin.com/in/hernández-galindo-ernesto-zc/" }
  ],

  proyectos: [
    {
      indice: "01",
      titulo: "Manual interactivo de referencia",
      resumen: "Guía de referencia autocontenida en HTML con búsqueda en tiempo real, navegación fija y ejemplos de código resaltados.",
      stack: ["HTML", "CSS", "JavaScript"],
      anio: "2026",
      estado: "En producción",
      enlace: "#"
    },
    {
      indice: "02",
      titulo: "Gestor de aplicaciones de inicio",
      resumen: "Utilidad de escritorio para gestionar aplicaciones que arrancan con el sistema, con prototipo visual y versión funcional en Python.",
      stack: ["Python", "Tkinter", "Linux"],
      anio: "2026",
      estado: "Completado",
      enlace: "#"
    },
    {
      indice: "03",
      titulo: "Sitio multi-página con tema claro/oscuro",
      resumen: "Sitio estático data-driven, con toggle de tema persistente y componentes de descarga con vista previa en línea.",
      stack: ["JavaScript", "CSS", "Vercel"],
      anio: "2026",
      estado: "En desarrollo",
      enlace: "#"
    },
    {
      indice: "04",
      titulo: "Proyecto de ejemplo",
      resumen: "Describe aquí en una o dos líneas qué hace el proyecto y qué problema resuelve.",
      stack: ["Stack", "Aquí"],
      anio: "2025",
      estado: "Archivado",
      enlace: "#"
    }
  ]
};
