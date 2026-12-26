# Pendientes para completar (TODO)

Lista de datos reales y ajustes que quedaron marcados con `TODO` o `[EDITAR]` para que los completes con información verificada:

1. **Dominio final (`https://TU-DOMINIO`)**
   - Archivos: `index.html`, `proyectos.html`, `sitemap.xml`, `robots.txt`.
   - Acción: reemplazar `https://TU-DOMINIO` por tu URL final publicada (por ejemplo, `https://nbenjaminpr.github.io/portfolioNp`) en las etiquetas `og:url`, `og:image`, `twitter:image`, el JSON-LD de `Person`, `sitemap.xml` y `robots.txt`.

2. **URL real de LinkedIn (`EDITAR-URL-REAL`)**
   - Archivos: `index.html` (enlace de contacto y JSON-LD `sameAs`) y `assets/cv/CV-Nicolas-Pereira.pdf`.
   - Acción: unificar la URL exacta de tu perfil de LinkedIn (en el CV actual figura `...-lic-en-rrh` sin guion entre nombre y segundo nombre, y en la web anterior figuraba `...-lic-en-rrhh`).

3. **Valores corregidos del proyecto Superstore**
   - Archivo: `js/projects.js` (`proyecto-business-analytics`, campo `result` en `es` y `en`).
   - Acción: verificar en tu archivo de Power BI los valores reales de Ventas Totales, Ganancia Total, Ticket promedio y Rentabilidad (se quitaron las cifras anteriores porque la ganancia superaba a las ventas) y cargarlos en `result`.

4. **Nuevas capturas de proyectos (especialmente Superstore KPIs)**
   - Carpeta: `assets/img/projects/business-analytics/` (ver instrucciones en `assets/img/LEEME.txt`).
   - Acción: reemplazar `01.jpg` por las nuevas capturas de KPIs de Superstore y sumar `02.jpg`, `resultados-01.jpg`, etc., si corresponde.

5. **Demo en vivo de People Analytics (Streamlit Community Cloud)**
   - Archivo: `js/projects.js` (`people-analytics-portfolio`, campo `demoUrl`).
   - Acción: publicar la app en Streamlit Community Cloud y pegar la URL en `demoUrl` para que el botón **Ver demo** aparezca automáticamente en el modal.

6. **Casos reales de automatización en "Qué puedo hacer"**
   - Archivos: `index.html` (`#que-puedo-hacer`) y `js/main.js` (`services.s3Evidence` en `es` y `en`).
   - Acción: confirmar los tres casos mencionados (recordatorios de cumpleaños, control de dotación, cálculo de horas extras) y agregar métricas reales si querés destacar algún resultado.

7. **Habilidades de Programación a confirmar**
   - Archivo: `index.html` (`#habilidades`).
   - Acción: confirmar si mantenés `R (tidyverse, ggplot2)`, `Google Apps Script`, `scikit-learn & SHAP` y `pytest` (todos están respaldados por tus proyectos o experiencia actual).

8. **Certificaciones: fechas, unificación y links de credenciales**
   - Archivo: `js/education.js`.
   - Acción:
     - Completar la fecha real de: *Selección IT Avanzado*, *Curso IA (GPT) para Recruiters* y *Selección de personal generalista* (ConexionHR).
     - Confirmar si *Business Intelligence Consulting* (Talento Tech · ene 2026) y *Business Intelligence* (Agencia de Habilidades para el Futuro · dic 2025) corresponden al mismo programa; si es así, unificarlos en un solo ítem.
     - Completar el campo `link` de cada certificación cuando tengas las URLs de las credenciales.

9. **Imagen Open Graph (`og-image.jpg`)**
   - Archivo: `assets/img/og/og-image.jpg` (1200 × 630 px).
   - Acción: se generó una versión base con la paleta nueva y sin dominio impreso; revisala visualmente y reemplazala si querés ajustarla antes de validar con LinkedIn Post Inspector.

10. **Revisión del inglés y CV en inglés**
    - Archivos: `js/main.js`, `js/education.js`, `js/experience.js`, `js/projects.js`, `js/ai-tools.js` y `assets/cv/`.
    - Acción: revisar las traducciones al inglés y, si aplicás a búsquedas internacionales, sumar la versión en inglés de tu CV en `assets/cv/`.
