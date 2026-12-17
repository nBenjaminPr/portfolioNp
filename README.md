# Portfolio Personal — Nicolás Benjamín Pereira

Portfolio web estático (HTML, CSS y JavaScript puros) listo para publicar en GitHub Pages con rutas relativas, selector de idioma ES/EN y modo claro/oscuro.

## Estructura de archivos

```text
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── img/       # Foto de perfil, favicon y capturas de proyectos
│   └── cv/        # Colocar aquí CV-Nicolas-Pereira.pdf
└── README.md
```

## Cómo editar los textos y archivos personales

1. **Textos e información personal (`index.html` y `js/main.js`):**
   - Buscá todos los comentarios `<!-- TODO: ... -->` en `index.html` y `// TODO: ...` en `js/main.js`.
   - Como el sitio es bilingüe (ES/EN) mediante atributos `data-i18n`, cada vez que modifiques un texto traducible en `index.html`, actualizá también su clave correspondiente dentro del objeto `TRANSLATIONS` en `js/main.js` (para `es` y `en`).
2. **Foto de perfil y capturas de proyectos (`assets/img/`):**
   - Guardá tu foto como `assets/img/foto.jpg` y actualizá el `src` en `index.html`.
   - Guardá las capturas de tus repositorios en `assets/img/` y actualizá el `src` en cada tarjeta de proyecto.
3. **CV descargable (`assets/cv/`):**
   - Guardá tu currículum en PDF como `assets/cv/CV-Nicolas-Pereira.pdf`.

## Cómo cambiar el color de acento

1. Abrí `css/styles.css`.
2. Al inicio del archivo, dentro de `:root`, editá las variables del color azul:

```css
:root {
  --accent: #2563eb;
  --accent-hover: #1d4ed8;
  --accent-soft: #eff6ff;
  --accent-border: #bfdbfe;
}
```

3. Si usás modo oscuro, ajustá también el bloque `[data-theme="dark"]` justo debajo.

## Cómo publicarlo en GitHub Pages paso a paso

1. Creá un repositorio nuevo en GitHub (por ejemplo, `portfolio` o `nBenjaminPr.github.io` si querés que quede en la raíz de tu usuario).
2. Subí todos los archivos del proyecto a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```
3. En GitHub, entrá a **Settings → Pages**.
4. En **Build and deployment**, elegí:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` y carpeta `/ (root)`
5. Hacé clic en **Save**. En 1–2 minutos GitHub te mostrará la URL pública del sitio.
6. Copiá esa URL final y actualizá las etiquetas `og:url` y `og:image` en `index.html`.
