# Portfolio Personal — Nicolás Benjamín Pereira

Portfolio web estático bilingüe (**ES / EN**) enfocado en **RR. HH., People Analytics, análisis de datos y automatización**, construido con HTML, CSS y JavaScript puros y listo para desplegar en **GitHub Pages**.

## Características principales

- **Bilingüe completo (ES / EN)** con detección automática del idioma del navegador y selector manual.
- **Modo oscuro por defecto** con opción de cambio a modo claro (preferencia guardada en `localStorage`).
- **Experiencia desplegable** en línea de tiempo y sección de **Formación e idiomas**.
- **Habilidades organizadas por pestañas** (`Datos y BI`, `Programación`, `RR. HH.`).
- **Catálogo de proyectos** en `proyectos.html` con filtros por tecnología/área, buscador en tiempo real y modal accesible con carrusel de capturas.
- **Metadatos Open Graph / Twitter Card** configurados con imagen de vista previa (`1200×630 px`) para compartir en LinkedIn y otras redes.
- **Accesibilidad**: *skip link*, navegación por teclado, foco visible y soporte para `prefers-reduced-motion`.

## Proyectos incluidos

1. **People Analytics — Retención de Talento IT Remoto** (`Python`, `SQLite / SQLAlchemy`, `lifelines`, `scikit-learn`, `SHAP`, `Streamlit`, `Plotly`, `pytest`).
2. **Análisis de Ventas y Rentabilidad — Superstore** (`Power BI`, `Excel`, `KPIs`).
3. **Análisis de Canales de Reclutamiento** (`Python`, `R`, `SQL`, `Power BI`, `Excel`).

## Estructura del proyecto

```text
├── index.html          # Página principal
├── proyectos.html      # Catálogo completo con filtros y buscador
├── css/
│   └── styles.css      # Estilos, variables de tema y diseño responsive
├── js/
│   ├── experience.js   # Experiencia laboral (ES / EN)
│   ├── education.js    # Formación académica e idiomas (ES / EN)
│   ├── projects.js     # Catálogo de proyectos y capturas (ES / EN)
│   └── main.js         # Traducciones, tema, filtros, modal e interacciones
└── assets/
    ├── img/            # Foto de perfil, favicon, capturas y og-preview.png
    └── cv/             # CV-Nicolas-Pereira.pdf
```

## Publicación en GitHub Pages

1. Inicializá el repositorio **dentro de esta carpeta** y subilo a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "Publish portfolio ready for recruiters"
   git branch -M main
   git remote add origin https://github.com/nBenjaminPr/<nombre-del-repo>.git
   git push -u origin main
   ```
2. En GitHub, entrá a **Settings → Pages**.
3. En **Build and deployment**, elegí:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / carpeta `/ (root)`
4. Si el repositorio **no** se llama `nBenjaminPr.github.io`, actualizá las etiquetas `og:url`, `og:image` y `twitter:image` en `index.html` y `proyectos.html` con la ruta del repositorio (ej.: `https://nbenjaminpr.github.io/<nombre-del-repo>/`).
5. Validá la vista previa del enlace en [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) antes de compartirlo.
