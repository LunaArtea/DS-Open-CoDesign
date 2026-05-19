# SmartFlow Monitor Card Design System

Sistema de diseño reutilizable para vistas SmartFlow de monitoreo en tiempo real con layout **card-first** y fallback de tabla.

## Archivos principales

- `index.html` — página estática para publicar en GitHub Pages.
- `App.jsx` — prototipo visual renderizado por `index.html`.
- `DESIGN.md` — fuente autoritativa del sistema de diseño.
- `figma-handoff.md` — guía para reconstruir variables, estilos y componentes en Figma.
- `.nojekyll` — evita procesamiento Jekyll en GitHub Pages.

## Cómo publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube estos archivos a la raíz del repositorio:
   - `index.html`
   - `App.jsx`
   - `DESIGN.md`
   - `figma-handoff.md`
   - `.nojekyll`
   - `README.md`
3. En GitHub, entra a **Settings → Pages**.
4. En **Build and deployment**, elige:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/root**
5. Pulsa **Save**.
6. Espera 1–3 minutos.
7. GitHub mostrará una URL con este formato:

```text
https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/
```

Esa URL es la que puedes abrir en navegador o importar en Figma con un plugin como `html.to.design`.

## Nota técnica

Este sitio no requiere build, Vite, instalación de dependencias ni CDN. `index.html` contiene una versión estática publicable del prototipo para que GitHub Pages genere la URL directamente. `App.jsx` se conserva como fuente visual editable dentro de Open Codesign.
