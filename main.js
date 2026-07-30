/* nelson-dev — i18n + tipeo del hero + fallback de reveals.
   Sin JS la página queda completa en español. */

(function () {
  'use strict';

  /* ---------- i18n ---------- */

  var I18N = {
    es: {
      'skip': 'Saltar al contenido',
      'hero.role': 'Fullstack Lead · 10+ años construyendo productos',
      'hero.pitch': 'Microservicios, arquitecturas event-driven y equipos que entregan. Hoy lidero desarrollo AI-first con Claude Code, agentes y servidores MCP.',
      'hero.location': 'base: España · remote-friendly',
      'nav.about': 'sobre-mi',
      'nav.exp': 'experiencia',
      'nav.contact': 'contacto',
      'sr.about': 'Sobre mí',
      'sr.exp': 'Experiencia profesional',
      'sr.edu': 'Educación e idiomas',
      'sr.contact': 'Contacto',
      'about.p1': 'Ingeniero de Sistemas con más de 10 años desarrollando productos para fintech, e-commerce y redes sociales. He liderado equipos de backend y frontend, trabajando codo a codo con Arquitectura, QA, Producto y Negocio para convertir requerimientos complejos en software mantenible.',
      'about.p2': 'Los últimos años he liderado la adopción de un modelo de desarrollo AI-first: Claude Code, agentes especializados, skills reutilizables y servidores MCP, con controles de calidad de verdad: revisión humana, testing, CI/CD y principios SOLID y Clean Code.',
      'job1.role': 'Líder Fullstack', 'job1.dates': 'oct 2023 – jul 2026', 'job1.loc': 'Argentina (remoto)',
      'job1.b1': 'Lideré los equipos de backend y frontend de la plataforma y diseñé FluvipIA: un modelo de desarrollo AI-first con Claude Code, agentes especializados, skills y un servidor MCP propio.',
      'job1.b2': 'Integraciones con OpenAI y las APIs de Meta, TikTok, X y YouTube, con calidad respaldada por revisión humana, testing, CI/CD y principios SOLID.',
      'job2.role': 'Desarrollador Fullstack', 'job2.dates': 'dic 2025 – abr 2026', 'job2.loc': 'España',
      'job2.b1': 'Proyectos Jerarquías, LEM y FEM (equipo HMT) para banca: microservicios, microfrontends y comunicación orientada a eventos.',
      'job3.role': 'Desarrollador Fullstack', 'job3.dates': 'nov 2023 – mar 2024', 'job3.loc': 'Estados Unidos',
      'job3.b1': 'Migración del backend de e-commerce a Commercetools: microservicios de Product, Payment, Cart, Promotion y Shipping sobre API Gateway y Event Bus.',
      'job4.role': 'Desarrollador Backend', 'job4.dates': 'jul 2023 – nov 2023', 'job4.loc': 'Chile',
      'job4.b1': 'Backend de e-commerce y sales management con arquitectura MACH: microservicios, API-first, cloud-native y headless.',
      'job5.role': 'Líder Fullstack', 'job5.dates': 'sep 2021 – jun 2023', 'job5.loc': 'Chile',
      'job5.b1': 'Lideré el equipo NSI del MVP a producto: flujos de merchandise import, shipping y products, y reestructuración del monolito a microservicios junto a Arquitectura.',
      'job6.role': 'Líder Fullstack', 'job6.dates': 'feb 2020 – ago 2021', 'job6.loc': 'Argentina',
      'job6.b1': 'Payment Core para Banco de Chile: pagos QR, EMV, swipe y contactless. Antes, delivery para Banco Estado, Cabal y Club Alvi.',
      'job7.role': 'Líder Backend', 'job7.dates': 'ago 2017 – oct 2019', 'job7.loc': 'Venezuela',
      'job7.b1': 'Módulos de estadísticas, reportes, monitoreo y publicación sobre las APIs de Instagram, Facebook, Twitter y LinkedIn.',
      'job8.role': 'Especialista', 'job8.dates': 'oct 2015 – jul 2017', 'job8.loc': 'Venezuela',
      'job8.b1': 'Desarrollo y mantenimiento de software interno, con apoyo al área de redes y seguridad.',
      'stack.msg': 'mensajería:',
      'stack.agents': 'agentes',
      'edu.degree': 'Ingeniería de Sistemas',
      'edu.langlabel': 'idiomas:',
      'edu.langs': 'español (nativo) · inglés (intermedio)',
      'contact.hint': '¿Un rol, un proyecto, una duda sobre desarrollo AI-first? Hablemos.',
      'exit.msg': 'Sesión guardada. Gracias por pasar.',
      'exit.process': '[Proceso completado]',
      'exit.colophon': '© 2026 Nelson Caicedo',
      'nav.aria': 'Secciones',
      '_title': 'Nelson Caicedo — Fullstack Lead',
      '_desc': 'Nelson Caicedo · Fullstack Lead · 10+ años construyendo productos: microservicios, event-driven y desarrollo AI-first con Claude Code y MCP.'
    },
    en: {
      'skip': 'Skip to content',
      'hero.role': 'Fullstack Lead · 10+ years building products',
      'hero.pitch': 'Microservices, event-driven architectures and teams that ship. Currently leading AI-first development with Claude Code, agents and MCP servers.',
      'hero.location': 'based in Spain · remote-friendly',
      'nav.about': 'about-me',
      'nav.exp': 'experience',
      'nav.contact': 'contact',
      'sr.about': 'About me',
      'sr.exp': 'Professional experience',
      'sr.edu': 'Education and languages',
      'sr.contact': 'Contact',
      'about.p1': 'Systems Engineer with 10+ years building products for fintech, e-commerce and social media companies. I have led backend and frontend teams, working side by side with Architecture, QA, Product and Business to turn complex requirements into maintainable software.',
      'about.p2': 'In recent years I have led the adoption of an AI-first development model: Claude Code, specialized agents, reusable skills and MCP servers, backed by real quality controls: human review, testing, CI/CD, and SOLID and Clean Code principles.',
      'job1.role': 'Fullstack Lead', 'job1.dates': 'Oct 2023 – Jul 2026', 'job1.loc': 'Argentina (remote)',
      'job1.b1': 'Led the platform’s backend and frontend teams and designed FluvipIA: an AI-first development model with Claude Code, specialized agents, skills and a custom MCP server.',
      'job1.b2': 'Integrations with OpenAI and the Meta, TikTok, X and YouTube APIs, with quality backed by human review, testing, CI/CD and SOLID principles.',
      'job2.role': 'Fullstack Developer', 'job2.dates': 'Dec 2025 – Apr 2026', 'job2.loc': 'Spain',
      'job2.b1': 'Jerarquías, LEM and FEM projects (HMT team) for banking: microservices, microfrontends and event-driven communication.',
      'job3.role': 'Fullstack Developer', 'job3.dates': 'Nov 2023 – Mar 2024', 'job3.loc': 'United States',
      'job3.b1': 'E-commerce backend migration to Commercetools: Product, Payment, Cart, Promotion and Shipping microservices over an API Gateway and Event Bus.',
      'job4.role': 'Backend Developer', 'job4.dates': 'Jul 2023 – Nov 2023', 'job4.loc': 'Chile',
      'job4.b1': 'E-commerce and sales management backend with MACH architecture: microservices, API-first, cloud-native and headless.',
      'job5.role': 'Fullstack Lead', 'job5.dates': 'Sep 2021 – Jun 2023', 'job5.loc': 'Chile',
      'job5.b1': 'Led the NSI team from MVP to product: merchandise import, shipping and products flows, plus the monolith-to-microservices restructuring alongside Architecture.',
      'job6.role': 'Fullstack Lead', 'job6.dates': 'Feb 2020 – Aug 2021', 'job6.loc': 'Argentina',
      'job6.b1': 'Payment Core for Banco de Chile: QR, EMV, swipe and contactless payments. Previously, delivery work for Banco Estado, Cabal and Club Alvi.',
      'job7.role': 'Backend Lead', 'job7.dates': 'Aug 2017 – Oct 2019', 'job7.loc': 'Venezuela',
      'job7.b1': 'Statistics, reporting, monitoring and publishing modules on top of the Instagram, Facebook, Twitter and LinkedIn APIs.',
      'job8.role': 'Specialist', 'job8.dates': 'Oct 2015 – Jul 2017', 'job8.loc': 'Venezuela',
      'job8.b1': 'Development and maintenance of internal software, supporting the networking and security team.',
      'stack.msg': 'messaging:',
      'stack.agents': 'agents',
      'edu.degree': 'Systems Engineering',
      'edu.langlabel': 'languages:',
      'edu.langs': 'Spanish (native) · English (intermediate)',
      'contact.hint': 'A role, a project, a question about AI-first development? Let’s talk.',
      'exit.msg': 'Session saved. Thanks for stopping by.',
      'exit.process': '[Process completed]',
      'exit.colophon': '© 2026 Nelson Caicedo',
      'nav.aria': 'Sections',
      '_title': 'Nelson Caicedo — Fullstack Lead',
      '_desc': 'Nelson Caicedo · Fullstack Lead · 10+ years building products: microservices, event-driven architectures and AI-first development with Claude Code and MCP.'
    }
  };

  var btnEs = document.getElementById('lang-es');
  var btnEn = document.getElementById('lang-en');

  function setLang(lang) {
    var dict = I18N[lang] || I18N.es;
    document.documentElement.lang = lang;
    document.title = dict._title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', dict._desc);
    var heroNav = document.getElementById('hero-nav');
    if (heroNav) heroNav.setAttribute('aria-label', dict['nav.aria']);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    btnEs.setAttribute('aria-pressed', String(lang === 'es'));
    btnEn.setAttribute('aria-pressed', String(lang === 'en'));
    try { localStorage.setItem('lang', lang); } catch (e) { /* modo privado */ }
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* modo privado */ }
  var initial = saved || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (initial !== 'es') setLang(initial);

  btnEs.addEventListener('click', function () { setLang('es'); });
  btnEn.addEventListener('click', function () { setLang('en'); });

  /* ---------- Momento autoral: tipeo del hero ---------- */

  var motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cmdEl = document.getElementById('typed-cmd');
  var heroOut = document.getElementById('hero-output');

  if (motionOK && cmdEl && heroOut) {
    var full = cmdEl.textContent;
    cmdEl.textContent = '';
    heroOut.classList.add('pre-type');
    var i = 0;
    setTimeout(function type() {
      cmdEl.textContent = full.slice(0, ++i);
      if (i < full.length) {
        setTimeout(type, 70 + Math.floor(i * 7) % 60);
      } else {
        setTimeout(function () {
          heroOut.classList.remove('pre-type');
          heroOut.classList.add('typed-in');
        }, 260);
      }
    }, 350);
  }

  /* ---------- Fallback de reveals (solo sin scroll-driven animations) ---------- */

  var sdaSupported = window.CSS && CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (motionOK && !sdaSupported && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('io-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('io-pending');
        io.observe(el);
      }
    });
  }
})();
