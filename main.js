/* nelson-dev — i18n + tipeo del hero + fallback de reveals.
   Sin JS la página queda completa en español. */

(function () {
  'use strict';

  /* ---------- i18n ---------- */

  var I18N = {
    es: {
      'skip': 'Saltar al contenido',
      'hero.role': 'Fullstack Developer & Tech Lead · 10+ años construyendo productos',
      'hero.pitch': 'Diseño y programo plataformas que escalan, y lidero los equipos que las hacen posibles. Hoy la IA es un integrante más del equipo: desarrollo AI-first con Claude Code, agentes especializados y servidores MCP propios.',
      'hero.location': 'base: España · remote-friendly',
      'nav.about': 'sobre-mi',
      'nav.exp': 'experiencia',
      'nav.contact': 'contacto',
      'nav.aria': 'Secciones',
      'sr.about': 'Sobre mí',
      'sr.exp': 'Experiencia profesional',
      'sr.edu': 'Educación e idiomas',
      'sr.contact': 'Contacto',
      'about.p1': 'Ingeniero de Sistemas con más de 10 años construyendo productos para fintech, e-commerce y redes sociales. Convierto requerimientos complejos en software mantenible, y equipos con talento en equipos que entregan resultados.',
      'about.k1': 'liderazgo:',
      'about.v1': 'equipos de backend y frontend, internacionales y transversales con Arquitectura, QA, Producto y Negocio.',
      'about.k2': 'arquitectura:',
      'about.v2': 'microservicios, sistemas event-driven y microfrontends, con Kafka/RabbitMQ y Kubernetes sobre AWS y GCP.',
      'about.k3': 'ai-first:',
      'about.v3': 'diseñé FluvipIA de punta a punta —Claude Code, agentes especializados, skills y un servidor MCP propio— con testing y CI/CD.',
      'exp.hint': 'click en un commit para ver el detalle (git show)',
      'job1.role': 'Líder Fullstack', 'job1.dates': 'oct 2023 – jul 2026', 'job1.loc': 'Argentina (remoto)',
      'job1.b1': 'Lideré los equipos de backend y frontend de la plataforma, coordinando el trabajo técnico con QA, Arquitectura, Producto y Negocio.',
      'job1.b2': 'Diseñé FluvipIA: un modelo de desarrollo AI-first con Claude Code, agentes especializados, skills reutilizables y un servidor MCP propio que da a los agentes acceso estructurado al contexto del proyecto.',
      'job1.b3': 'Integraciones con OpenAI y las APIs de Meta, TikTok, X y YouTube, con calidad respaldada por revisión humana, testing, CI/CD y principios SOLID.',
      'job2.role': 'Desarrollador Fullstack', 'job2.dates': 'dic 2025 – abr 2026', 'job2.loc': 'España',
      'job2.b1': 'Proyectos Jerarquías, LEM y FEM (equipo HMT) para banca: microservicios, microfrontends y comunicación orientada a eventos.',
      'job2.b2': 'GitHub Copilot como herramienta de apoyo para implementación, refactorización y generación de pruebas, manteniendo la revisión y validación técnica del código.',
      'job3.role': 'Desarrollador Fullstack', 'job3.dates': 'nov 2023 – mar 2024', 'job3.loc': 'Estados Unidos',
      'job3.b1': 'Migración del backend de e-commerce a Commercetools: microservicios de Product, Payment, Cart, Promotion y Shipping sobre API Gateway y Event Bus.',
      'job3.b2': 'Junto a equipos de Estados Unidos, India y Argentina, integración con la API de Commercetools para toda la gestión del e-commerce.',
      'job4.role': 'Desarrollador Backend', 'job4.dates': 'jul 2023 – nov 2023', 'job4.loc': 'Chile',
      'job4.b1': 'Backend de e-commerce y sales management con arquitectura MACH: microservicios, API-first, cloud-native y headless.',
      'job4.b2': 'Desarrollo junto a equipos de España, Argentina y Chile para la plataforma de e-commerce, sales management y mobile.',
      'job5.role': 'Líder Fullstack', 'job5.dates': 'sep 2021 – jun 2023', 'job5.loc': 'Chile',
      'job5.b1': 'Lideré el equipo NSI del MVP a producto, y la reestructuración del monolito a microservicios junto a Arquitectura.',
      'job5.b2': 'Backend y frontend de los flujos de Merchandise Import, Shipping y Products, y todo el manejo de notificaciones de la plataforma.',
      'job6.role': 'Líder Fullstack', 'job6.dates': 'feb 2020 – ago 2021', 'job6.loc': 'Argentina',
      'job6.b1': 'Encargado de la vertical Banco de Chile: Payment Core con pagos QR, EMV, swipe y contactless, junto a los equipos de API Gateway y Payment.',
      'job6.b2': 'Antes, en el equipo de Delivery: Banco Estado, Cabal, Club Alvi y Banco de Chile, priorizando la calidad del código en soluciones de pagos digitales.',
      'job7.role': 'Líder Backend', 'job7.dates': 'ago 2017 – oct 2019', 'job7.loc': 'Venezuela',
      'job7.b1': 'Módulos de estadísticas, reportes, monitoreo y publicación sobre las APIs de Instagram, Facebook, Twitter y LinkedIn.',
      'job7.b2': 'Planifiqué y orienté al equipo de desarrollo aplicando Scrum, destrabando los inconvenientes técnicos del software.',
      'job8.role': 'Especialista', 'job8.dates': 'oct 2015 – jul 2017', 'job8.loc': 'Venezuela',
      'job8.b1': 'Desarrollo y mantenimiento de software interno, con apoyo al área de redes y seguridad.',
      'job8.b2': 'Pasantía previa: sistema de acreditación del personal participante en procesos electorales.',
      'stack.msg': 'mensajería:',
      'stack.agents': 'agentes',
      'edu.degree': 'Ingeniería de Sistemas',
      'edu.langlabel': 'idiomas:',
      'edu.langs': 'español (nativo) · inglés (intermedio)',
      'contact.hint': '¿Un rol, un proyecto, una duda sobre desarrollo AI-first? Hablemos.',
      'exit.msg': 'Sesión guardada. Gracias por pasar.',
      'exit.process': '[Proceso completado]',
      'exit.colophon': '© 2026 Nelson Caicedo',
      '_title': 'Nelson Caicedo — Fullstack Developer & Tech Lead',
      '_desc': 'Nelson Caicedo · Fullstack Developer & Tech Lead · 10+ años construyendo productos: microservicios, event-driven y desarrollo AI-first con Claude Code y MCP.'
    },
    en: {
      'skip': 'Skip to content',
      'hero.role': 'Fullstack Developer & Tech Lead · 10+ years building products',
      'hero.pitch': 'I design and code platforms that scale, and lead the teams that make them possible. Today AI is one more member of the team: AI-first development with Claude Code, specialized agents and custom MCP servers.',
      'hero.location': 'based in Spain · remote-friendly',
      'nav.about': 'about-me',
      'nav.exp': 'experience',
      'nav.contact': 'contact',
      'nav.aria': 'Sections',
      'sr.about': 'About me',
      'sr.exp': 'Professional experience',
      'sr.edu': 'Education and languages',
      'sr.contact': 'Contact',
      'about.p1': 'Systems Engineer with 10+ years building products for fintech, e-commerce and social media companies. I turn complex requirements into maintainable software, and talented teams into teams that deliver results.',
      'about.k1': 'leadership:',
      'about.v1': 'backend and frontend teams, international and cross-functional with Architecture, QA, Product and Business.',
      'about.k2': 'architecture:',
      'about.v2': 'microservices, event-driven systems and microfrontends, with Kafka/RabbitMQ and Kubernetes on AWS and GCP.',
      'about.k3': 'ai-first:',
      'about.v3': 'designed FluvipIA end to end —Claude Code, specialized agents, skills and a custom MCP server— with testing and CI/CD.',
      'exp.hint': 'click a commit to see the details (git show)',
      'job1.role': 'Fullstack Lead', 'job1.dates': 'Oct 2023 – Jul 2026', 'job1.loc': 'Argentina (remote)',
      'job1.b1': 'Led the platform’s backend and frontend teams, coordinating technical work with QA, Architecture, Product and Business.',
      'job1.b2': 'Designed FluvipIA: an AI-first development model with Claude Code, specialized agents, reusable skills and a custom MCP server giving agents structured access to project context.',
      'job1.b3': 'Integrations with OpenAI and the Meta, TikTok, X and YouTube APIs, with quality backed by human review, testing, CI/CD and SOLID principles.',
      'job2.role': 'Fullstack Developer', 'job2.dates': 'Dec 2025 – Apr 2026', 'job2.loc': 'Spain',
      'job2.b1': 'Jerarquías, LEM and FEM projects (HMT team) for banking: microservices, microfrontends and event-driven communication.',
      'job2.b2': 'GitHub Copilot as a support tool for implementation, refactoring and test generation, while keeping human technical review and validation of the code.',
      'job3.role': 'Fullstack Developer', 'job3.dates': 'Nov 2023 – Mar 2024', 'job3.loc': 'United States',
      'job3.b1': 'E-commerce backend migration to Commercetools: Product, Payment, Cart, Promotion and Shipping microservices over an API Gateway and Event Bus.',
      'job3.b2': 'Together with teams in the US, India and Argentina, integrating with the Commercetools API for all e-commerce management.',
      'job4.role': 'Backend Developer', 'job4.dates': 'Jul 2023 – Nov 2023', 'job4.loc': 'Chile',
      'job4.b1': 'E-commerce and sales management backend with MACH architecture: microservices, API-first, cloud-native and headless.',
      'job4.b2': 'Working with teams across Spain, Argentina and Chile on the e-commerce, sales management and mobile platform.',
      'job5.role': 'Fullstack Lead', 'job5.dates': 'Sep 2021 – Jun 2023', 'job5.loc': 'Chile',
      'job5.b1': 'Led the NSI team from MVP to product, plus the monolith-to-microservices restructuring alongside Architecture.',
      'job5.b2': 'Built the backend and frontend for the Merchandise Import, Shipping and Products flows, plus all platform notifications.',
      'job6.role': 'Fullstack Lead', 'job6.dates': 'Feb 2020 – Aug 2021', 'job6.loc': 'Argentina',
      'job6.b1': 'Owned the Banco de Chile vertical: Payment Core with QR, EMV, swipe and contactless payments, alongside the API Gateway and Payment teams.',
      'job6.b2': 'Previously on the Delivery team: Banco Estado, Cabal, Club Alvi and Banco de Chile, prioritizing code quality in digital payment solutions.',
      'job7.role': 'Backend Lead', 'job7.dates': 'Aug 2017 – Oct 2019', 'job7.loc': 'Venezuela',
      'job7.b1': 'Statistics, reporting, monitoring and publishing modules on top of the Instagram, Facebook, Twitter and LinkedIn APIs.',
      'job7.b2': 'Planned and guided the development team applying Scrum, unblocking the team on technical issues.',
      'job8.role': 'Specialist', 'job8.dates': 'Oct 2015 – Jul 2017', 'job8.loc': 'Venezuela',
      'job8.b1': 'Development and maintenance of internal software, supporting the networking and security team.',
      'job8.b2': 'Earlier internship: accreditation system for staff taking part in electoral processes.',
      'stack.msg': 'messaging:',
      'stack.agents': 'agents',
      'edu.degree': 'Systems Engineering',
      'edu.langlabel': 'languages:',
      'edu.langs': 'Spanish (native) · English (intermediate)',
      'contact.hint': 'A role, a project, a question about AI-first development? Let’s talk.',
      'exit.msg': 'Session saved. Thanks for stopping by.',
      'exit.process': '[Process completed]',
      'exit.colophon': '© 2026 Nelson Caicedo',
      '_title': 'Nelson Caicedo — Fullstack Developer & Tech Lead',
      '_desc': 'Nelson Caicedo · Fullstack Developer & Tech Lead · 10+ years building products: microservices, event-driven architectures and AI-first development with Claude Code and MCP.'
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
