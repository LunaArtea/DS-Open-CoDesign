# Figma Handoff — SmartFlow Monitor Card Design System

Este documento sirve para reconstruir el sistema **SmartFlow Monitor Card** en Figma cuando Open Codesign no expone una URL pública de preview/importación. La fuente autoritativa sigue siendo `DESIGN.md`; este archivo traduce esos tokens y componentes a pasos concretos para Figma.

## 1. Estructura recomendada del archivo Figma

Crea un archivo llamado:

**SmartFlow Monitor Card Design System**

Páginas sugeridas:

1. **00 Cover** — portada y propósito del sistema.
2. **01 Variables** — colores, spacing, radius y tipografía.
3. **02 Components** — componentes maestros.
4. **03 Patterns** — layouts completos: Cards mode y Table mode.
5. **04 Examples** — ejemplos de monitores reales.
6. **05 Dev Notes** — reglas para frontend y QA visual.

## 2. Variables de color en Figma

Crea una collection llamada **SmartFlow / Monitor**.

### Core colors

| Figma variable | Valor | Uso |
|---|---:|---|
| `color/bg` | `#F0F4F8` | Fondo de página |
| `color/surface` | `#FFFFFF` | Cuerpo de tarjeta, tabla, popover |
| `color/surface-muted` | `#F8FAFC` | Footer de tarjeta, headers sutiles |
| `color/text-primary` | `#1E293B` | Títulos, entidad, valores principales |
| `color/text-secondary` | `#64748B` | Labels, metadatos, valores secundarios |
| `color/border` | `#E2E8F0` | Divisores y contornos |
| `color/border-subtle` | `#F1F5F9` | Separadores suaves |
| `color/accent` | `#2563EB` | Acciones primarias y foco |
| `color/scrollbar` | `#CBD5E1` | Scrollbars o indicadores sutiles |

### Severity colors

| Figma variable | Valor | Uso |
|---|---:|---|
| `color/severity-critical` | `#EF4444` | Alerta crítica / severity 2 |
| `color/severity-warning` | `#EAB308` | Advertencia / severity 1 |
| `color/severity-normal` | `#22C55E` | Estado normal / severity 0 |

### Status colors dinámicos

En Figma crea una pequeña librería de ejemplo para status, pero documenta que en producto real el color viene del backend como `hexColor`.

Variables de ejemplo:

| Figma variable | Valor sugerido | Uso |
|---|---:|---|
| `status/active` | `#22C55E` | Operación normal |
| `status/warning` | `#EAB308` | Riesgo o atención |
| `status/critical` | `#EF4444` | Falla o urgencia |
| `status/idle` | `#94A3B8` | Pausado / sin actividad |

Nota: los headers de status deben usar texto con contraste AA. En implementación se usa `getContrastTextColor(hex)`.

## 3. Variables de spacing y radius

### Spacing

| Variable | Valor |
|---|---:|
| `space/xs` | `4` |
| `space/sm` | `8` |
| `space/md` | `12` |
| `space/lg` | `16` |
| `space/xl` | `20` |

### Radius

| Variable | Valor |
|---|---:|
| `radius/xs` | `4` |
| `radius/sm` | `8` |
| `radius/md` | `12` |
| `radius/pill` | `999` |

## 4. Text styles

Crea estos estilos de texto en Figma:

| Style | Fuente | Tamaño | Peso | Line height | Uso |
|---|---|---:|---:|---:|---|
| `Title / Page` | Aptos Display, Segoe UI fallback | 24 | 700 | 28 | Título de vista |
| `Body / Default` | Aptos, Segoe UI fallback | 14 | 400 | 20 | Texto base |
| `Entity / Name` | Aptos, Segoe UI fallback | 13–14 | 700 | 16 | Nombre de tarjeta |
| `Label / Compact` | Aptos, Segoe UI fallback | 11 | 600 | 13 | Labels, badges, status |
| `Value / Compact` | Aptos, Segoe UI fallback | 12–13 | 600 | 16 | Valores de variables |
| `Meta / Small` | Aptos, Segoe UI fallback | 11–12 | 400 | 15 | Footer, timestamps, hints |

Si Aptos no está disponible en tu equipo, usa **Segoe UI** para mantener una textura similar.

## 5. Componentes maestros para Figma

Crea los siguientes componentes en la página **02 Components**.

### 5.1 Monitor Page Frame

Frame base:

- Desktop: `1440 × 900`
- Fill: `color/bg`
- Padding: `20` horizontal, `16` vertical
- Auto layout: vertical
- Gap: `16`

Contenido:

1. `Monitor Header`
2. `Summary Strip / Tabs`
3. `Cards Grid` o `Table Container`

### 5.2 Monitor Header

Auto layout horizontal.

Propiedades:

- Height mínima: `44`
- Gap: `12`
- Align: center
- Título a la izquierda
- Controles a la derecha

Incluye variantes:

- `Cards mode` — muestra búsqueda de cards.
- `Table mode` — oculta búsqueda de cards y muestra controles de DataGrid.

Elementos:

- Page title
- View toggle: Cards / Table
- Search input
- Refresh button
- Export button

### 5.3 View Toggle

Componente tipo segmented control.

Propiedades:

- Fill: `color/surface`
- Stroke: `color/border`
- Radius: `radius/sm`
- Padding: `4`
- Segment active fill: `color/accent`
- Segment active text: `#FFFFFF`
- Segment inactive text: `color/text-secondary`

Variantes:

- `selected=cards`
- `selected=table`

### 5.4 Monitor Card

Componente principal. Auto layout vertical.

Medidas recomendadas:

- Width: `260–320`
- Min height: `170`
- Fill: `color/surface`
- Radius: `radius/md`
- Clip content: on
- Shadow: suave, suficiente para separar del fondo

Zonas:

1. `Status Header`
2. `Variable Body`
3. `Card Footer`

Variantes recomendadas:

- `status=normal | warning | critical | idle`
- `online=true | false`
- `alerts=none | warning | critical`
- `density=default | compact`

### 5.5 Status Header

Propiedades:

- Fill: color dinámico de status
- Padding: `9` vertical, `11` horizontal
- Radius top: `radius/md`
- Text color: blanco u oscuro según contraste

Contenido:

- Entity name: bold, truncado a una línea
- Status label: compact label
- Optional badge/icon

Regla importante:

El overlay de desconectado **no debe cubrir el header**, porque la identidad de la entidad debe seguir visible.

### 5.6 Variable Row

Auto layout horizontal.

Propiedades:

- Padding vertical: `2`
- Gap: `8`
- Label color: `color/text-secondary`
- Value color: `color/text-primary`

Variantes:

- `severity=none` — sin borde.
- `severity=normal` — borde/indicador `color/severity-normal`.
- `severity=warning` — borde/indicador `color/severity-warning`.
- `severity=critical` — borde/indicador `color/severity-critical`.

Para severidad, usa un indicador visual adicional al color: icono, texto o tooltip.

### 5.7 Card Footer

Propiedades:

- Fill: `color/surface-muted`
- Top border: `color/border`
- Padding: `4` top, `10` horizontal, `6` bottom
- Text: `color/text-secondary`
- Radius bottom: `radius/md`

Contenido sugerido:

- Alert count
- Last update
- Assigned employee/avatar compacto

### 5.8 Offline Overlay

Componente absoluto sobre `Variable Body + Card Footer`, nunca sobre header.

Propiedades:

- Fill: `rgba(248,250,252,0.82)`
- Blur/backdrop visual si Figma lo permite
- Text: “Disconnected” o “Sin conexión”
- Icono de conexión perdida

### 5.9 Table Container

Frame para fallback de tabla.

Propiedades:

- Fill: `color/surface`
- Radius: `radius/md`
- Stroke: `color/border`
- Header fill: `color/surface-muted`

Columnas mínimas:

1. Entity
2. Status
3. Main variable
4. Alerts
5. Last update
6. Assigned

Regla: el modo tabla debe tener paridad de información con las cards.

### 5.10 Popover Detail

Propiedades:

- Width: `360`
- Fill: `color/surface`
- Radius: `radius.md / 12`
- Shadow: medium-large
- Padding: `12–16`

Contenido:

- Entity name
- Status badge
- Full variable list
- Alert history compacto
- Timestamp

## 6. Layouts completos

### Cards Mode

En **03 Patterns**, crea un frame `Monitor / Cards Mode`:

- Usa `Monitor Page Frame`.
- Header arriba.
- Summary strip o tabs debajo.
- Grid responsive de cards.

Grid recomendado en Figma:

- Desktop: 4 columnas, gap `12–16`.
- Tablet: 2 columnas.
- Mobile: 1 columna.

### Table Mode

Crea un frame `Monitor / Table Mode`:

- Mismo header.
- Toggle en `Table`.
- Oculta búsqueda de cards.
- Muestra `Table Container` con controles de filtro/exportación.

## 7. Checklist de calidad visual

Antes de entregar el archivo Figma, revisa:

- [ ] Las cards usan fondo blanco sobre `#F0F4F8`.
- [ ] Los headers usan color de status, no una paleta inventada por pantalla.
- [ ] El texto del header tiene contraste suficiente.
- [ ] Las variables son compactas y escaneables.
- [ ] Las alertas no dependen solo del color.
- [ ] El overlay offline no tapa el header.
- [ ] Cards mode y Table mode muestran la misma información esencial.
- [ ] Los componentes tienen variantes, no duplicados sueltos.
- [ ] Los nombres de variables coinciden con este handoff y `DESIGN.md`.

## 8. Cómo llevarlo a Figma, paso a paso

### Opción A — Reconstrucción desde variables y componentes

1. Crea el archivo Figma.
2. Crea la collection **SmartFlow / Monitor**.
3. Carga variables de color, spacing y radius.
4. Crea text styles.
5. Construye componentes maestros en `02 Components`.
6. Crea variantes para status, severidad, online/offline y modo cards/table.
7. Arma los frames de ejemplo en `03 Patterns`.
8. Usa `App.jsx` como referencia visual, no como fuente de verdad.
9. Usa `DESIGN.md` como fuente de verdad para reglas y tokens.

### Opción B — Importación si aparece una URL pública

Si más adelante Open Codesign muestra una URL pública:

1. Abre Figma.
2. Instala o abre el plugin `html.to.design`.
3. Pega la URL pública del preview.
4. Importa el render.
5. Limpia capas importadas.
6. Reemplaza colores y textos por variables/estilos reales.
7. Convierte cards, header, toggle y tabla en componentes Figma.

Importante: la importación visual acelera el armado, pero no reemplaza la creación de componentes y variables.

## 9. Entrega mínima esperada en Figma

Para considerar completo el handoff, el archivo Figma debería incluir:

- Variables de color, spacing y radius.
- Text styles compactos.
- Componente `Monitor Card` con variantes.
- Componente `Status Header`.
- Componente `Variable Row` con severidades.
- Componente `Card Footer`.
- Componente `Offline Overlay`.
- Componente `View Toggle`.
- Frame de ejemplo `Cards Mode`.
- Frame de ejemplo `Table Mode`.
- Notas de implementación para status dinámicos y contraste.

## 10. Relación con archivos del workspace

- `DESIGN.md` — fuente autoritativa del design system.
- `App.jsx` — prototipo visual para revisar composición y comportamiento.
- `figma-handoff.md` — guía práctica para recrear el sistema en Figma.

Si una decisión entra en conflicto, prioriza `DESIGN.md` y actualiza este handoff después.
