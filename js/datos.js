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

  // EJEMPLO COMPLETO — usa este nivel de detalle como plantilla al llenar
  // tus demás proyectos (los otros 3 siguen como placeholders simples).
  proyectos: [
      {
    slug: "Tesor Cahe-ecommerce",
    indice: "01",
    titulo: "Luxegis — Joyería en línea",
    plataforma: "Web",
    resumen: "Sitio web de comercio electrónico para joyería fina, con catálogo visual, secciones de contacto y presentación de marca, diseñado con una estética elegante y minimalista.",
    descripcion: [
      "Proyecto de diseño y desarrollo de un e‑commerce enfocado en joyería de lujo. Incluye páginas de inicio, productos, contacto y acerca de, todas con un estilo coherente y refinado.",
      "El reto fue transmitir exclusividad y confianza: se trabajó con una paleta neutra (beige, blanco y dorado), tipografía elegante y fotografías de alta calidad para resaltar cada pieza.",
      "La arquitectura se pensó para ser clara y accesible: navegación sencilla, formularios de contacto funcionales y secciones informativas que refuerzan la identidad de la marca."
    ],
    rol: "Diseño y desarrollo web",
    anio: "2025",
    estado: "En producción",
    duracion: "3–4 semanas",
    stack: ["HTML", "CSS", "JavaScript", "Wordpress"],
    proceso: [
      { titulo: "Investigación y alcance", texto: "Se definió la identidad visual y el flujo de usuario para un e‑commerce de joyería." },
      { titulo: "Arquitectura de la información", texto: "Se organizaron las secciones clave: inicio, productos, contacto y acerca de." },
      { titulo: "Sistema visual", texto: "Paleta neutra, tipografía elegante y fotografías de producto en alta resolución." },
      { titulo: "Pruebas de uso", texto: "Se verificó la navegación en distintos dispositivos y la claridad de los formularios de contacto." }
    ],
    imagenes: [
      "img/tesor/home1.png",
      "img/tesor/home2.png",
      "img/tesor/productos.png",
      "img/tesor/productos2.png",
      "img/tesor/contacto.png",
      "img/tesor/contacto2.png",
      "img/tesor/acercade.png",
      "img/tesor/acercade2.png"
    ],
    resultado: "Un sitio web funcional y atractivo que transmite exclusividad y confianza, con un catálogo visual y secciones claras para reforzar la identidad de la marca.",
  },

    {
      slug: "manual-interactivo",
      indice: "02",
      titulo: "Manual interactivo de HTML",
      plataforma: "Web",
      resumen: "Manual de referencia autocontenido sobre HTML —tags, semántica, DOM, accesibilidad y SEO— con búsqueda en tiempo real y ejemplos de código listos para copiar.",
      descripcion: [
        "Primer volumen de una serie de manuales de referencia técnica, pensado para consultarse mientras se trabaja: cubre etiquetas, semántica, el DOM, accesibilidad y SEO en un solo archivo HTML autocontenido, sin backend ni dependencias externas que puedan romperse con el tiempo.",
        "El reto no era el contenido en sí, sino la cantidad: organizar un temario extenso sin que se sintiera como un muro de texto. La solución fue tratarlo como una herramienta de consulta, no como un artículo —sidebar fija con jerarquía clara, búsqueda en tiempo real y anclas por sección, para que cualquier tema se encuentre en segundos y no haciendo scroll.",
        "También sirvió como banco de pruebas: el sistema de diseño (tema oscuro, tipografía, resaltado de sintaxis, botón de copiar código) se construyó pensando en reutilizarse en los siguientes volúmenes de la serie."
      ],
      rol: "Diseño y desarrollo",
      anio: "2025",
      estado: "En producción",
      duracion: "3–4 semanas",
      stack: ["HTML", "CSS", "JavaScript"],
      proceso: [
        { titulo: "Investigación y alcance", texto: "Se definió el temario completo —tags, semántica, DOM, accesibilidad, SEO— antes de escribir una sola línea de código, para no reestructurar a medio camino." },
        { titulo: "Arquitectura de la información", texto: "El contenido se organizó en secciones y subsecciones que reflejan cómo se busca la información en la práctica, no cómo está ordenada la especificación oficial." },
        { titulo: "Sistema visual y de código", texto: "Tema oscuro, sidebar fija, resaltado de sintaxis y copiado de código con un clic, con un sistema de componentes pensado para reutilizarse en los siguientes manuales de la serie." },
        { titulo: "Pruebas de uso", texto: "Se probó la velocidad de búsqueda con el contenido completo cargado, la navegación por teclado y el comportamiento en pantallas pequeñas antes de darlo por terminado." }
      ],
      imagenes: [],
      resultado: "Primero de una serie de tres manuales (HTML, CSS y WordPress) que comparten el mismo sistema de diseño y de búsqueda, lo que redujo considerablemente el tiempo de construcción de los siguientes dos volúmenes.",
      enlaces: { sitio: "", repo: "", descarga: "" }
    },
    {
      slug: "gestor-inicio-linux",
      indice: "03",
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
      indice: "04",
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
      indice: "05",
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