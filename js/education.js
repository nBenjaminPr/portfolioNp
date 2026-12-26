/**
 * Formación académica, certificaciones e idiomas (ES / EN)
 *
 * Cada certificación usa:
 * { nombre, institucion, fecha, destacada: true/false, visible: true/false, link: "" }
 * (con variantes en español e inglés para nombre, institución y fecha).
 */
window.PORTFOLIO_EDUCATION = {
  degrees: [
    {
      es: {
        title: 'Licenciado en Recursos Humanos',
        place: 'Universidad del Norte Santo Tomás de Aquino · 2016 – 2021',
        tag: 'Grado'
      },
      en: {
        title: "Bachelor's Degree in Human Resources",
        place: 'Universidad del Norte Santo Tomás de Aquino · 2016 – 2021',
        tag: 'Degree'
      }
    }
  ],

  languages: [
    {
      es: { name: 'Español', level: 'Nativo' },
      en: { name: 'Spanish', level: 'Native' }
    },
    {
      es: { name: 'Inglés', level: 'Profesional (B1)' },
      en: { name: 'English', level: 'Professional working (B1)' }
    },
    {
      es: { name: 'Italiano', level: 'Limitado (A2)' },
      en: { name: 'Italian', level: 'Elementary (A2)' }
    }
  ],

  certifications: [
    // ==================== DESTACADAS Y VISIBLES ====================
    {
      es: {
        nombre: 'Selección IT',
        institucion: 'ConexionHR',
        fecha: 'Abr 2026'
      },
      en: {
        nombre: 'IT Recruitment',
        institucion: 'ConexionHR',
        fecha: 'Apr 2026'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Selección IT Avanzado',
        institucion: 'ConexionHR',
        fecha: 'Fecha pendiente' // TODO: confirmar fecha
      },
      en: {
        nombre: 'Advanced IT Recruitment',
        institucion: 'ConexionHR',
        fecha: 'Date pending' // TODO: confirmar fecha
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Curso IA (GPT) para Recruiters',
        institucion: 'ConexionHR',
        fecha: 'Fecha pendiente' // TODO: confirmar fecha
      },
      en: {
        nombre: 'AI (GPT) for Recruiters',
        institucion: 'ConexionHR',
        fecha: 'Date pending' // TODO: confirmar fecha
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Selección de personal generalista',
        institucion: 'ConexionHR',
        fecha: 'Fecha pendiente' // TODO: confirmar fecha
      },
      en: {
        nombre: 'Generalist Personnel Selection',
        institucion: 'ConexionHR',
        fecha: 'Date pending' // TODO: confirmar fecha
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Business Intelligence Consulting',
        institucion: 'Talento Tech · Ministerio de Educación CABA',
        fecha: 'Ene 2026'
      },
      en: {
        nombre: 'Business Intelligence Consulting',
        institucion: 'Talento Tech · Ministry of Education CABA',
        fecha: 'Jan 2026'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      // TODO: confirmar si es el mismo programa que Business Intelligence Consulting (Talento Tech); si lo es, unificarlos
      es: {
        nombre: 'Business Intelligence',
        institucion: 'Agencia de Habilidades para el Futuro',
        fecha: 'Dic 2025'
      },
      en: {
        nombre: 'Business Intelligence',
        institucion: 'Agencia de Habilidades para el Futuro',
        fecha: 'Dec 2025'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Introducción a la Ciberseguridad',
        institucion: 'Cisco Networking Academy',
        fecha: 'Ago 2025'
      },
      en: {
        nombre: 'Introduction to Cybersecurity',
        institucion: 'Cisco Networking Academy',
        fecha: 'Aug 2025'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Tu primera experiencia como analista de datos',
        institucion: 'Data Science For Business',
        fecha: 'Jul 2025'
      },
      en: {
        nombre: 'Your First Experience as a Data Analyst',
        institucion: 'Data Science For Business',
        fecha: 'Jul 2025'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Especialización en People Analytics',
        institucion: 'Academia HumanosReales',
        fecha: 'Jun 2025'
      },
      en: {
        nombre: 'People Analytics Specialization',
        institucion: 'Academia HumanosReales',
        fecha: 'Jun 2025'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Curso Avanzado de Excel, Análisis y Visualización de Datos',
        institucion: 'Código Facilito',
        fecha: 'May 2025'
      },
      en: {
        nombre: 'Advanced Excel, Data Analysis & Visualization',
        institucion: 'Código Facilito',
        fecha: 'May 2025'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Programación con Python para el análisis de datos',
        institucion: 'Desafío Latam',
        fecha: 'Feb 2025'
      },
      en: {
        nombre: 'Python Programming for Data Analysis',
        institucion: 'Desafío Latam',
        fecha: 'Feb 2025'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'SQL interactivo',
        institucion: 'Desafío Latam',
        fecha: 'Ene 2025'
      },
      en: {
        nombre: 'Interactive SQL',
        institucion: 'Desafío Latam',
        fecha: 'Jan 2025'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Acelerador de Carrera con Power BI',
        institucion: 'ZAKIDATA',
        fecha: 'Nov 2024'
      },
      en: {
        nombre: 'Power BI Career Accelerator',
        institucion: 'ZAKIDATA',
        fecha: 'Nov 2024'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Selección de Perfiles IT',
        institucion: 'EducacionIT',
        fecha: 'Nov 2023'
      },
      en: {
        nombre: 'IT Profile Recruitment',
        institucion: 'EducacionIT',
        fecha: 'Nov 2023'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Web Developer',
        institucion: 'RollingCode',
        fecha: 'Mar 2023'
      },
      en: {
        nombre: 'Web Developer',
        institucion: 'RollingCode',
        fecha: 'Mar 2023'
      },
      destacada: true,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },

    // ==================== VISIBLES BAJO "VER MÁS FORMACIÓN" ====================
    {
      es: {
        nombre: 'Python y Estructura de Datos en Python y type hints',
        institucion: 'Código Facilito',
        fecha: 'May 2025'
      },
      en: {
        nombre: 'Python, Data Structures & Type Hints',
        institucion: 'Código Facilito',
        fecha: 'May 2025'
      },
      destacada: false,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Python, Ciencia de Datos, Excel y Power BI',
        institucion: 'Santander Open Academy',
        fecha: 'Oct 2024'
      },
      en: {
        nombre: 'Python, Data Science, Excel & Power BI',
        institucion: 'Santander Open Academy',
        fecha: 'Oct 2024'
      },
      destacada: false,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Semana Excel imparable',
        institucion: 'Hazlo con Excel',
        fecha: 'Nov 2024'
      },
      en: {
        nombre: 'Unstoppable Excel Week',
        institucion: 'Hazlo con Excel',
        fecha: 'Nov 2024'
      },
      destacada: false,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Obtener datos en Power BI y Power BI Data',
        institucion: 'Microsoft',
        fecha: 'Sept – Oct 2024'
      },
      en: {
        nombre: 'Get Data in Power BI & Power BI Data',
        institucion: 'Microsoft',
        fecha: 'Sep – Oct 2024'
      },
      destacada: false,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Big Data',
        institucion: 'Secretaría de Trabajo',
        fecha: 'Oct 2024'
      },
      en: {
        nombre: 'Big Data',
        institucion: 'Secretaría de Trabajo',
        fecha: 'Oct 2024'
      },
      destacada: false,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Gestión ágil de proyectos con Trello',
        institucion: 'Secretaría de Innovación',
        fecha: 'Oct 2024'
      },
      en: {
        nombre: 'Agile Project Management with Trello',
        institucion: 'Secretaría de Innovación',
        fecha: 'Oct 2024'
      },
      destacada: false,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'Excel para gestión de RR. HH.',
        institucion: 'Escencial Consultora',
        fecha: 'May 2024'
      },
      en: {
        nombre: 'Excel for HR Management',
        institucion: 'Escencial Consultora',
        fecha: 'May 2024'
      },
      destacada: false,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },
    {
      es: {
        nombre: 'JavaScript desde cero, Scrum Fundamentos y De Programador Junior a Senior',
        institucion: 'EducacionIT',
        fecha: 'Nov 2023 – Ene 2024'
      },
      en: {
        nombre: 'JavaScript from Scratch, Scrum Fundamentals & Junior to Senior Developer',
        institucion: 'EducacionIT',
        fecha: 'Nov 2023 – Jan 2024'
      },
      destacada: false,
      visible: true,
      link: '' // TODO: agregar link de credencial
    },

    // ==================== OCULTAS (visible: false) ====================
    {
      es: { nombre: 'Contenido de Redes Sociales', institucion: '', fecha: '' },
      en: { nombre: 'Social Media Content', institucion: '', fecha: '' },
      destacada: false,
      visible: false,
      link: ''
    },
    {
      es: { nombre: 'Estrategias de Marketing Digital', institucion: '', fecha: '' },
      en: { nombre: 'Digital Marketing Strategies', institucion: '', fecha: '' },
      destacada: false,
      visible: false,
      link: ''
    },
    {
      es: { nombre: 'eCommerce Manager', institucion: '', fecha: '' },
      en: { nombre: 'eCommerce Manager', institucion: '', fecha: '' },
      destacada: false,
      visible: false,
      link: ''
    },
    {
      es: { nombre: 'Crypto Lemon', institucion: '', fecha: '' },
      en: { nombre: 'Crypto Lemon', institucion: '', fecha: '' },
      destacada: false,
      visible: false,
      link: ''
    },
    {
      es: { nombre: '8º Congreso Argentino de RR. HH.', institucion: '', fecha: '' },
      en: { nombre: '8th Argentine HR Congress', institucion: '', fecha: '' },
      destacada: false,
      visible: false,
      link: ''
    }
  ]
};
