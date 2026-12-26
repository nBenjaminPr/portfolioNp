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
    featured: true,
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
    id: 'encuestas-15i',
    featured: false,
    categories: ['Formación'],
    tags: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
    // TODO: agregar link al repositorio y al deploy de Encuestas 15i
    repoUrl: '',
    demoUrl: '',
    images: [
      {
        src: 'assets/img/projects/encuestas-15i/01.jpg',
        width: 1600,
        height: 900,
        altEs: 'Captura de la aplicación web Encuestas 15i',
        altEn: 'Screenshot of the Encuestas 15i web application'
      }
    ],
    es: {
      title: 'Encuestas 15i (ene–feb 2023, RollingCode School)',
      shortDesc:
        'Aplicación web interactiva para crear, responder y analizar encuestas online. Proyecto Full Stack colaborativo: construí el front-end con React y JavaScript, desarrollé la lógica de back-end con Node.js y trabajé con MongoDB como base de datos.',
      problem:
        'Crear, responder y analizar encuestas online en una aplicación web colaborativa.',
      whatIDid:
        'Construí el front-end con React y JavaScript, desarrollé la lógica de back-end con Node.js y trabajé con MongoDB como base de datos.',
      result:
        'Proyecto Full Stack colaborativo realizado en RollingCode School (ene–feb 2023).'
    },
    en: {
      title: 'Encuestas 15i (Jan–Feb 2023, RollingCode School)',
      shortDesc:
        'Interactive web application to create, complete and analyze online surveys. Collaborative Full Stack project: I built the front-end with React and JavaScript, developed back-end functionality with Node.js and worked with MongoDB for data management.',
      problem:
        'Create, complete, and analyze online surveys in a collaborative web application.',
      whatIDid:
        'Built the front-end with React and JavaScript, developed back-end functionality with Node.js, and worked with MongoDB for data management.',
      result:
        'Collaborative Full Stack project built at RollingCode School (Jan–Feb 2023).'
    }
  },
  {
    id: 'rolling-games',
    featured: false,
    categories: ['Formación'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    // TODO: agregar link al repositorio y al deploy de Rolling Games
    repoUrl: '',
    demoUrl: '',
    images: [
      {
        src: 'assets/img/projects/rolling-games/01.jpg',
        width: 1600,
        height: 900,
        altEs: 'Captura del sitio web responsive Rolling Games',
        altEn: 'Screenshot of the Rolling Games responsive website'
      }
    ],
    es: {
      title: 'Rolling Games (nov–dic 2022, RollingCode School)',
      shortDesc:
        'Sitio web responsive de videojuegos, pensado para descubrir productos e interactuar con el usuario. Desarrollé el front-end con HTML, CSS y JavaScript, con interfaces adaptables y elementos interactivos.',
      problem:
        'Ofrecer un sitio web responsive de videojuegos enfocado en descubrir productos e interactuar con el usuario.',
      whatIDid:
        'Desarrollé el front-end con HTML, CSS y JavaScript, con interfaces adaptables y elementos interactivos.',
      result:
        'Proyecto de formación Full Stack realizado en RollingCode School (nov–dic 2022).'
    },
    en: {
      title: 'Rolling Games (Nov–Dec 2022, RollingCode School)',
      shortDesc:
        'Responsive video game website focused on product discovery and user interaction. I built the front-end with HTML, CSS and JavaScript, with responsive interfaces and interactive elements.',
      problem:
        'Provide a responsive video game website focused on product discovery and user interaction.',
      whatIDid:
        'Built the front-end with HTML, CSS, and JavaScript, with responsive interfaces and interactive elements.',
      result:
        'Full Stack training project built at RollingCode School (Nov–Dec 2022).'
    }
  }
];
