/**
 * Catálogo de Proyectos (usado en index.html y proyectos.html)
 *
 * Convención de imágenes:
 * - Carpeta por proyecto: assets/img/projects/<slug>/
 * - Portada y primer slide: 01.jpg, luego 02.jpg...
 * - Resultados (opcional): resultados-01.jpg...
 * - Si una imagen falta, se muestra un placeholder "Imagen pendiente".
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'people-analytics-portfolio',
    featured: true,
    categories: ['Python', 'SQL', 'RR. HH.'],
    tags: [
      'Python',
      'SQLite / SQLAlchemy',
      'Análisis de supervivencia (lifelines)',
      'scikit-learn',
      'SHAP',
      'Streamlit',
      'Plotly',
      'pytest'
    ],
    repoUrl: 'https://github.com/nBenjaminPr/people-analytics-portfolio',
    demoUrl: '', // TODO: publicar demo en Streamlit Community Cloud y pegar la URL aquí
    images: [
      {
        src: 'assets/img/projects/people-analytics/01.jpg',
        width: 1377,
        height: 806,
        altEs: 'Dashboard de dotación de People Analytics: empleados activos por área, modalidad de trabajo, seniority y rango etario',
        altEn: 'People Analytics headcount dashboard showing active employees by department, work mode, seniority, and age group'
      },
      {
        src: 'assets/img/projects/people-analytics/02.jpg',
        width: 1600,
        height: 777,
        altEs: 'Tablero ejecutivo de People Analytics con KPIs de dotación, rotación, retención Kaplan-Meier y evolución mensual',
        altEn: 'People Analytics executive dashboard with KPIs for headcount, turnover, Kaplan-Meier retention, and monthly trends'
      }
    ],
    es: {
      title: 'People Analytics — Retención de Talento IT Remoto',
      shortDesc:
        'Armé este proyecto de punta a punta para entender por qué se va el talento IT en modalidad remota y detectar a tiempo qué personas tienen mayor riesgo de rotación.',
      problem:
        'En equipos tecnológicos remotos, la rotación voluntaria en roles clave frena las entregas y encarece los reemplazos. Quise responder cómo está compuesta la nómina y la equidad salarial, cuándo y por qué se producen bajas y qué factores explican el riesgo individual.',
      whatIDid:
        'Generé una nómina 100 % sintética y anonimizada (850 registros con Faker), construí el flujo ETL en Python hacia SQLite con SQLAlchemy, modelé supervivencia con lifelines (Kaplan-Meier, Log-Rank y Cox PH), entrené un Random Forest con explicabilidad SHAP y lo integré en una app multipágina en Streamlit con 27 tests en pytest.',
      result:
        'Sobre 850 registros sintéticos (719 activos, 131 bajas; 15,41 % de rotación global): retención Kaplan-Meier a 12 meses del 93,75 %, Cox PH C-index de 0,7276, modelo RF + SHAP con ROC-AUC de 0,8212 y 27 tests pasando en pytest.'
    },
    en: {
      title: 'People Analytics — Remote Tech Talent Retention',
      shortDesc:
        'I built this end-to-end project to understand why remote tech talent leaves and how to spot retention risks early with clear explanations.',
      problem:
        'In remote tech teams, voluntary turnover in key roles slows delivery and raises hiring costs. I wanted to answer how headcount and pay equity look, when and why people leave, and which factors explain individual attrition risk.',
      whatIDid:
        'I generated a 100% synthetic, anonymized workforce dataset (850 records with Faker), built a Python ETL pipeline into SQLite via SQLAlchemy, ran survival analysis with lifelines (Kaplan-Meier, Log-Rank, Cox PH), trained a Random Forest with SHAP explainability, and shipped a multipage Streamlit app backed by 27 pytest checks.',
      result:
        'Across 850 synthetic records (719 active, 131 departures; 15.41% overall turnover): 93.75% 12-month Kaplan-Meier retention, Cox PH C-index of 0.7276, RF + SHAP ROC-AUC of 0.8212, and all 27 pytest checks passing.'
    }
  },
  {
    id: 'proyecto-business-analytics',
    featured: false,
    categories: ['Power BI', 'Excel'],
    tags: ['Power BI', 'Excel', 'Tablas dinámicas', 'KPIs'],
    tagsEn: ['Power BI', 'Excel', 'Pivot tables', 'KPIs'],
    repoUrl: 'https://github.com/nBenjaminPr/Proyecto-Business-Analytics',
    demoUrl: '',
    // TODO: reemplazar 01.jpg con las nuevas capturas de KPIs en assets/img/projects/business-analytics/
    images: [
      {
        src: 'assets/img/projects/business-analytics/01.jpg',
        width: 1480,
        height: 828,
        altEs: 'Dashboard de Power BI de Superstore con ventas, ganancias, desglose por subcategoría y mapa regional',
        altEn: 'Superstore Power BI dashboard with sales, profit, subcategory breakdown, and regional map'
      }
    ],
    es: {
      title: 'Análisis de Ventas y Rentabilidad — Superstore',
      shortDesc:
        'Analicé ventas, ganancias y rentabilidad sobre el dataset Superstore para identificar qué subcategorías dejan mayor margen y dónde se estaban produciendo pérdidas.',
      problem:
        'Entender el rendimiento comercial por categoría y región para detectar oportunidades de crecimiento y líneas de producto poco rentables.',
      whatIDid:
        'Calculé KPIs y armé tablas dinámicas en Excel para estructurar el análisis inicial, y luego construí un dashboard interactivo en Power BI para explorar ventas, márgenes y comportamiento por región.',
      // TODO: cargar los valores verificados de Ventas Totales, Ganancia Total, Ticket promedio y Rentabilidad
      result:
        'Copiers resultó ser la subcategoría más rentable, Tables generó pérdidas y Central América mostró alto potencial de crecimiento. Métricas detalladas del tablero en revisión.'
    },
    en: {
      title: 'Sales & Profitability Analysis — Superstore',
      shortDesc:
        'I analyzed sales, profit, and profitability on the Superstore dataset to see which subcategories drive margin and where money was being lost.',
      problem:
        'Evaluating commercial performance across product categories and regions to spot growth opportunities and unprofitable lines.',
      whatIDid:
        'I built pivot tables and KPIs in Excel for the core breakdown, then created an interactive Power BI dashboard to explore revenue, profit margins, and regional performance.',
      // TODO: add verified Total Sales, Total Profit, Avg. Ticket, and Profitability values
      result:
        'Copiers stood out as the most profitable subcategory, Tables showed losses, and Central America showed strong growth potential. Detailed dashboard metrics under review.'
    }
  },
  {
    id: 'canal-reclutamiento',
    featured: true,
    categories: ['Python', 'SQL', 'Power BI', 'Excel', 'RR. HH.'],
    tags: ['Python', 'R', 'SQL', 'Power BI', 'Excel'],
    repoUrl: 'https://github.com/nBenjaminPr/Canal_reclutamiento',
    demoUrl: '',
    images: [
      {
        src: 'assets/img/projects/canal-reclutamiento/01.jpg',
        width: 1537,
        height: 862,
        altEs: 'Dashboard de Power BI de canales de reclutamiento con filtros por país y canal, KPIs, tabla salarial, mapa mundial y gráficos de satisfacción y desempeño',
        altEn: 'Recruitment channel Power BI dashboard with country and channel filters, KPIs, salary table, world map, and satisfaction and performance charts'
      }
    ],
    es: {
      title: 'Análisis de Canales de Reclutamiento',
      shortDesc:
        'Estudié las fuentes de contratación de una empresa para ver si el canal por el que entra una persona se relaciona con su salario, su satisfacción y su sentimiento laboral.',
      problem:
        'Evaluar la efectividad real de cada canal de reclutamiento más allá de la cantidad de ingresos, cruzándolo con compensación y clima.',
      whatIDid:
        'Limpié y exploré Dataset_RRHH.xlsx en Python, escribí consultas en SQL para obtener métricas por canal, clasifiqué rangos salariales y sentimiento en R (tidyverse y ggplot2) y armé un tablero interactivo en Power BI.',
      result:
        'Identifiqué los canales más efectivos en términos de salario y satisfacción, correlaciones significativas entre el canal de reclutamiento y el sentimiento del empleado, y un dashboard en Power BI para apoyar decisiones en RR. HH.'
    },
    en: {
      title: 'Recruitment Channel Analytics',
      shortDesc:
        'I analyzed a company’s hiring sources to see whether recruitment channels relate to employee pay, job satisfaction, and workplace sentiment.',
      problem:
        'Measuring the real effectiveness of each recruiting channel beyond headcount volume by connecting it with compensation and employee experience.',
      whatIDid:
        'I cleaned and explored Dataset_RRHH.xlsx in Python, wrote SQL queries for channel-level metrics, grouped salary tiers and analyzed sentiment in R (tidyverse and ggplot2), and built an interactive Power BI dashboard.',
      result:
        'Pinpointed the most effective channels in terms of salary and satisfaction, found significant correlations between hiring channel and employee sentiment, and delivered a Power BI dashboard for HR decision-making.'
    }
  },
  {
    id: 'analisis-ventas-powerbi',
    featured: true,
    categories: ['Power BI', 'SQL', 'Excel'],
    tags: ['Power BI', 'DAX', 'Power Query', 'SQL', 'Excel', 'Mapas de Bing'],
    tagsEn: ['Power BI', 'DAX', 'Power Query', 'SQL', 'Excel', 'Bing Maps'],
    repoUrl: 'https://github.com/nBenjaminPr/Analisis_Ventas',
    demoUrl: '',
    images: [
      {
        // TODO: subir captura a assets/img/projects/analisis-ventas-powerbi/01.jpg
        src: 'assets/img/projects/analisis-ventas-powerbi/01.jpg',
        width: 1600,
        height: 900,
        altEs: 'Dashboard interactivo de Power BI de análisis de ventas con facturación total, marcas, categorías y mapa por continente',
        altEn: 'Interactive Power BI sales analysis dashboard showing total revenue, brands, categories, and continent map'
      }
    ],
    es: {
      title: 'Análisis de Ventas — Dashboard Power BI',
      shortDesc:
        'Dashboard interactivo en Power BI para analizar facturación, productos vendidos, categorías, marcas y distribución geográfica entre junio de 2020 y agosto de 2022.',
      problem:
        'Visualizar tendencias de ventas a lo largo del tiempo y detectar qué marcas, categorías y continentes concentran la facturación para apoyar decisiones comerciales.',
      whatIDid:
        'Limpié y preparé los datos en Excel y Power Query, consulté la base con SQL, creé medidas en DAX y armé el informe en Power BI con Mapas de Bing, desgloses por marca y categoría y evolución mensual.',
      result:
        'Facturación acumulada de $6,995,302. Producto más vendido: Lente Leica Vario-APO. Marcas destacadas: Microsoft ($2,15 millones) y Sonos ($1,79 millones). Picos estacionales en diciembre de 2020 y junio-julio de 2022, con mayor presencia en América del Norte, Europa y Asia.'
    },
    en: {
      title: 'Sales Analysis — Power BI Dashboard',
      shortDesc:
        'Interactive Power BI dashboard to analyze revenue, units sold, categories, brands, and geographic distribution from June 2020 to August 2022.',
      problem:
        'Track sales trends over time and identify which brands, categories, and continents drive revenue to support commercial decisions.',
      whatIDid:
        'Cleaned and shaped data in Excel and Power Query, wrote SQL queries, built DAX measures, and designed the Power BI report with Bing Maps, brand and category breakdowns, and monthly trends.',
      result:
        'Total accumulated revenue of $6,995,302. Top-selling product: Leica Vario-APO lens. Leading brands: Microsoft ($2.15M) and Sonos ($1.79M). Seasonal peaks in December 2020 and June–July 2022, with strongest presence in North America, Europe, and Asia.'
    }
  }
];
