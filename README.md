# Portfolio Personal — Nicolás Benjamín Pereira

Portfolio web estático bilingüe (**ES / EN**) enfocado en **People Analytics, Datos, Automatización de RR. HH. e IT Recruiting**, construido con HTML, CSS y JavaScript puros y listo para desplegar en **GitHub Pages**.

## Características principales

- **Bilingüe completo (ES / EN)** con detección automática del idioma del navegador y selector manual.
- **Modo oscuro por defecto** con opción de cambio a modo claro (preferencia guardada en `localStorage`).
- **Estética editorial cálida y sobria**: tipografía serif de display (`Fraunces`) combinada con `DM Sans`, paleta con un único acento azul y contraste verificado.
- **Secciones clave**: Hero editorial, Sobre mí, Qué puedo hacer, Experiencia desplegable (puesto actual abierto por defecto), Formación y certificaciones con botón *"Ver más formación"*, Habilidades visibles en 3 columnas, IA y automatización, Proyectos destacados y Contacto.
- **Catálogo de proyectos** en `proyectos.html` con filtros por tecnología/área, buscador en tiempo real y modal accesible con carrusel de capturas y fallback si falta una imagen.
- **SEO y metadatos**: JSON-LD de `Person`, `sitemap.xml`, `robots.txt`, `theme-color`, Open Graph y Twitter Card (`1200×630 px`).

## Estructura del proyecto

```text
├── index.html             # Página principal
├── proyectos.html         # Catálogo completo con filtros y buscador
├── sitemap.xml            # Mapa del sitio para buscadores
├── robots.txt             # Reglas de rastreo
├── PENDIENTES.md          # Lista de TODOs para completar con datos reales
├── css/
│   └── styles.css         # Paleta editorial, tipografía y diseño responsive
├── js/
│   ├── experience.js      # Experiencia laboral (ES / EN)
│   ├── education.js       # Título, idiomas y certificaciones (ES / EN)
│   ├── ai-tools.js        # Herramientas de IA y automatización (ES / EN)
│   ├── projects.js        # Catálogo de proyectos y capturas (ES / EN)
│   └── main.js            # Traducciones, tema, renderizado, filtros y modal
└── assets/
    ├── img/
    │   ├── LEEME.txt      # Convención de nombres y pesos de imágenes
    │   ├── profile/       # Foto de perfil (foto.jpg)
    │   ├── og/            # Vista previa Open Graph (og-image.jpg)
    │   └── projects/      # Capturas organizadas por proyecto
    └── cv/                # CV-Nicolas-Pereira.pdf
```

## Cómo actualizar el contenido

### 1. Agregar o editar proyectos (`js/projects.js`)
1. Guardá las capturas optimizadas (JPG/WebP, máx. 1600 px de ancho, menos de 400 KB) en `assets/img/projects/<slug>/` usando `01.jpg`, `02.jpg`, etc. (ver `assets/img/LEEME.txt`).
2. Copiá un objeto dentro de `window.PORTFOLIO_PROJECTS` en `js/projects.js` y completá `id`, `featured`, `categories`, `tags`, `repoUrl`, `demoUrl` (si está vacío, el botón *Ver demo* se oculta automáticamente), `images` y los textos en `es` y `en`.

### 2. Agregar o actualizar certificaciones (`js/education.js`)
Cada certificación dentro de `window.PORTFOLIO_EDUCATION.certifications` sigue esta estructura:
```js
{
  es: { nombre: '...', institucion: '...', fecha: '...' },
  en: { nombre: '...', institucion: '...', fecha: '...' },
  destacada: true, // true = visible de entrada; false = bajo "Ver más formación"
  visible: true,   // false = se conserva en el archivo pero no se muestra
  link: ''         // URL de la credencial (si está vacío, no muestra botón)
}
```

### 3. Editar servicios ("Qué puedo hacer")
- Los textos visibles iniciales están en `index.html` dentro de `#que-puedo-hacer`.
- Las traducciones en español e inglés están en `js/main.js` dentro de `TRANSLATIONS.es.services` y `TRANSLATIONS.en.services`.

### 4. Agregar herramientas de IA (`js/ai-tools.js`)
Agregá un objeto en `window.PORTFOLIO_AI_TOOLS` con `id`, `name` y las descripciones en `es.desc` y `en.desc`. La nota aclaratoria final se edita en `TRANSLATIONS.<lang>.aiTools.disclaimer` dentro de `js/main.js`.

## Publicación en GitHub Pages

1. Revisá `PENDIENTES.md` para reemplazar `https://TU-DOMINIO` y completar los `TODO`.
2. Subí los cambios a la rama `main` de tu repositorio.
3. En GitHub, entrá a **Settings → Pages** y elegí **Deploy from a branch** (`main` / `/ (root)`).
4. Validá la vista previa del enlace en [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) antes de compartirlo.
