/**
 * Catálogo de Proyectos (usado en index.html y proyectos.html)
 *
 * Para agregar un proyecto nuevo:
 * 1. Añadí un objeto al final de este array.
 * 2. Guardá sus capturas en assets/img/ y listalas en "images".
 * 3. Completá "repoUrl" y "demoUrl" (o dejá demoUrl en "" si todavía no está online).
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'people-analytics-portfolio',
    featured: true,
    // Categorías usadas en la barra de filtros de proyectos.html:
    // Valores soportados: "Power BI", "SQL", "Python", "Excel", "RR. HH."
    categories: ['Python', 'SQL', 'RR. HH.'],
    tags: ['Python', 'SQLite / SQLAlchemy', 'lifelines', 'scikit-learn', 'SHAP', 'Streamlit', 'Plotly', 'pytest'],
    repoUrl: 'https://github.com/nBenjaminPr/people-analytics-portfolio',
    // TODO: Agregar URL real de la demo desplegada (ej. Streamlit Community Cloud) cuando esté online
    demoUrl: '',
    // TODO: Reemplazar con capturas reales en assets/img/
    images: [
      {
        src: 'assets/img/proyecto-people-analytics.svg',
        altEs: 'Vista principal del dashboard de People Analytics en Streamlit',
        altEn: 'Main view of the People Analytics Streamlit dashboard'
      },
      {
        src: 'assets/img/proyecto-people-analytics-2.svg',
        altEs: 'Detalle de scoring de riesgo de rotación con SHAP',
        altEn: 'Turnover risk scoring detail with SHAP'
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
    featured: true,
    categories: ['Power BI', 'Excel'],
    tags: ['Power BI', 'Excel', 'Tablas dinámicas', 'KPIs'],
    repoUrl: 'https://github.com/nBenjaminPr/Proyecto-Business-Analytics',
    // TODO: Agregar URL real de la demo pública de Power BI cuando la publiques
    demoUrl: '',
    // TODO: Reemplazar con capturas reales en assets/img/
    images: [
      {
        src: 'assets/img/proyecto-business-analytics.svg',
        altEs: 'Dashboard interactivo en Power BI del proyecto Superstore',
        altEn: 'Interactive Power BI dashboard for the Superstore project'
      },
      {
        src: 'assets/img/proyecto-business-analytics-2.svg',
        altEs: 'Vista de análisis de ventas y rentabilidad por subcategoría',
        altEn: 'Sales and profitability breakdown by subcategory'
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
      result:
        'Copiers resultó ser la subcategoría más rentable, Tables generó pérdidas y Central América mostró alto potencial de crecimiento. KPIs del reporte: Ventas Totales 1,13 mil M, Ganancia Total 1,80 mil M, Ticket promedio 225,68 mil y Rentabilidad 158,99 %.'
    },
    en: {
      title: 'Sales & Profitability Analysis — Superstore',
      shortDesc:
        'I analyzed sales, profit, and profitability on the Superstore dataset to see which subcategories drive margin and where money was being lost.',
      problem:
        'Evaluating commercial performance across product categories and regions to spot growth opportunities and unprofitable lines.',
      whatIDid:
        'I built pivot tables and KPIs in Excel for the core breakdown, then created an interactive Power BI dashboard to explore revenue, profit margins, and regional performance.',
      result:
        'Copiers stood out as the most profitable subcategory, Tables showed losses, and Central America showed strong growth potential. Reported KPIs: Total Sales 1.13B, Total Profit 1.80B, Avg. Ticket 225.68K, Profitability 158.99%.'
    }
  },
  {
    id: 'canal-reclutamiento',
    featured: true,
    categories: ['Python', 'SQL', 'Power BI', 'Excel', 'RR. HH.'],
    tags: ['Python', 'R', 'SQL', 'Power BI', 'Excel'],
    repoUrl: 'https://github.com/nBenjaminPr/Canal_reclutamiento',
    // TODO: Agregar URL real de la demo cuando esté disponible
    demoUrl: '',
    // TODO: Reemplazar con capturas reales en assets/img/
    images: [
      {
        src: 'assets/img/proyecto-canal-reclutamiento.svg',
        altEs: 'Dashboard en Power BI sobre canales de reclutamiento',
        altEn: 'Power BI dashboard on recruitment channels'
      },
      {
        src: 'assets/img/proyecto-canal-reclutamiento-2.svg',
        altEs: 'Análisis de métricas en Python y SQL por canal de contratación',
        altEn: 'Python and SQL metrics analysis by recruitment channel'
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
  }
];
