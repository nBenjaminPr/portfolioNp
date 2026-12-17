/**
 * Datos de Formación Académica, Cursos, Certificaciones e Idiomas
 * <!-- TODO: completar y verificar con mi CV -->
 *
 * Podés sumar o editar elementos dentro de cada categoría sin tocar el HTML.
 */
window.PORTFOLIO_EDUCATION = {
  studies: [
    {
      // TODO: Completar institución y fechas reales según tu CV
      es: {
        title: 'Licenciatura en Recursos Humanos',
        institution: '[TODO: Universidad / Institución]',
        period: '[TODO: Año inicio – Año egreso]',
        detail: 'Formación de grado en gestión de personas, administración de personal, compensaciones y desarrollo organizacional.'
      },
      en: {
        title: "Bachelor's Degree in Human Resources",
        institution: '[TODO: University / Institution]',
        period: '[TODO: Start year – Graduation year]',
        detail: 'Undergraduate degree covering people operations, compensation, recruiting, and organizational development.'
      }
    },
    {
      // TODO: Completar institución, enfoque y fechas reales según tu CV
      es: {
        title: 'Formación en Programación Full Stack',
        institution: '[TODO: Institución / Programa]',
        period: '[TODO: Año]',
        detail: 'Formación práctica en desarrollo web y bases de datos para construir soluciones propias y automatizar tareas.'
      },
      en: {
        title: 'Full Stack Programming Training',
        institution: '[TODO: Institution / Program]',
        period: '[TODO: Year]',
        detail: 'Hands-on training in web development and databases to build practical tools and automate workflows.'
      }
    }
  ],

  complementary: [
    {
      // TODO: Agregar cursos o capacitaciones reales de tu CV (ej. SQL, Power BI, Python, Payroll)
      es: {
        title: '[TODO: Curso / Capacitación complementaria]',
        institution: '[TODO: Plataforma o institución]',
        period: '[TODO: Año]'
      },
      en: {
        title: '[TODO: Course / Additional training]',
        institution: '[TODO: Platform or institution]',
        period: '[TODO: Year]'
      }
    }
  ],

  certifications: [
    {
      // TODO: Reemplazar con tus certificaciones reales del CV
      es: {
        title: '[TODO: Nombre de certificación 1]',
        issuer: '[TODO: Entidad emisora]',
        year: '[TODO: Año]'
      },
      en: {
        title: '[TODO: Certification name 1]',
        issuer: '[TODO: Issuing organization]',
        year: '[TODO: Year]'
      }
    },
    {
      es: {
        title: '[TODO: Nombre de certificación 2]',
        issuer: '[TODO: Entidad emisora]',
        year: '[TODO: Año]'
      },
      en: {
        title: '[TODO: Certification name 2]',
        issuer: '[TODO: Issuing organization]',
        year: '[TODO: Year]'
      }
    }
  ],

  languages: [
    {
      // levelPercent (0-100) controla el ancho visual de la barra de nivel
      levelPercent: 100,
      es: {
        name: 'Español',
        level: 'Nativo'
      },
      en: {
        name: 'Spanish',
        level: 'Native'
      }
    },
    {
      // TODO: Ajustar el nivel y el porcentaje real de inglés según tu CV
      levelPercent: 70,
      es: {
        name: 'Inglés',
        level: '[TODO: Indicar nivel real, ej. B2 Intermedio alto]'
      },
      en: {
        name: 'English',
        level: '[TODO: Add real level, e.g. B2 Upper-Intermediate]'
      }
    }
  ]
};
