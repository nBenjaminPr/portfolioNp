# Portfolio Personal — Nicolás Benjamín Pereira

Portfolio web estático en HTML, CSS y JavaScript puros, dividido en dos páginas (`index.html` y `proyectos.html`), con estilo oscuro por defecto, acento azul, selector bilingüe ES/EN y soporte para GitHub Pages mediante rutas relativas.

## Estructura del proyecto

```text
├── index.html
├── proyectos.html
├── css/
│   └── styles.css
├── js/
│   ├── experience.js   # Puestos de experiencia laboral (ES / EN)
│   ├── education.js    # Estudios, cursos, certificaciones e idiomas (ES / EN)
│   ├── projects.js     # Catálogo completo de proyectos y capturas (ES / EN)
│   └── main.js         # Traducciones generales, tema, filtros, modal e interacciones
├── assets/
│   ├── img/            # Foto de perfil, favicon y capturas de proyectos
│   └── cv/             # Colocar aquí CV-Nicolas-Pereira.pdf
└── README.md
```

## Cómo agregar experiencia, formación y proyectos

### 1. Experiencia (`js/experience.js`)
- Abrí `js/experience.js` y editá el array `window.PORTFOLIO_EXPERIENCE` (tenés 5 puestos plantilla listos).
- Cada objeto representa un puesto con bloques `es` y `en` (`role`, `company`, `period`, `summary`, `achievements`).
- Si necesitás menos o más puestos, borrá o copiá bloques dentro del array; las tarjetas expandibles en `index.html` se generan automáticamente.

### 2. Formación e idiomas (`js/education.js`)
- Abrí `js/education.js` y completá las dos listas dentro de `window.PORTFOLIO_EDUCATION`:
  - `relevant`: formación académica, técnica o certificación clave (solo lo más relevante para mostrar en el portfolio).
  - `languages`: idiomas y porcentaje visual (`levelPercent` de `0` a `100`).

### 3. Proyectos (`js/projects.js`)
- Abrí `js/projects.js` y editá `window.PORTFOLIO_PROJECTS`.
- Cada objeto incluye:
  - `featured`: `true` si querés mostrarlo en los 3 destacados de `index.html`.
  - `categories`: etiquetas para los filtros de `proyectos.html` (`"Power BI"`, `"SQL"`, `"Python"`, `"Excel"`, `"RR. HH."`).
  - `tags`: tecnologías mostradas en la tarjeta y el modal.
  - `images`: capturas para el carrusel del modal (guardalas en `assets/img/`).
  - `repoUrl` y `demoUrl` (si todavía no hay demo, dejá `""`).
  - `es` y `en`: `title`, `shortDesc`, `problem`, `whatIDid` y `result`.

## Cómo editar otros textos, foto y CV

- **Textos generales y traducciones:** editá `index.html`, `proyectos.html` y el objeto `TRANSLATIONS` en `js/main.js`.
- **Foto de perfil:** guardala en `assets/img/foto.jpg` y actualizá el `src` en `index.html`.
- **CV descargable:** guardalo en `assets/cv/CV-Nicolas-Pereira.pdf`.
- **Contacto y Open Graph:** buscá los comentarios `<!-- TODO: ... -->` en `index.html` y `proyectos.html`.

## Cómo cambiar el color de acento

1. Abrí `css/styles.css`.
2. Modificá `--accent`, `--accent-hover`, `--accent-soft` y `--accent-border` tanto en `:root` (modo claro) como en `[data-theme="dark"]` (modo oscuro por defecto).

## Cómo publicarlo en GitHub Pages paso a paso

1. Creá un repositorio en GitHub (por ejemplo `portfolio` o `nBenjaminPr.github.io`).
2. Subí todos los archivos a la rama `main`:
   ```bash
   git add .
   git commit -m "Update portfolio structure and projects page"
   git branch -M main
   git push -u origin main
   ```
3. Entrá a **Settings → Pages** en tu repositorio.
4. En **Build and deployment**, seleccioná:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` y carpeta `/ (root)`
5. Guardá los cambios y esperá 1–2 minutos a que aparezca la URL pública.
6. Actualizá las etiquetas `og:url` y `og:image` en `index.html` y `proyectos.html` con esa URL final.
