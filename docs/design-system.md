# Design System — portfolio_v2_next (redesign)

> Propuesta inicial para validar direccion antes de implementar. Este documento es el **contrato visual** del sitio: define tokens, componentes base y reglas de aplicacion. Nada hardcodeado en componentes.

---

## Filosofia

Tres principios que se derivan del norte "sello de garantia":

1. **Sobriedad sobre exuberancia.** Animaciones discretas, paleta acotada, espaciado generoso. El contenido manda — la decoracion no.
2. **Sistema sobre instinto.** Cada decision visual debe poder justificarse contra un token. Si no esta en `@theme`, no entra al codigo.
3. **Pedagogia visible.** El proprio sitio es un ejemplo de "como funciona por dentro": tokens documentados, componentes con props claras, comentarios donde algo no sea obvio.

---

## Paleta de colores

Extraida del banner de LinkedIn de Ivan (`ihenriquez.dev`): dark casi negro con tinte azul-verdoso + acento cyan vibrante. **Banner y sitio cuentan la misma historia visual.**

| Token | Hex | Uso |
|---|---|---|
| `--color-bg` | `#0A131A` | Fondo principal — el casi-negro azulado del banner |
| `--color-bg-elevated` | `#0F1A22` | Cards, surfaces elevadas (un escalon visible sobre bg) |
| `--color-bg-highlight` | `#152330` | Hover sobre surfaces, estados activos |
| `--color-fg` | `#F2F8FA` | Texto principal — el blanco con tinte cyan del banner ("Iván Henríquez") |
| `--color-fg-muted` | `#9FB4BE` | Texto secundario — el gris-cyan del subtitulo del banner |
| `--color-fg-subtle` | `#5A6E78` | Metadata, captions, disabled |
| `--color-accent` | `#4DD6E8` | El cyan vibrante de "Engineer" — firma cromatica del banner |
| `--color-accent-hover` | `#6FE0EE` | Hover de elementos accent |
| `--color-accent-deep` | `#2BA9C0` | Cyan profundo de la esfera central del banner |
| `--color-accent-bg` | `#0E3540` | Background tinted cyan para tags activos / highlights |
| `--color-border-subtle` | `#1E2D36` | Borders divisorios |
| `--color-border-strong` | `#2D404B` | Bordes de tags estilo banner, cards, inputs |

**Reservados para el futuro** (no se usan en v1 pero quedan declarados):
- `--color-success: #10B981`
- `--color-warning: #F59E0B`
- `--color-error: #EF4444`

---

## Tipografia

Mantenemos **Kanit** (es parte de tu firma visual) pero cargada via `next/font/google` — elimina el FOUT y mejora el LCP.

**Pesos a cargar** (solo los que se usan): 300, 400, 600, 700.

### Escala

| Token | rem | px | Uso |
|---|---|---|---|
| `--text-display` | 4.5rem | 72px | Hero `<h1>` |
| `--text-h1` | 3rem | 48px | Section titles muy grandes (poco uso) |
| `--text-h2` | 2.5rem | 40px | Section titles (¡Hola!, Mi enfoque, Proyectos) |
| `--text-h3` | 1.75rem | 28px | Subsections |
| `--text-lead` | 1.25rem | 20px | Parrafos de introduccion, hero subtitle |
| `--text-body` | 1rem | 16px | Texto base |
| `--text-body-sm` | 0.875rem | 14px | Footnotes, metadata |
| `--text-caption` | 0.75rem | 12px | Badges, tags pequeños |

### Line heights

| Token | Valor | Uso |
|---|---|---|
| `--leading-tight` | 1.1 | display, h1, h2 |
| `--leading-snug` | 1.3 | h3, lead |
| `--leading-normal` | 1.5 | body |
| `--leading-relaxed` | 1.7 | parrafos largos de presentacion |

---

## Spacing scale

Base de 4px (`0.25rem`), compatible con Tailwind por defecto. Los tokens nombrados que importan:

| Token | rem | px | Uso |
|---|---|---|---|
| `--space-tight` | 0.5rem | 8px | Entre elementos dentro de un mismo item (icono + label) |
| `--space-block` | 1.5rem | 24px | Entre bloques dentro de una seccion (parrafo a parrafo) |
| `--space-group` | 4rem | 64px | Entre grupos visuales dentro de una seccion |
| `--space-section` | 6rem | 96px | Entre secciones grandes del sitio (mobile: 4rem) |

**Regla**: **prohibido** `<br />` para espaciado. Todo el spacing vive en padding/margin de los componentes.

---

## Border radius

| Token | rem | px | Uso |
|---|---|---|---|
| `--radius-sm` | 0.5rem | 8px | Badges, tags, chips |
| `--radius-md` | 1rem | 16px | Buttons, inputs |
| `--radius-lg` | 1.5rem | 24px | Cards |
| `--radius-full` | 9999px | — | Avatares circulares, iconos sociales |

Tres escalas, no cuatro. Eliminamos el `rounded-2xl` extra del codigo viejo.

---

## Shadows

Dark theme, asi que las sombras son sutiles pero perceptibles. Acompañan elevacion sobre el fondo.

| Token | Valor | Uso |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.4)` | Surfaces apenas elevadas |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.5)` | Cards default |
| `--shadow-lg` | `0 12px 32px rgba(0,0,0,0.6)` | Cards en hover, modals |
| `--glow-accent` | `0 0 24px rgba(139,92,246,0.3)` | CTAs primarios en hover/focus |

---

## Motion

| Token | Valor | Uso |
|---|---|---|
| `--duration-fast` | 150ms | Micro feedback (hover de iconos, focus rings) |
| `--duration-normal` | 300ms | Transiciones de elementos (cards, buttons) |
| `--duration-slow` | 500ms | Entradas de secciones (fade-in al scroll) |
| `--easing-default` | `cubic-bezier(0.2, 0, 0, 1)` | Easing material/Apple-like |
| `--easing-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Para wiggle, atencion |

**Regla**: respetar `prefers-reduced-motion`. Componentes deben des-animarse cuando el usuario lo configura asi en el sistema.

---

## Componentes base

Implementacion mediante archivos `.tsx` en `src/app/components/ui/`. Cada uno acepta props tipadas y consume tokens. **Nunca hardcodear** colores/espaciado/radius.

### `<Section>`

Wrapper de seccion con padding y max-width consistentes.

```tsx
<Section id="presentacion" title="¡Hola!" aside={<SaludoIcon />}>
  <p>Mi nombre es...</p>
</Section>
```

| Prop | Tipo | Default | Descripcion |
|---|---|---|---|
| `id` | string | — | Anchor id para deep linking |
| `title` | string? | — | Titulo h2 opcional |
| `aside` | ReactNode? | — | Slot para icono/imagen lateral |
| `tone` | `"default" \| "muted"` | `"default"` | Variante de fondo |

Reemplaza el pattern `grid grid-cols-1 md:grid-cols-3 col-span-2 + icono` repetido en 3 secciones.

### `<Card>`

Surface elevada con padding consistente.

| Prop | Tipo | Default | Descripcion |
|---|---|---|---|
| `interactive` | boolean | false | Si true, hover-lift + cursor-pointer |
| `padding` | `"sm" \| "md" \| "lg"` | `"md"` | Padding interno |
| `as` | ElementType | `"div"` | Elemento HTML (article, section, etc.) |

### `<Button>`

| Prop | Tipo | Default | Descripcion |
|---|---|---|---|
| `variant` | `"primary" \| "secondary" \| "ghost"` | `"primary"` | Variante visual |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Tamaño |
| `as` | `"button" \| "a"` | `"button"` | Renderiza boton o anchor |
| `href` | string? | — | Si `as="a"`, link target |
| `iconRight` | ReactNode? | — | Icono al final (ej. arrow para link externo) |

**Reemplaza** los 200+ lineas de JSX duplicado de los botones "Visitar Sitio" / "Visitar Repositorio" en SeccionProyectos.

### `<SocialIcon>`

Link a red social con icono **SVG inline** (no PNG).

| Prop | Tipo | Default | Descripcion |
|---|---|---|---|
| `network` | `"github" \| "linkedin"` | — | Red social |
| `href` | string | — | URL del perfil |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Tamaño |

Auto-aplica `aria-label`, `target="_blank"`, `rel="noopener noreferrer"`.

### `<TechBadge>`

Pill pequeño para tecnologias.

| Prop | Tipo | Default | Descripcion |
|---|---|---|---|
| `name` | string | — | Nombre de la tecnologia |
| `tone` | `"default" \| "accent"` | `"default"` | Variante |

### `<ProjectCard>`

Compone Card + TechBadge[] + Button × 2. Acepta un objeto `Project` tipado.

```tsx
interface Project {
  nombre: string;
  descripcion: string;
  tecnologias: string[];
  imagen: string;
  url_sitio: string;
  url_repo: string;
}
```

Reemplaza las **75 lineas de JSX inline** en el `.map()` de SeccionProyectos.

---

## Reglas y convenciones

### Estilo

1. **Nunca hardcodear colores.** Si necesitas un color que no esta en la paleta, primero discutilo: o agregalo al sistema, o no lo uses.
2. **Nunca `<br />` para espaciado.** Solo `<br />` valido es line break dentro de un parrafo (ej. en el Hero, donde queres romper una frase larga en mobile).
3. **Nunca repetir patterns visuales sin abstraer.** Si copy-pasteas JSX dos veces, la tercera tiene que ser componente.
4. **Cada `<Image>` above-the-fold lleva `priority`**. El `perfil.png` del Hero lo necesita.
5. **Cada `<Image>` lleva un `alt` que describe el contenido.** Decorativos → `alt=""` (no `alt="icono saludo"`).
6. **Cada anchor que solo contiene image lleva `aria-label`.**

### Semantico

7. Hero → `<header>` o `<section>` (no `<div>`).
8. Cada bloque de contenido → `<section aria-labelledby="...">`.
9. Footer → `<footer>` (ya esta).

### Performance

10. Tipografia via `next/font` — nunca `@import url(google fonts)` en CSS.
11. Imagenes en `/public/` con dimensiones razonables — `proyecto*.png` deben estar entre 400-800px, no 1000+.
12. SVG inline para iconos sociales — los PNG actuales se ven pixelados en displays HiDPI.

### Accesibilidad

13. Contraste minimo: 4.5:1 para texto body, 3:1 para texto grande.
14. Focus rings visibles siempre (no `outline: none` sin reemplazo).
15. `prefers-reduced-motion` respetado en todas las animaciones.

---

## Decisiones tomadas (2026-05-23)

1. ✅ **Layout del Hero**: mantenemos foto a la derecha + texto a la izquierda. Modernizado: jerarquia tipografica mas marcada, foto en circulo, menos animaciones distintas.
2. ✅ **Carrusel de tecnologias**: se queda como esta (logos PNG en scroll infinito). Se mantiene la firma visual actual del carrusel.
3. ✅ **Modo claro**: solo dark mode. Una sola fuente de verdad de tokens.
4. ✅ **Rol del Hero**: `Senior Software Developer` (sin cambiar a "Engineer" del banner). Decision consciente de Ivan.
5. ✅ **Paleta**: extraida del banner de LinkedIn (cyan/dark blue) — banner y sitio cuentan la misma historia visual.

## Open questions (pendientes)

1. **Separacion Proyectos**: ¿el split `Conocimientos Clave a manejar` / `Trayectoria` se implementa ahora con dos `<Section>` separadas, o se ve algo distinto en el rediseño?
2. **Animacion de entrada**: ¿mantenemos los `animate-fade-up` actuales o cambiamos a una entrada mas sutil (ej. opacity + 8px de translateY al scroll into view)?
3. **Background del body**: ¿solo color liso `--color-bg`, o agregamos una textura de puntos cyan sutiles tipo banner?

---

## Plan de implementacion (cuando aprobemos esta propuesta)

1. **Setup tokens** — escribir `@theme` con toda la paleta + spacing + radius + shadows en `globals.css`. Migrar Kanit a `next/font`.
2. **Componentes base** — escribir `Section`, `Card`, `Button`, `SocialIcon`, `TechBadge`, `ProjectCard` en `src/app/components/ui/`.
3. **Refactor de cada seccion** — una por una, reemplazar JSX hardcoded por composicion de componentes base.
4. **Limpieza del CSS legacy** — quitar el `body { background-image: data:svg... }`, las clases `.brand-wheel`, las `@keyframes` custom (donde podamos usar el plugin).
5. **Validar accesibilidad** — pasada con la skill `/design:accessibility-review` antes del merge.
6. **Optimizar imagenes** — recortar PNG de proyectos a tamano razonable, considerar `.webp`.
