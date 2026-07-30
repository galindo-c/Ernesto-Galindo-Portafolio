/**
 * datos.js
 * -----------------------------------------------------------------
 * Toda la información editable del portafolio vive aquí.
 * Cambia estos valores por los tuyos: el resto del sitio (index,
 * proyectos, ficha de proyecto, sobre-mí, contacto) se genera solo
 * a partir de este archivo, así que no necesitas tocar el HTML para
 * actualizar contenido.
 *
 * CÓMO AGREGAR UN PROYECTO NUEVO
 * -----------------------------------------------------------------
 * Copia uno de los objetos del arreglo `proyectos`, cámbiale el
 * `slug` (único, sin espacios, se usa en la URL: proyecto.html?p=tu-slug)
 * y llena los campos. Todo lo demás se genera solo:
 *  - En Inicio y Proyectos aparece como tarjeta con vista previa.
 *  - Al hacer clic entra a su propia página con proceso, capturas
 *    y los enlaces que hayas llenado.
 *
 * CAMPOS OPCIONALES (déjalos como cadena vacía "" o arreglo [] si no aplican):
 *  - imagenes: capturas de pantalla o mockups. Si lo dejas vacío se
 *    muestra un marcador de posición, no se rompe nada.
 *  - enlaces.sitio: URL pública (típico en WordPress, Drupal, sitios web).
 *  - enlaces.repo: repositorio de código (GitHub, GitLab...).
 *  - enlaces.descarga: APK, IPA, .zip, o liga a Play Store / App Store
 *    (típico en apps Android/iOS que no tienen "sitio" para visitar).
 *  - resultado: una línea de impacto/resultado, si aplica.
 * -----------------------------------------------------------------
 */

const SITE_DATA = {

  perfil: {
    nombre: "Ernesto Galindo",
    rol: "Desarrollador · Constructor de herramientas",
    tagline: "Diseño y construyo herramientas, documentación y sitios que la gente realmente usa.",
    ubicacion: "Cuernavaca, México",
    disponibilidad: "Disponible para proyectos freelance",
    email: "galindo.ernesto@outlook.com"
  },

  hechosHero: [
    { etiqueta: "Con base en", valor: "Cuernavaca, México" },
    { etiqueta: "Enfoque",     valor: "Herramientas & documentación técnica" },
    { etiqueta: "Stack",       valor: "JavaScript · Python" },
    { etiqueta: "Estado",      valor: "Disponible para proyectos" }
  ],

  bio: [
    "Construyo herramientas, sitios y documentación técnica con atención al detalle: desde manuales de referencia interactivos hasta utilidades de escritorio para flujos de trabajo específicos.",
    "Me interesa particularmente el diseño de sistemas —de datos, de interfaz, de contenido— que se mantengan claros y fáciles de extender con el tiempo, no solo el resultado visual inmediato.",
    "Trabajo con distintas plataformas según lo que pida el proyecto: sitios a medida en HTML/CSS/JS, WordPress y Drupal para gestión de contenido, y apps móviles cuando el problema vive mejor en un dispositivo."
  ],

  skills: ["HTML", "CSS", "JavaScript", "React", "Python", "WordPress", "Drupal", "Android", "Linux", "Documentación técnica"],

  colofon: [
    { etiqueta: "Ubicación", valor: "Ciudad, México" },
    { etiqueta: "Disponibilidad", valor: "Proyectos freelance" },
    { etiqueta: "Idiomas", valor: "Español, Inglés" },
    { etiqueta: "Formato preferido", valor: "Remoto" }
  ],

  redes: [
    { etiqueta: "Correo", valor: "galindo.ernesto@outlook.com", href: "mailto:galindo.ernesto@outlook.com" },
    { etiqueta: "GitHub", valor: "github.com/galindo-c", href: "https://github.com/galindo-c" },
    { etiqueta: "LinkedIn", valor: "linkedin.com/in/hernández-galindo-ernesto-zc/", href: "https://linkedin.com/in/hernández-galindo-ernesto-zc/" }
  ],

  // Tarjetas fijas que acompañan el formulario en la página de Contacto
  infoContacto: [
    { etiqueta: "Tiempo de respuesta", texto: "Normalmente en 24–48 horas hábiles." },
    { etiqueta: "¿Sobre qué escribirme?", texto: "Proyectos nuevos, dudas técnicas, colaboraciones o revisiones de algo que ya construí." }
  ],

  proyectos: [
    {
      slug: "manual-interactivo",
      indice: "01",
      titulo: "Manual interactivo de referencia",
      plataforma: "Web",
      resumen: "Guía de referencia autocontenida en HTML con búsqueda en tiempo real, navegación fija y ejemplos de código resaltados.",
      descripcion: [
        "Manual de referencia pensado para consultarse rápido: todo el contenido vive en un solo archivo HTML autocontenido, sin dependencias externas ni backend.",
        "El reto principal fue la organización de la información: una barra lateral fija, búsqueda en tiempo real y anclas por sección para que cualquier tema se encuentre en segundos."
      ],
      rol: "Diseño y desarrollo",
      anio: "2026",
      estado: "En producción",
      duracion: "3 semanas",
      stack: ["HTML", "CSS", "JavaScript"],
      proceso: [
        { titulo: "Estructura de contenido", texto: "Se organizó el temario completo en secciones y subsecciones antes de escribir una sola línea de código, para que la navegación reflejara cómo se busca la información en la práctica." },
        { titulo: "Interfaz y navegación", texto: "Sidebar fija con búsqueda en tiempo real, resaltado de sintaxis y botones de copiar código, siguiendo un tema oscuro consistente." },
        { titulo: "Pruebas de uso", texto: "Se probó la velocidad de búsqueda y la navegación por teclado antes de dar el proyecto por terminado." }
      ],
      imagenes: [],
      resultado: "",
      enlaces: { sitio: "", repo: "", descarga: "" }
    },
    {
      slug: "gestor-inicio-linux",
      indice: "02",
      titulo: "Gestor de aplicaciones de inicio",
      plataforma: "Escritorio · Linux",
      resumen: "Utilidad de escritorio para gestionar aplicaciones que arrancan con el sistema, con prototipo visual y versión funcional en Python.",
      descripcion: [
        "Herramienta para administrar qué aplicaciones arrancan junto con el sistema en Linux, partiendo de un prototipo visual y terminando en una versión funcional que lee y escribe archivos reales de autoarranque (.desktop).",
        "Se construyó primero una interfaz de referencia para validar el flujo, y después la lógica real en Python con Tkinter."
      ],
      rol: "Diseño y desarrollo",
      anio: "2026",
      estado: "Completado",
      duracion: "2 semanas",
      stack: ["Python", "Tkinter", "Linux"],
      proceso: [
        { titulo: "Prototipo visual", texto: "Interfaz de referencia en React con datos de ejemplo, para definir la estética y el flujo antes de tocar el sistema de archivos real." },
        { titulo: "Lógica del sistema", texto: "Lectura y escritura de archivos .desktop de autoarranque, con validaciones para no dejar el sistema en un estado inconsistente." },
        { titulo: "Empaquetado", texto: "Script listo para ejecutarse directamente, sin instalación adicional." }
      ],
      imagenes: [],
      resultado: "",
      enlaces: { sitio: "", repo: "", descarga: "" }
    },
    {
      slug: "sitio-tema-claro-oscuro",
      indice: "03",
      titulo: "Sitio multi-página con tema claro/oscuro",
      plataforma: "Web",
      resumen: "Sitio estático data-driven, con toggle de tema persistente y componentes de descarga con vista previa en línea.",
      descripcion: [
        "Sitio de varias páginas construido sin backend ni framework: todo el contenido se controla desde un único archivo de datos, y el resto de las páginas se generan a partir de ahí.",
        "Incluye tarjetas de descarga con múltiples acciones (vista previa en línea, PDF, descarga directa) y un cambio de tema claro/oscuro persistente entre visitas."
      ],
      rol: "Diseño y desarrollo",
      anio: "2026",
      estado: "En desarrollo",
      duracion: "En curso",
      stack: ["JavaScript", "CSS", "Vercel"],
      proceso: [
        { titulo: "Arquitectura de datos", texto: "Un solo archivo de configuración controla el contenido de todas las páginas, para editar sin tocar HTML." },
        { titulo: "Sistema de tema", texto: "Variables CSS para claro/oscuro con preferencia guardada y detección del tema del sistema." },
        { titulo: "Despliegue", texto: "Publicado en Vercel directamente desde el repositorio, sin paso de build." }
      ],
      imagenes: [],
      resultado: "",
      enlaces: { sitio: "", repo: "", descarga: "" }
    },
    {
      slug: "app-android-ejemplo",
      indice: "04",
      titulo: "Proyecto de ejemplo (Android)",
      plataforma: "Android",
      resumen: "Describe aquí en una o dos líneas qué hace la app y qué problema resuelve.",
      descripcion: [
        "Describe aquí con más detalle qué hace la aplicación, para quién es y por qué se tomaron ciertas decisiones de producto."
      ],
      rol: "Desarrollo",
      anio: "2025",
      estado: "Archivado",
      duracion: "",
      stack: ["Kotlin", "Android Studio"],
      proceso: [
        { titulo: "Planeación", texto: "Describe brevemente cómo se definió el alcance." },
        { titulo: "Desarrollo", texto: "Describe brevemente cómo se construyó." },
        { titulo: "Publicación", texto: "Describe brevemente cómo se distribuyó (Play Store, APK directo, etc.)." }
      ],
      imagenes: [],
      resultado: "",
      enlaces: { sitio: "", repo: "", descarga: "" }
    }
  ]
};