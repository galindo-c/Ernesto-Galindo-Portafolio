/* ==========================================================================
   main.js — comportamiento compartido entre todas las páginas
   ========================================================================== */

/* ---------- Tema claro / oscuro ---------- */
(function initTheme(){
  function getStoredTheme(){
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function storeTheme(value){
    try { localStorage.setItem('theme', value); } catch (e) { /* almacenamiento no disponible, se ignora */ }
  }
  function applyTheme(theme){
    document.documentElement.setAttribute('data-theme', theme);
  }

  const stored = getStoredTheme();
  const preferred = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(preferred);

  document.addEventListener('DOMContentLoaded', function(){
    const toggle = document.querySelector('[data-theme-toggle]');
    if (!toggle) return;
    toggle.addEventListener('click', function(){
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      storeTheme(next);
    });
  });
})();

/* ---------- Menú móvil ---------- */
document.addEventListener('DOMContentLoaded', function(){
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const menuClose = document.querySelector('[data-menu-close]');
  if (!menuToggle || !mobileMenu) return;

  function openMenu(){
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu(){
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  menuToggle.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  mobileMenu.querySelectorAll('a').forEach(function(link){
    link.addEventListener('click', closeMenu);
  });
});

/* ---------- Revelado al hacer scroll ---------- */
document.addEventListener('DOMContentLoaded', function(){
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)){
    targets.forEach(function(el){ el.classList.add('is-visible'); });
    return;
  }

  const observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(function(el){ observer.observe(el); });
});

/* ---------- Año actual en el footer ---------- */
document.addEventListener('DOMContentLoaded', function(){
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* ---------- Render: contenido dinámico desde datos.js ---------- */
document.addEventListener('DOMContentLoaded', function(){
  if (typeof SITE_DATA === 'undefined') return;
  const d = SITE_DATA;

  // Marca / nav brand
  document.querySelectorAll('[data-bind="nombre"]').forEach(function(el){ el.textContent = d.perfil.nombre; });
  document.querySelectorAll('[data-bind="rol"]').forEach(function(el){ el.textContent = d.perfil.rol; });
  document.querySelectorAll('[data-bind="tagline"]').forEach(function(el){ el.textContent = d.perfil.tagline; });
  document.querySelectorAll('[data-bind="email"]').forEach(function(el){
    el.textContent = d.perfil.email;
    if (el.tagName === 'A') el.href = 'mailto:' + d.perfil.email;
  });

  // Hechos del hero (Inicio)
  const heroMeta = document.querySelector('[data-hero-meta]');
  if (heroMeta){
    heroMeta.innerHTML = d.hechosHero.map(function(h){
      return '<div><dt>' + h.etiqueta + '</dt><dd>' + h.valor + '</dd></div>';
    }).join('');
  }

  // Proyectos destacados en Inicio (primeros 3)
  const featured = document.querySelector('[data-featured-projects]');
  if (featured){
    featured.innerHTML = d.proyectos.slice(0, 3).map(renderProjectCard).join('');
  }

  // Grid completo en Proyectos
  const allProjects = document.querySelector('[data-all-projects]');
  if (allProjects){
    allProjects.innerHTML = d.proyectos.map(renderProjectCard).join('');
  }

  // Bio en Sobre mí
  const bio = document.querySelector('[data-bio]');
  if (bio){
    bio.innerHTML = d.bio.map(function(p){ return '<p>' + p + '</p>'; }).join('');
  }

  // Skills
  const skills = document.querySelector('[data-skills]');
  if (skills){
    skills.innerHTML = d.skills.map(function(s){ return '<span class="tag">' + s + '</span>'; }).join('');
  }

  // Colofón (ficha de datos en Sobre mí)
  const colophon = document.querySelector('[data-colophon]');
  if (colophon){
    colophon.innerHTML = d.colofon.map(function(c){
      return '<div class="colophon-row"><dt>' + c.etiqueta + '</dt><dd>' + c.valor + '</dd></div>';
    }).join('');
  }

  // Redes / contacto
  const contactGrid = document.querySelector('[data-contact-grid]');
  if (contactGrid){
    contactGrid.innerHTML = d.redes.map(function(r){
      return '<div class="contact-cell"><span class="eyebrow">' + r.etiqueta + '</span><a href="' + r.href + '">' + r.valor + '</a></div>';
    }).join('');
  }

  function renderProjectCard(p){
    return (
      '<article class="project-card reveal">' +
        '<div class="project-card-head"><span>' + p.indice + '</span><span>' + p.anio + ' · ' + p.estado + '</span></div>' +
        '<h3>' + p.titulo + '</h3>' +
        '<p>' + p.resumen + '</p>' +
        '<div class="project-card-tags">' + p.stack.map(function(s){ return '<span class="tag">' + s + '</span>'; }).join('') + '</div>' +
        '<a class="project-card-link" href="' + p.enlace + '">Ver proyecto ' +
          '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12L12 4M12 4H6M12 4V10"/></svg>' +
        '</a>' +
      '</article>'
    );
  }

  // Re-aplicar reveal a tarjetas insertadas dinámicamente
  const dynamicReveals = document.querySelectorAll('.project-card.reveal');
  if (dynamicReveals.length){
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)){
      dynamicReveals.forEach(function(el){ el.classList.add('is-visible'); });
    } else {
      const obs = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if (entry.isIntersecting){ entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
      dynamicReveals.forEach(function(el){ obs.observe(el); });
    }
  }
});
