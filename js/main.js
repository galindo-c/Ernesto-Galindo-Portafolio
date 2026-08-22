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

/* ---------- Revelado al hacer scroll (reutilizable) ---------- */
function setupReveal(elements){
  if (!elements || !elements.length) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)){
    elements.forEach(function(el){ el.classList.add('is-visible'); });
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
  elements.forEach(function(el){ observer.observe(el); });
}

/* ---------- Imágenes de proyecto: aceptan "ruta.png" o {src, alt} ---------- */
function imgSrc(img){
  return (typeof img === 'string') ? img : (img && img.src) || '';
}
function imgAlt(img, fallback){
  return (typeof img === 'string') ? fallback : (img && img.alt) || fallback;
}

/* ---------- Lightbox de galería ---------- */
function setupLightbox(imagenes, fallbackAlt){
  let box = document.querySelector('[data-lightbox]');
  if (!box){
    box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('data-lightbox', '');
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML =
      '<button class="lightbox-close" data-lightbox-close aria-label="Cerrar">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
      '</button>' +
      '<button class="lightbox-nav lightbox-prev" data-lightbox-prev aria-label="Anterior">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 4L7 12l8 8"/></svg>' +
      '</button>' +
      '<div class="lightbox-stage" data-lightbox-stage>' +
        '<img class="lightbox-img" data-lightbox-img alt="">' +
      '</div>' +
      '<button class="lightbox-nav lightbox-next" data-lightbox-next aria-label="Siguiente">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 4l8 8-8 8"/></svg>' +
      '</button>' +
      '<div class="lightbox-footer"><span class="mono" data-lightbox-counter></span></div>';
    document.body.appendChild(box);
  }

  const img = box.querySelector('[data-lightbox-img]');
  const counter = box.querySelector('[data-lightbox-counter]');
  const stage = box.querySelector('[data-lightbox-stage]');
  let current = 0;
  let lastFocused = null;

  function pad(n){ return String(n).length < 2 ? '0' + n : String(n); }

  function render(i){
    current = (i + imagenes.length) % imagenes.length;
    img.classList.remove('is-visible');
    window.setTimeout(function(){
      img.onload = function(){ img.classList.add('is-visible'); };
      img.src = imgSrc(imagenes[current]);
      img.alt = imgAlt(imagenes[current], fallbackAlt);
    }, 120);
    if (counter) counter.textContent = pad(current + 1) + ' / ' + pad(imagenes.length);
  }

  function open(i, trigger){
    lastFocused = trigger || document.activeElement;
    render(i);
    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    box.querySelector('[data-lightbox-close]').focus();
  }

  function close(){
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  box.querySelector('[data-lightbox-close]').onclick = close;
  box.querySelector('[data-lightbox-prev]').onclick = function(){ render(current - 1); };
  box.querySelector('[data-lightbox-next]').onclick = function(){ render(current + 1); };
  box.onclick = function(e){ if (e.target === box) close(); };

  document.addEventListener('keydown', function(e){
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') render(current - 1);
    if (e.key === 'ArrowRight') render(current + 1);
  });

  let touchStartX = null;
  stage.addEventListener('touchstart', function(e){ touchStartX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function(e){
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) render(current + (delta < 0 ? 1 : -1));
    touchStartX = null;
  }, { passive: true });

  document.querySelectorAll('[data-lightbox-trigger]').forEach(function(el){
    el.addEventListener('click', function(){ open(parseInt(el.getAttribute('data-index'), 10) || 0, el); });
    el.addEventListener('keydown', function(e){
      if (e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        open(parseInt(el.getAttribute('data-index'), 10) || 0, el);
      }
    });
  });
}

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

/* ---------- Revelado al hacer scroll: elementos presentes al cargar ---------- */
document.addEventListener('DOMContentLoaded', function(){
  setupReveal(Array.prototype.slice.call(document.querySelectorAll('.reveal')));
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
    const thumb = (p.imagenes && p.imagenes.length)
      ? '<img src="' + imgSrc(p.imagenes[0]) + '" alt="' + imgAlt(p.imagenes[0], p.titulo) + '" loading="lazy">'
      : '<span class="thumb-placeholder">' + p.indice + '</span>';
    return (
      '<a class="project-card reveal" href="proyecto.html?p=' + p.slug + '">' +
        '<div class="project-thumb">' + thumb + '<span class="thumb-platform">' + p.plataforma + '</span></div>' +
        '<div class="project-card-body">' +
          '<div class="project-card-head"><span>' + p.indice + '</span><span>' + p.anio + ' · ' + p.estado + '</span></div>' +
          '<h3>' + p.titulo + '</h3>' +
          '<p>' + p.resumen + '</p>' +
          '<div class="project-card-tags">' + p.stack.map(function(s){ return '<span class="tag">' + s + '</span>'; }).join('') + '</div>' +
          '<span class="project-card-link">Ver proyecto ' +
            '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12L12 4M12 4H6M12 4V10"/></svg>' +
          '</span>' +
        '</div>' +
      '</a>'
    );
  }

  // Re-aplicar reveal a tarjetas de proyecto insertadas dinámicamente
  setupReveal(Array.prototype.slice.call(document.querySelectorAll('.project-card.reveal')));
});

/* ---------- Render: ficha individual de proyecto (proyecto.html) ---------- */
document.addEventListener('DOMContentLoaded', function(){
  const detail = document.querySelector('[data-project-detail]');
  if (!detail || typeof SITE_DATA === 'undefined') return;

  const slug = new URLSearchParams(window.location.search).get('p');
  const proyectos = SITE_DATA.proyectos;
  const index = proyectos.findIndex(function(item){ return item.slug === slug; });
  const p = index > -1 ? proyectos[index] : null;
  const notFound = document.querySelector('[data-project-not-found]');

  if (!p){
    detail.style.display = 'none';
    if (notFound) notFound.style.display = '';
    return;
  }
  if (notFound) notFound.style.display = 'none';
  detail.style.display = '';

  document.title = p.titulo + ' — ' + SITE_DATA.perfil.nombre;
  const gutter = document.querySelector('.gutter');
  if (gutter) gutter.setAttribute('data-label', p.titulo);

  setText('[data-detail-eyebrow]', p.plataforma);
  setText('[data-detail-title]', p.titulo);
  setText('[data-detail-summary]', p.resumen);

  const meta = document.querySelector('[data-detail-meta]');
  if (meta){
    const items = [
      { label: 'Rol', value: p.rol },
      { label: 'Plataforma', value: p.plataforma },
      { label: 'Año', value: p.anio },
      { label: 'Estado', value: p.estado }
    ];
    if (p.duracion) items.push({ label: 'Duración', value: p.duracion });
    meta.innerHTML = items.map(function(i){
      return '<div>' + i.label + '<strong>' + i.value + '</strong></div>';
    }).join('');
  }

  const actions = document.querySelector('[data-detail-actions]');
  if (actions){
    const links = [];
    if (p.enlaces && p.enlaces.sitio) links.push('<a class="btn btn-accent" href="' + p.enlaces.sitio + '" target="_blank" rel="noopener">Visitar sitio</a>');
    if (p.enlaces && p.enlaces.descarga) links.push('<a class="btn btn-accent" href="' + p.enlaces.descarga + '" target="_blank" rel="noopener">Descargar</a>');
    if (p.enlaces && p.enlaces.repo) links.push('<a class="btn btn-ghost" href="' + p.enlaces.repo + '" target="_blank" rel="noopener">Ver repositorio</a>');
    actions.innerHTML = links.join('');
  }

  const body = document.querySelector('[data-detail-body]');
  if (body){
    body.innerHTML = p.descripcion.map(function(t){ return '<p>' + t + '</p>'; }).join('');
  }

  const gallery = document.querySelector('[data-detail-gallery]');
  if (gallery){
    if (p.imagenes && p.imagenes.length){
      gallery.innerHTML = p.imagenes.map(function(img, i){
        return (
          '<div class="gallery-item" data-lightbox-trigger data-index="' + i + '" tabindex="0" role="button" aria-label="Ampliar captura ' + (i + 1) + '">' +
            '<img src="' + imgSrc(img) + '" alt="' + imgAlt(img, p.titulo) + '" loading="lazy">' +
            '<span class="expand-icon" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2H2v4M10 2h4v4M6 14H2v-4M10 14h4v-4"/></svg></span>' +
          '</div>'
        );
      }).join('');
      gallery.className = 'gallery';
      setupLightbox(p.imagenes, p.titulo);
    } else {
      gallery.innerHTML = 'Todavía no hay capturas para este proyecto. Agrégalas en <span class="mono">datos.js</span>, en el campo <span class="mono">imagenes</span>.';
      gallery.className = 'gallery-empty';
    }
  }

  const stack = document.querySelector('[data-detail-stack]');
  if (stack){
    stack.innerHTML = p.stack.map(function(s){ return '<span class="tag">' + s + '</span>'; }).join('');
  }

  const process = document.querySelector('[data-detail-process]');
  if (process){
    process.innerHTML = p.proceso.map(function(step, i){
      return (
        '<div class="process-item reveal">' +
          '<span class="process-num">0' + (i + 1) + '</span>' +
          '<div><h3>' + step.titulo + '</h3><p>' + step.texto + '</p></div>' +
        '</div>'
      );
    }).join('');
  }

  const resultWrap = document.querySelector('[data-detail-result-wrap]');
  const resultText = document.querySelector('[data-detail-result]');
  if (resultWrap && resultText){
    if (p.resultado){
      resultText.textContent = p.resultado;
      resultWrap.style.display = '';
    } else {
      resultWrap.style.display = 'none';
    }
  }

  const pagination = document.querySelector('[data-detail-pagination]');
  if (pagination){
    if (proyectos.length > 1){
      const prev = proyectos[(index - 1 + proyectos.length) % proyectos.length];
      const next = proyectos[(index + 1) % proyectos.length];
      pagination.innerHTML =
        '<a href="proyecto.html?p=' + prev.slug + '"><span class="dir">← Anterior</span><span class="title">' + prev.titulo + '</span></a>' +
        '<a class="next" href="proyecto.html?p=' + next.slug + '"><span class="dir">Siguiente →</span><span class="title">' + next.titulo + '</span></a>';
    } else {
      pagination.style.display = 'none';
    }
  }

  setupReveal(Array.prototype.slice.call(document.querySelectorAll('.process-item.reveal')));

  function setText(selector, value){
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
  }
});