# Nelson Dev Landing — Design Spec

**Fecha:** 2026-07-30
**Estado:** Aprobado (iteraremos sobre la primera versión)

## Objetivo

Landing page personal tipo carta de presentación para Nelson Caicedo, orientada a audiencia técnica (recruiters técnicos, hiring managers, developers). Fuente de contenido: CV (`Nelson_CV.pdf`) y LinkedIn (linkedin.com/in/ncaicedo93).

## Decisiones

- **Idioma:** Bilingüe ES/EN con toggle. ES por defecto; detección de idioma del navegador; elección persistida en `localStorage`.
- **Estética:** Dev/terminal dark mode. Monospace (JetBrains Mono), acentos verde/cyan, ventana de terminal con botones macOS, cursor parpadeante. Responsive.
- **Stack:** HTML/CSS/JS puro, sin build ni dependencias. 3 archivos: `index.html`, `styles.css`, `main.js`.
- **Contacto público:** Solo LinkedIn. Sin email ni teléfono.
- **Deploy:** Fuera de alcance por ahora (la web debe funcionar abriendo `index.html` y en cualquier hosting estático).

## Secciones (single page, scroll)

1. **Hero terminal** — animación de tipeo: `$ whoami` → nombre, "Fullstack Lead · 10+ años", pitch corto (microservicios, event-driven, AI-first con Claude Code).
2. **About** — resumen del CV en 3-4 líneas, presentado como bloque de código/comentario.
3. **Experiencia** — timeline estilo `git log`: Scalian–Santander, Fluvip (destacar FluvipIA / AI-first), ExoMindset (Nikon, Adelco, Walmart), Geopagos, SocialGest, CNE. Cada entrada: rol, fechas, 1-2 bullets clave, chips de stack.
4. **Stack** — agrupado: Backend, Frontend, Cloud/DevOps, AI tooling.
5. **Contacto** — botón/link a LinkedIn.

## Comportamiento JS (mínimo)

- Tipeo del hero (respetando `prefers-reduced-motion`).
- Toggle ES/EN vía diccionario y atributos `data-i18n`.
- Reveal-on-scroll suave opcional.
- Sin JS, todo el contenido queda visible (progressive enhancement).

## Criterios de éxito

- Se abre directo desde el filesystem sin servidor.
- Legible y usable en móvil.
- Cambio de idioma completo y persistente.
- Contenido fiel al CV, sin datos de contacto sensibles (ni email ni teléfono).
