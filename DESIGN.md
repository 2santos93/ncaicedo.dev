# DESIGN.md — nelson-dev

## Mundo visual

**Una sesión de terminal real.** La página no es una web con tema oscuro: es una única sesión de shell (`nelson@dev`) dentro de una ventana de terminal estilo macOS sobre un escritorio oscuro. Cada sección es un comando y su output. Todo elemento nuevo debe expresarse en la gramática del terminal: prompts, flags, rutas, ANSI colors, man pages, `git log`.

## Tokens

- **Fondo escritorio:** `#05070c` con viñeta radial sutil.
- **Fondo terminal:** `#0d1420`; titlebar `#151d2c`; bordes `#1e2939`.
- **Texto base:** `#c9d4e3`. Texto secundario/comentarios: `#7e8ba0` (nunca más claro el secundario que el base).
- **ANSI accents:** verde prompt `#5cf08c`, cyan `#67e0f5`, amarillo `#e8d576`, magenta `#e08fd0`, rojo (solo traffic light/error) `#f2555a`.
- **Tipografía:** JetBrains Mono (Google Fonts, `font-display: swap`) → fallback `ui-monospace, SFMono-Regular, Menlo, monospace` con `font-size-adjust: from-font`. Base 15–16px, line-height 1.7 en outputs.
- **Radios:** ventana 12px; chips 4px. Sin sombras difusas decorativas: la ventana lleva una sombra offset real (0 24px 80px).

## Gramática de componentes

- **Prompt:** `nelson@dev:~$` en verde + comando en texto base. Los comandos son los títulos de sección (h2 dentro).
- **Outputs:** bloques indentados bajo el comando. Comentarios con `#` en gris.
- **Experiencia:** formato `git log --graph`: `* <hash> (decoración)` en amarillo/magenta, detalles indentados.
- **Stack:** listado tipo `ls`/tree con directorios en cyan.
- **Chips de tecnología:** tokens ANSI con fondo `rgba(30, 41, 57, 0.35)` y borde 1px `#1e2939`, 4px radius.
- **Links:** cyan subrayado con offset; hover invierte (fondo cyan, texto fondo-terminal). Focus visible: outline 2px cyan.
- **Toggle idioma:** en la titlebar, estilo `LANG= es | en` (el activo en verde invertido).

## Motion

Un solo momento autoral: el tipeo del hero (`whoami` → banner ASCII). Reveals de sección con scroll-driven animations (`@supports (animation-timeline: view())`) + fallback IntersectionObserver; siempre bajo `prefers-reduced-motion: no-preference`. Cursor de bloque parpadeante solo en el prompt activo. Nada de hover effects dispersos.

## Reglas

- Contenido visible por defecto sin JS (las animaciones se activan con clase `.js`).
- Contraste mínimo 4.5:1 en todo texto sobre `#0d1420`.
- El ASCII art es decorativo (`aria-hidden`), siempre con heading real accesible.
- Nunca romper la ficción del terminal con UI genérica (cards, botones pill, gradientes).
