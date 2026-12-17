(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'portfolio_lang';
  var STORAGE_THEME_KEY = 'portfolio_theme';

  // TODO: Actualizar las traducciones de "about", "skills.lang.enLevel" y "skills.certs" cuando completes tu información real en index.html
  var TRANSLATIONS = {
    es: {
      meta: {
        title: 'Nicolás Benjamín Pereira | People Analytics & HR Tech Specialist',
        description:
          'Portfolio de Nicolás Benjamín Pereira, Licenciado en RR. HH. con formación Full Stack especializado en People Analytics, análisis de datos y HR Tech para trabajo remoto.'
      },
      a11y: {
        skip: 'Saltar al contenido principal'
      },
      nav: {
        ariaLabel: 'Navegación principal',
        home: 'Inicio',
        projects: 'Proyectos',
        about: 'Sobre mí',
        skills: 'Habilidades',
        contact: 'Contacto',
        langAria: 'Selector de idioma',
        themeAria: 'Cambiar modo claro u oscuro',
        menuAria: 'Abrir menú de navegación'
      },
      hero: {
        badge: 'Disponible para trabajo remoto · People Analytics & HR Tech',
        role: 'People Analytics & HR Tech Specialist',
        value:
          'Licenciado en RR. HH. con formación en programación Full Stack. Transformo datos de talento en decisiones claras para equipos remotos.',
        ctaProjects: 'Ver proyectos',
        ctaCv: 'Descargar CV',
        ctaContact: 'Contacto',
        photoAlt: 'Foto de perfil de Nicolás Benjamín Pereira'
      },
      projects: {
        title: 'Proyectos',
        lead: 'Soluciones aplicadas de People Analytics, Business Intelligence y análisis de datos de principio a fin.',
        impactLabel: 'Resultado observado:',
        viewRepo: 'Ver repositorio',
        viewDemo: 'Ver demo',
        demoPendingToast: 'La demo interactiva estará disponible próximamente. Podés explorar el código en el repositorio.',
        p1: {
          title: 'People Analytics & HR Tech — Retención de Talento IT Remoto',
          desc: 'Proyecto end-to-end para analizar la rotación voluntaria en equipos IT remotos: evalúa equidad salarial, modela curvas de supervivencia y genera scoring predictivo de riesgo de fuga explicable en Streamlit.',
          impact:
            'Sobre nómina sintética (850 registros, 15.41% rotación): retención Kaplan-Meier a 12 meses de 93.75%, Cox PH C-index 0.7276, modelo RF + SHAP con ROC-AUC 0.8212 y 27 tests en pytest.',
          imgAlt: 'Captura de pantalla del proyecto People Analytics & HR Tech'
        },
        p2: {
          title: 'Análisis de Ventas y Rentabilidad — Superstore',
          desc: 'Análisis comercial sobre el Superstore Dataset para medir ventas, ganancias y rentabilidad por categoría y región, combinando KPIs y tablas dinámicas en Excel con un dashboard interactivo en Power BI.',
          impact:
            'Identificó a Copiers como la subcategoría más rentable, pérdidas en Tables y potencial en Central América. KPIs del reporte: Ventas 1,13 mil M, Ganancia 1,80 mil M, Ticket promedio 225,68 mil y Rentabilidad 158,99 %.',
          tagPivots: 'Tablas dinámicas',
          imgAlt: 'Captura de pantalla del proyecto Análisis de Ventas y Rentabilidad'
        },
        p3: {
          title: 'Análisis de Canales de Reclutamiento',
          desc: 'Proyecto de People Analytics que analiza fuentes de contratación en RR. HH. mediante Python, R, SQL y Power BI para detectar patrones y correlaciones entre cada canal y el salario, la satisfacción y el sentimiento.',
          impact:
            'Identificó los canales más efectivos en salario y satisfacción, correlaciones significativas con el sentimiento del empleado y visualizaciones de métricas clave en Power BI para la toma de decisiones en RR. HH.',
          imgAlt: 'Captura de pantalla del proyecto Análisis de Canales de Reclutamiento'
        }
      },
      about: {
        title: 'Sobre mí',
        bioHeading: 'Perfil profesional',
        // TODO: Actualizar estos párrafos con la redacción final basada en tu CV real
        bioP1:
          'Soy Licenciado en Recursos Humanos con formación en programación Full Stack, enfocado en unir la gestión del talento con el análisis de datos y la tecnología aplicada a RR. HH. (HR Tech).',
        bioP2:
          'Trabajo en la construcción de indicadores de dotación, análisis de reclutamiento, modelos estadísticos y tableros ejecutivos para respaldar decisiones basadas en evidencia. Actualmente busco oportunidades remotas en People Analytics, análisis de datos o HR Tech.',
        timelineHeading: 'Experiencia y formación',
        // TODO: Completar con tus experiencias laborales, instituciones y años reales del CV
        t1: {
          meta: '[TODO: Año – Actualidad] · [TODO: Empresa / Rol]',
          title: 'Experiencia en RR. HH. / Análisis de Datos',
          desc: '[TODO: Describir brevemente responsabilidades y resultados reales de tu experiencia laboral según tu CV.]'
        },
        t2: {
          meta: '[TODO: Año] · [TODO: Institución educativa]',
          title: 'Formación en Programación Full Stack',
          desc: 'Capacitación orientada al desarrollo web y manejo de bases de datos, complementada con proyectos de análisis de datos en Python, R y SQL.'
        },
        t3: {
          meta: '[TODO: Año] · [TODO: Universidad]',
          title: 'Licenciatura en Recursos Humanos',
          desc: 'Formación universitaria en gestión de personas, reclutamiento, compensaciones y desarrollo organizacional.'
        }
      },
      skills: {
        title: 'Habilidades',
        lead: 'Herramientas técnicas, conocimientos de gestión del talento y certificaciones.',
        data: { title: 'Análisis de datos y BI' },
        dev: { title: 'Programación' },
        hr: {
          title: 'RR. HH.',
          retention: 'Retención y rotación de talento',
          recruiting: 'Canales de reclutamiento',
          comp: 'Equidad salarial y compa-ratio'
        },
        lang: {
          title: 'Idiomas',
          esName: 'Español',
          esLevel: 'Nativo',
          enName: 'Inglés',
          // TODO: Reemplazar con tu nivel real de inglés (ej. 'B2 · Intermedio alto')
          enLevel: '[TODO: Indicar nivel, ej. B2 / C1]'
        },
        certs: {
          title: 'Certificaciones',
          // TODO: Reemplazar con tus certificaciones reales
          c1Name: '[TODO: Nombre de certificación 1]',
          c1Meta: '[TODO: Entidad emisora · Año]',
          c2Name: '[TODO: Nombre de certificación 2]',
          c2Meta: '[TODO: Entidad emisora · Año]'
        }
      },
      contact: {
        title: 'Contacto',
        lead: '¿Buscás un perfil que combine RR. HH., datos y tecnología para trabajo remoto? Conversemos.',
        downloadCv: 'Descargar CV (PDF)',
        emailLabel: 'Email'
      },
      footer: {
        note: 'Portfolio profesional',
        backToTop: 'Volver arriba ↑'
      }
    },

    en: {
      meta: {
        title: 'Nicolás Benjamín Pereira | People Analytics & HR Tech Specialist',
        description:
          'Portfolio of Nicolás Benjamín Pereira, HR Bachelor with Full Stack development training, focused on People Analytics, Data Analysis, and HR Tech for remote teams.'
      },
      a11y: {
        skip: 'Skip to main content'
      },
      nav: {
        ariaLabel: 'Primary navigation',
        home: 'Home',
        projects: 'Projects',
        about: 'About',
        skills: 'Skills',
        contact: 'Contact',
        langAria: 'Language selector',
        themeAria: 'Toggle light or dark mode',
        menuAria: 'Open navigation menu'
      },
      hero: {
        badge: 'Open to remote roles · People Analytics & HR Tech',
        role: 'People Analytics & HR Tech Specialist',
        value:
          'HR graduate with Full Stack software training. I turn workforce data into clear, actionable insights for remote teams.',
        ctaProjects: 'View projects',
        ctaCv: 'Download CV',
        ctaContact: 'Contact',
        photoAlt: 'Profile photo of Nicolás Benjamín Pereira'
      },
      projects: {
        title: 'Projects',
        lead: 'End-to-end applied work across People Analytics, Business Intelligence, and data engineering.',
        impactLabel: 'Observed results:',
        viewRepo: 'View repository',
        viewDemo: 'Live demo',
        demoPendingToast: 'Live demo coming soon. You can explore the full code and documentation in the repository.',
        p1: {
          title: 'People Analytics & HR Tech — Remote Tech Talent Retention',
          desc: 'End-to-end analytics and data engineering pipeline examining voluntary turnover in remote tech teams—covering pay equity, survival curves, and explainable churn risk scoring in Streamlit.',
          impact:
            'On a synthetic workforce (850 records, 15.41% turnover): 93.75% 12-month Kaplan-Meier retention, Cox PH C-index 0.7276, RF + SHAP ROC-AUC 0.8212, and 27 passing pytest checks.',
          imgAlt: 'Screenshot of the People Analytics & HR Tech project'
        },
        p2: {
          title: 'Sales & Profitability Analysis — Superstore',
          desc: 'Commercial performance study on the Superstore dataset evaluating sales, profit, and profitability by category and region through Excel pivot KPIs and an interactive Power BI dashboard.',
          impact:
            'Identified Copiers as the most profitable subcategory, losses in Tables, and growth potential in Central America. Reported KPIs: Sales 1.13B, Profit 1.80B, Avg. Ticket 225.68K, Profitability 158.99%.',
          tagPivots: 'Pivot tables',
          imgAlt: 'Screenshot of the Sales and Profitability Analysis project'
        },
        p3: {
          title: 'Recruitment Channel Analytics',
          desc: 'People Analytics project analyzing hiring channels in HR using Python, R, SQL, and Power BI to uncover patterns and correlations with employee compensation, satisfaction, and sentiment.',
          impact:
            'Pinpointed top-performing hiring channels in salary and satisfaction, significant correlations with employee sentiment, and an interactive Power BI dashboard to guide HR decision-making.',
          imgAlt: 'Screenshot of the Recruitment Channel Analytics project'
        }
      },
      about: {
        title: 'About me',
        bioHeading: 'Professional profile',
        // TODO: Update these paragraphs to match your real CV summary
        bioP1:
          "I hold a Bachelor's degree in Human Resources alongside Full Stack software training, bridging talent strategy with data analytics and HR technology.",
        bioP2:
          'I build workforce metrics, recruiting channel analyses, statistical models, and executive dashboards that support evidence-based people decisions. Currently seeking remote roles in People Analytics, Data Analysis, or HR Tech.',
        timelineHeading: 'Experience & Education',
        // TODO: Replace placeholders with your actual CV timeline entries
        t1: {
          meta: '[TODO: Year – Present] · [TODO: Company / Role]',
          title: 'HR / Data Analytics Experience',
          desc: '[TODO: Summarize real responsibilities and outcomes from your CV.]'
        },
        t2: {
          meta: '[TODO: Year] · [TODO: Institution]',
          title: 'Full Stack Development Training',
          desc: 'Training in web application development and relational databases, paired with applied data analytics projects in Python, R, and SQL.'
        },
        t3: {
          meta: '[TODO: Year] · [TODO: University]',
          title: "Bachelor's Degree in Human Resources",
          desc: 'University degree covering talent management, recruiting, compensation, and organizational development.'
        }
      },
      skills: {
        title: 'Skills',
        lead: 'Technical stack, HR domain knowledge, languages, and certifications.',
        data: { title: 'Data Analytics & BI' },
        dev: { title: 'Programming' },
        hr: {
          title: 'Human Resources',
          retention: 'Talent retention & turnover',
          recruiting: 'Recruiting channel analytics',
          comp: 'Pay equity & compa-ratio'
        },
        lang: {
          title: 'Languages',
          esName: 'Spanish',
          esLevel: 'Native',
          enName: 'English',
          // TODO: Replace with your real English proficiency level (e.g. 'B2 · Upper-Intermediate')
          enLevel: '[TODO: Add level, e.g. B2 / C1]'
        },
        certs: {
          title: 'Certifications',
          // TODO: Replace with your actual certifications
          c1Name: '[TODO: Certification name 1]',
          c1Meta: '[TODO: Issuing organization · Year]',
          c2Name: '[TODO: Certification name 2]',
          c2Meta: '[TODO: Issuing organization · Year]'
        }
      },
      contact: {
        title: 'Contact',
        lead: 'Looking for a remote specialist who blends HR domain expertise, data analytics, and engineering? Let’s connect.',
        downloadCv: 'Download CV (PDF)',
        emailLabel: 'Email'
      },
      footer: {
        note: 'Professional portfolio',
        backToTop: 'Back to top ↑'
      }
    }
  };

  function getNestedValue(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && typeof acc === 'object' ? acc[key] : undefined;
    }, obj);
  }

  function detectInitialLanguage() {
    try {
      var saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'es' || saved === 'en') {
        return saved;
      }
    } catch (e) {}

    var browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
    return browserLang.toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  var currentLang = detectInitialLanguage();

  function applyLanguage(lang) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);

    if (dict.meta) {
      document.title = dict.meta.title;
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', dict.meta.description);
      }
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      var value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.setAttribute('alt', value);
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria-label');
      var value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.setAttribute('aria-label', value);
      }
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isSelected = btn.getAttribute('data-lang') === lang;
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (e) {}
  }

  function initLanguageSwitcher() {
    applyLanguage(currentLang);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-lang');
        if (selected && selected !== currentLang) {
          applyLanguage(selected);
        }
      });
    });
  }

  function initThemeToggle() {
    var toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    function syncThemeButton() {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
    }

    syncThemeButton();

    toggle.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var nextTheme = isDark ? 'light' : 'dark';

      if (nextTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }

      syncThemeButton();

      try {
        localStorage.setItem(STORAGE_THEME_KEY, nextTheme);
      } catch (e) {}
    });
  }

  function initMobileMenu() {
    var menuToggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('primary-nav');
    if (!menuToggle || !nav) return;

    function closeMenu() {
      nav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  function initScrollRevealAndNavSpy() {
    var revealEls = document.querySelectorAll('.reveal');
    var prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    }

    if ('IntersectionObserver' in window) {
      var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
      var sections = document.querySelectorAll('main section[id]');

      var spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.getAttribute('id');
              navLinks.forEach(function (link) {
                link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      sections.forEach(function (section) {
        spyObserver.observe(section);
      });
    }
  }

  function initPendingDemoButtons() {
    var toast = document.getElementById('demo-toast');
    var toastTimer = null;

    // TODO: Cuando agregues URLs reales en los botones "Ver demo", eliminá el atributo data-demo-pending="true" de esos enlaces en index.html
    document.querySelectorAll('[data-demo-pending="true"]').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        if (!toast) return;

        var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
        toast.textContent = dict.projects.demoPendingToast;
        toast.hidden = false;

        if (toastTimer) {
          clearTimeout(toastTimer);
        }
        toastTimer = setTimeout(function () {
          toast.hidden = true;
        }, 3500);
      });
    });
  }

  function initYear() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initYear();
    initLanguageSwitcher();
    initThemeToggle();
    initMobileMenu();
    initScrollRevealAndNavSpy();
    initPendingDemoButtons();
  });
})();
