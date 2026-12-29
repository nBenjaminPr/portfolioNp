(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'portfolio_lang';
  var STORAGE_THEME_KEY = 'portfolio_theme';
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var TRANSLATIONS = {
    es: {
      meta: {
        homeTitle: 'Nicolás Benjamín Pereira | People Analytics, Datos & RR. HH.',
        homeDesc:
          'Soy Licenciado en RR. HH. y aprendí a programar para trabajar mejor con personas y con datos. People analytics, automatización y selección IT para equipos remotos.',
        projectsTitle: 'Proyectos | Nicolás Benjamín Pereira',
        projectsDesc:
          'Explorá mis proyectos de People Analytics, Power BI, SQL, Python y Excel, con el problema que resuelven, lo que construí y sus resultados.'
      },
      a11y: { skip: 'Saltar al contenido principal' },
      nav: {
        ariaLabel: 'Navegación principal',
        home: 'Inicio',
        about: 'Sobre mí',
        expEdu: 'Experiencia y formación',
        services: 'Qué puedo hacer',
        experience: 'Experiencia',
        education: 'Formación',
        skills: 'Habilidades',
        projects: 'Proyectos',
        contact: 'Contacto',
        langAria: 'Selector de idioma',
        themeAria: 'Cambiar modo claro u oscuro',
        themeTitle: 'Tema claro / oscuro',
        menuAria: 'Abrir menú de navegación'
      },
      hero: {
        badge: 'Disponible para equipos remotos',
        role: 'Licenciado en RR. HH. · Datos y programación',
        value:
          'Aprendí a programar para trabajar mejor con personas y con datos. Hoy combino people analytics, automatización y selección IT, y busco sumarme a un equipo remoto.',
        ctaProjects: 'Ver proyectos',
        ctaCv: 'Descargar CV',
        ctaContact: 'Hablemos',
        photoAlt: 'Foto de perfil de Nicolás Benjamín Pereira',
        factsAria: 'Datos rápidos',
        stat1Label: 'Años de experiencia',
        stat2Label: 'Personas en nómina',
        stat3Label: 'Proyectos publicados'
      },
      heroFeatured: {
        eyebrow: 'Proyecto destacado',
        title: 'People Analytics — Retención de Talento IT Remoto',
        desc: 'Tablero ejecutivo y modelo predictivo de rotación con análisis de supervivencia, SHAP y SQL sobre nómina IT remota.',
        cta: 'Ver proyecto',
        imgAlt: 'Tablero ejecutivo de People Analytics con KPIs de dotación, rotación y retención Kaplan-Meier'
      },
      about: {
        title: 'Sobre mí',
        bioP1:
          'Empecé en RR. HH. y liquidación de sueldos en Sanatorio 9 de Julio, administrando la nómina de más de 700 colaboradores. Ahí aprendí que detrás de cada recibo hay una persona, y que la confidencialidad y saber escuchar pesan tanto como el criterio técnico.',
        bioP2:
          'Para trabajar mejor con ese volumen de información me formé en Programación Full Stack y automaticé procesos reales, como la gestión de embargos judiciales sobre haberes. Después sumé certificaciones en SQL, Python, Power BI, People Analytics y selección de perfiles IT.',
        bioP3:
          'Hoy llevo adelante el área unipersonal de RR. HH. en Daz Importadora, donde gestiono el reclutamiento, el onboarding y la automatización administrativa. Busco sumarme a un equipo remoto de People Analytics, datos o HR Tech, y también acompaño a empresas con consultoría puntual.',
        approachHeading: 'Cómo trabajo',
        a1Title: 'Primero la pregunta de RR. HH.',
        a1Desc: 'Antes de abrir Python o Power BI, me aseguro de entender qué necesita resolver el equipo.',
        a2Title: 'Criterio y confidencialidad',
        a2Desc: 'Vengo de RR. HH. y payroll: cuido los datos sensibles y cuento los resultados en lenguaje claro.',
        a3Title: 'De principio a fin',
        a3Desc: 'Desde limpiar una planilla, usar tablas dinámicas o consultar en SQL hasta armar un tablero o aplicación usable.'
      },
      services: {
        title: 'Qué puedo hacer',
        lead: 'Cómo puedo aportar en un equipo remoto o en proyectos concretos de RR. HH. y datos.',
        s1Title: 'Datos y People Analytics',
        s1Desc: 'Tableros e informes de RR. HH. con Power BI, SQL, Python y Excel.',
        s1Evidence:
          'Evidencia: proyectos people-analytics-portfolio y Proyecto-Business-Analytics, y Especialización en People Analytics (Academia HumanosReales).',
        s2Title: 'Reclutamiento y selección',
        s2Desc: 'Procesos de selección de principio a fin, con foco en perfiles IT.',
        s2Evidence:
          'Evidencia: certificaciones Selección IT, Selección IT Avanzado y Selección de personal generalista (ConexionHR), Selección de Perfiles IT (EducacionIT) y proyecto Canal_reclutamiento.',
        s3Title: 'Consultoría y automatización de RR. HH.',
        s3Desc: 'Orden y automatización de procesos del área con planillas, Excel y Google Apps Script.',
        // TODO: agregar métricas reales de ahorro de tiempo cuando las tengas
        s3Evidence:
          'Evidencia: casos reales en mi trabajo diario — aviso automático de cumpleaños del día y del mes, reportes de KPIs de personal (rotación) y cálculo de vacaciones correspondientes.',
        cta: 'Hablemos'
      },
      expEdu: {
        title: 'Experiencia y formación'
      },
      experience: {
        title: 'Experiencia',
        lead: 'Mi puesto actual arranca abierto; hacé clic en cualquier experiencia para ver o cerrar el detalle.'
      },
      education: {
        title: 'Formación y certificaciones',
        lead: 'Título universitario, idiomas y certificaciones en datos, programación y selección IT.',
        degreesHeading: 'Título universitario',
        langsHeading: 'Idiomas',
        certsHeading: 'Certificaciones destacadas',
        moreCertsHeading: 'Formación complementaria',
        moreBtn: 'Ver más formación',
        lessBtn: 'Ver menos formación',
        viewCert: 'Ver credencial'
      },
      skills: {
        title: 'Habilidades',
        lead: 'Herramientas técnicas y capacidades de RR. HH. que aplico en mi trabajo diario.',
        tabs: { data: 'Datos y BI', dev: 'Programación', hr: 'RR. HH. y selección' },
        chips: {
          excel: 'Excel (Tablas dinámicas y KPIs)',
          lifelines: 'Análisis de supervivencia (lifelines)',
          payroll: 'Payroll',
          recruitingGen: 'Reclutamiento y selección',
          retention: 'Retención y rotación de talento',
          kpis: 'KPIs y tableros de RR. HH.',
          automation: 'Automatización de procesos',
          remote: 'Trabajo remoto y autogestión'
        }
      },
      aiTools: {
        title: 'IA y automatización',
        lead: 'Herramientas que integro en mi flujo de trabajo diario para ganar velocidad sin perder criterio.',
        disclaimer:
          'La IA me ayuda a avanzar más rápido; las decisiones y la revisión final son mías. Los ejemplos del portfolio usan datos anonimizados.'
      },
      projects: {
        featuredTitle: 'Proyectos destacados',
        featuredLead: 'Tres trabajos concretos que podés revisar en detalle o explorar en la página completa.',
        viewAllBtn: 'Ver todos los proyectos →',
        viewDetails: 'Ver detalle',
        viewRepo: 'Ver repositorio',
        viewDemo: 'Ver demo',
        imagePending: 'Imagen pendiente'
      },
      projectsPage: {
        backHome: '← Volver al inicio',
        title: 'Todos mis proyectos',
        lead: 'Filtrá por herramienta o buscá por palabra clave. Hacé clic en cualquier tarjeta para ver el detalle completo.',
        filterAria: 'Filtrar proyectos por tecnología o área',
        filterAll: 'Todos',
        filterHr: 'RR. HH.',
        filterTraining: 'Formación',
        trainingNote:
          'El filtro «Formación» reúne proyectos realizados durante mi formación Full Stack (RollingCode School, 2022–2023).',
        searchPlaceholder: 'Buscar por nombre, tecnología o tema...',
        searchAria: 'Buscar proyectos',
        emptyMessage: 'No encontré proyectos que coincidan con ese filtro o búsqueda.',
        resetFilters: 'Limpiar filtros'
      },
      modal: {
        closeAria: 'Cerrar detalle del proyecto',
        prevAria: 'Captura anterior',
        nextAria: 'Captura siguiente',
        slideAria: 'Captura',
        problemHeading: 'Qué problema resuelve',
        whatIDidHeading: 'Qué hice yo',
        resultHeading: 'Resultado',
        toolsHeading: 'Herramientas'
      },
      contact: {
        title: 'Contacto',
        lead: '¿Te interesa mi perfil para un equipo remoto o querés conversar sobre un proyecto de RR. HH. y datos? Escribime por el canal que te quede más cómodo.',
        downloadCvEs: 'CV en español',
        downloadCvEn: 'CV in English',
        cvEnPending: 'CV en inglés pendiente de carga (TODO).',
        copyEmailBtn: 'Copiar email',
        emailCopied: 'Email copiado al portapapeles.',
        emailCopyFallback: 'No se pudo copiar automáticamente. Podés usar el enlace de email.',
        emailLabel: 'Email'
      },
      footer: {
        note: 'Portfolio personal',
        backToTop: 'Volver arriba ↑',
        backToTopAria: 'Volver arriba'
      }
    },

    en: {
      meta: {
        homeTitle: 'Nicolás Benjamín Pereira | People Analytics, Data & HR',
        homeDesc:
          "I'm an HR graduate who learned to code to work better with people and data. People analytics, automation, and IT recruiting for remote teams.",
        projectsTitle: 'Projects | Nicolás Benjamín Pereira',
        projectsDesc:
          'Browse my People Analytics, Power BI, SQL, Python, and Excel projects—what problem they solve, what I built, and the results.'
      },
      a11y: { skip: 'Skip to main content' },
      nav: {
        ariaLabel: 'Primary navigation',
        home: 'Home',
        about: 'About',
        expEdu: 'Experience & Education',
        services: 'What I can do',
        experience: 'Experience',
        education: 'Education',
        skills: 'Skills',
        projects: 'Projects',
        contact: 'Contact',
        langAria: 'Language selector',
        themeAria: 'Toggle light or dark mode',
        themeTitle: 'Light / dark theme',
        menuAria: 'Open navigation menu'
      },
      hero: {
        badge: 'Available for remote teams',
        role: 'HR Graduate · Data & Programming',
        value:
          "I learned to code to work better with people and data. Today I combine people analytics, automation, and IT recruiting, and I'm looking to join a remote team.",
        ctaProjects: 'View projects',
        ctaCv: 'Download CV',
        ctaContact: "Let's talk",
        photoAlt: 'Profile photo of Nicolás Benjamín Pereira',
        factsAria: 'Quick stats',
        stat1Label: 'Years of experience',
        stat2Label: 'Employees on payroll',
        stat3Label: 'Published projects'
      },
      heroFeatured: {
        eyebrow: 'Featured project',
        title: 'People Analytics — Remote Tech Talent Retention',
        desc: 'Executive dashboard and turnover predictive model with survival analysis, SHAP, and SQL for remote tech teams.',
        cta: 'View project',
        imgAlt: 'People Analytics executive dashboard with KPIs for headcount, turnover, and Kaplan-Meier retention'
      },
      about: {
        title: 'About me',
        bioP1:
          "I started in HR and payroll at Sanatorio 9 de Julio, managing payroll for over 700 employees. That taught me that behind every payslip there is a person, and that confidentiality and listening matter just as much as technical accuracy.",
        bioP2:
          "To handle that volume of information better, I completed a Full Stack programming program and automated real workflows, such as court-ordered wage garnishments. Later I added certifications in SQL, Python, Power BI, People Analytics, and IT recruiting.",
        bioP3:
          "Today I run a solo HR function at Daz Importadora, handling recruitment, onboarding, and administrative automation. I'm looking to join a remote People Analytics, data, or HR Tech team, and I also support companies with targeted consulting.",
        approachHeading: 'How I work',
        a1Title: 'Start with the HR question',
        a1Desc: 'Before opening Python or Power BI, I make sure I understand what the team actually needs to solve.',
        a2Title: 'Confidentiality & clarity',
        a2Desc: 'Coming from HR and payroll, I handle sensitive data carefully and share findings in plain language.',
        a3Title: 'End-to-end delivery',
        a3Desc: 'From cleaning a spreadsheet, building pivot tables, or querying SQL to shipping a dashboard or usable web tool.'
      },
      services: {
        title: 'What I can do',
        lead: 'How I can contribute to a remote team or focused HR and data projects.',
        s1Title: 'Data & People Analytics',
        s1Desc: 'HR dashboards and reports built with Power BI, SQL, Python, and Excel.',
        s1Evidence:
          'Evidence: people-analytics-portfolio and Proyecto-Business-Analytics projects, plus the People Analytics Specialization (Academia HumanosReales).',
        s2Title: 'Recruitment & Selection',
        s2Desc: 'End-to-end hiring processes with a focus on IT profiles.',
        s2Evidence:
          'Evidence: IT Recruitment, Advanced IT Recruitment, and Generalist Selection certifications (ConexionHR), IT Profile Recruitment (EducacionIT), and the Canal_reclutamiento project.',
        s3Title: 'HR Consulting & Automation',
        s3Desc: 'Organizing and automating HR workflows with spreadsheets, Excel, and Google Apps Script.',
        // TODO: add real time-saving metrics when available
        s3Evidence:
          'Evidence: real cases from my daily work — automated daily notifications for birthdays of the day and month, staff KPI reports (turnover), and calculation of vacation days owed.',
        cta: "Let's talk"
      },
      expEdu: {
        title: 'Experience & Education'
      },
      experience: {
        title: 'Experience',
        lead: 'My current role starts expanded; click any position to expand or collapse details.'
      },
      education: {
        title: 'Education & Certifications',
        lead: 'University degree, languages, and certifications in data, programming, and IT recruiting.',
        degreesHeading: 'University degree',
        langsHeading: 'Languages',
        certsHeading: 'Highlighted certifications',
        moreCertsHeading: 'Additional training',
        moreBtn: 'Show more education',
        lessBtn: 'Show less',
        viewCert: 'View credential'
      },
      skills: {
        title: 'Skills',
        lead: 'Technical tools and HR capabilities I apply in my day-to-day work.',
        tabs: { data: 'Data & BI', dev: 'Programming', hr: 'HR & Recruiting' },
        chips: {
          excel: 'Excel (Pivot tables & KPIs)',
          lifelines: 'Survival analysis (lifelines)',
          payroll: 'Payroll',
          recruitingGen: 'Recruiting & selection',
          retention: 'Talent retention & turnover',
          kpis: 'HR KPIs & dashboards',
          automation: 'Process automation',
          remote: 'Remote work & self-management'
        }
      },
      aiTools: {
        title: 'AI & Automation',
        lead: 'Tools I integrate into my daily workflow to move faster without giving up judgment.',
        disclaimer:
          'AI helps me move faster; decisions and final review are always mine. Portfolio examples use anonymized data.'
      },
      projects: {
        featuredTitle: 'Featured projects',
        featuredLead: 'Three hands-on projects you can inspect here or browse on the full projects page.',
        viewAllBtn: 'View all projects →',
        viewDetails: 'Details',
        viewRepo: 'View repository',
        viewDemo: 'Live demo',
        imagePending: 'Image pending'
      },
      projectsPage: {
        backHome: '← Back to home',
        title: 'All projects',
        lead: 'Filter by tool or search by keyword. Click any card to view the full breakdown.',
        filterAria: 'Filter projects by tool or area',
        filterAll: 'All',
        filterHr: 'HR',
        filterTraining: 'Training',
        trainingNote:
          'The "Training" filter groups projects built during my Full Stack program (RollingCode School, 2022–2023).',
        searchPlaceholder: 'Search by title, tool, or topic...',
        searchAria: 'Search projects',
        emptyMessage: 'No projects matched that filter or search.',
        resetFilters: 'Clear filters'
      },
      modal: {
        closeAria: 'Close project details',
        prevAria: 'Previous screenshot',
        nextAria: 'Next screenshot',
        slideAria: 'Screenshot',
        problemHeading: 'Problem it solves',
        whatIDidHeading: 'What I did',
        resultHeading: 'Result',
        toolsHeading: 'Tools'
      },
      contact: {
        title: 'Contact',
        lead: "Interested in my background for a remote team or want to discuss an HR and data project? Reach out whichever way works best for you.",
        downloadCvEs: 'CV en español',
        downloadCvEn: 'CV in English',
        cvEnPending: 'English CV upload pending (TODO).',
        copyEmailBtn: 'Copy email',
        emailCopied: 'Email copied to clipboard.',
        emailCopyFallback: 'Could not copy automatically. You can use the email link instead.',
        emailLabel: 'Email'
      },
      footer: {
        note: 'Personal portfolio',
        backToTop: 'Back to top ↑',
        backToTopAria: 'Back to top'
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
    } catch (e) { }

    var browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
    return browserLang.toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  var currentLang = detectInitialLanguage();
  var isProjectsPage = Boolean(document.getElementById('all-projects-grid'));
  var showMoreEducation = false;
  var toastTimer = null;

  function showToast(message) {
    var toast = document.getElementById('app-toast');
    if (!toast || !message) return;

    toast.textContent = message;
    toast.hidden = false;

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3200);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ==================== Idioma ==================== */

  function applyLanguage(lang, skipRevealAnimation) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);

    if (dict.meta) {
      document.title = isProjectsPage ? dict.meta.projectsTitle : dict.meta.homeTitle;
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', isProjectsPage ? dict.meta.projectsDesc : dict.meta.homeDesc);
      }
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = getNestedValue(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = getNestedValue(dict, el.getAttribute('data-i18n-alt'));
      if (typeof val === 'string') el.setAttribute('alt', val);
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var val = getNestedValue(dict, el.getAttribute('data-i18n-aria-label'));
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = getNestedValue(dict, el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var val = getNestedValue(dict, el.getAttribute('data-i18n-title'));
      if (typeof val === 'string') el.setAttribute('title', val);
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });

    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (e) { }

    renderExperience(skipRevealAnimation);
    renderEducation(skipRevealAnimation);
    renderAiTools(skipRevealAnimation);
    renderFeaturedProjects(skipRevealAnimation);
    renderAllProjects(skipRevealAnimation);
  }

  function initLanguageSwitcher() {
    applyLanguage(currentLang, false);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-lang');
        if (selected && selected !== currentLang) {
          applyLanguage(selected, true);
        }
      });
    });
  }

  /* ==================== Tema Claro / Oscuro ==================== */

  function initThemeToggle() {
    var toggle = document.getElementById('theme-toggle');
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!toggle) return;

    function syncThemeButton() {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      if (themeMeta) {
        themeMeta.setAttribute('content', isDark ? '#0B0D12' : '#F6F3EE');
      }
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
      } catch (e) { }
    });
  }

  /* ==================== Navbar móvil y transición entre páginas ==================== */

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

  function initPageTransitions() {
    if (prefersReducedMotion) return;

    window.addEventListener('pageshow', function () {
      document.body.classList.remove('is-leaving');
    });

    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[href]');
      if (!link) return;
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        link.target === '_blank' ||
        link.hasAttribute('download')
      ) {
        return;
      }

      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#' || href.indexOf('mailto:') === 0 || href.indexOf('http') === 0) {
        return;
      }

      var currentPage = window.location.pathname.split('/').pop() || 'index.html';
      var targetPage = href.split('#')[0] || 'index.html';
      if (targetPage === currentPage) return;

      event.preventDefault();
      document.body.classList.add('is-leaving');
      setTimeout(function () {
        window.location.href = href;
      }, 180);
    });
  }

  /* ==================== Progreso de lectura, Volver arriba y Reveals ==================== */

  function initScrollFeatures() {
    var progressBar = document.getElementById('reading-progress-bar');
    var backToTop = document.getElementById('back-to-top');

    function updateScrollUI() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progressBar) {
        progressBar.style.width = pct + '%';
      }

      if (backToTop) {
        backToTop.hidden = scrollTop < 320;
      }
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      });
    }
  }

  function observeReveals(root, forceVisible) {
    var revealEls = (root || document).querySelectorAll('.reveal');

    if (forceVisible || prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    revealEls.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top <= viewportHeight) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  function initNavSpy() {
    if (isProjectsPage || !('IntersectionObserver' in window)) return;

    var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    var sections = document.querySelectorAll('main section[id]');

    var spy = new IntersectionObserver(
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
      spy.observe(section);
    });
  }

  /* ==================== Experiencia (js/experience.js) ==================== */

  function renderExperience(skipRevealAnimation) {
    var list = document.getElementById('experience-list');
    var items = window.PORTFOLIO_EXPERIENCE;
    if (!list || !Array.isArray(items)) return;

    list.innerHTML = items
      .map(function (item, idx) {
        var data = item[currentLang] || item.es;
        var panelId = 'exp-panel-' + escapeHtml(item.id || idx);
        // El primer puesto (el actual) arranca expandido; el resto colapsado
        var isExpanded = idx === 0;
        var bullets = (data.achievements || [])
          .map(function (ach) {
            return '<li>' + escapeHtml(ach) + '</li>';
          })
          .join('');

        return (
          '<li class="exp-item reveal">' +
          '  <span class="exp-dot" aria-hidden="true"></span>' +
          '  <article class="exp-card card' +
          (isExpanded ? ' is-expanded' : '') +
          '">' +
          '    <button type="button" class="exp-trigger" aria-expanded="' +
          String(isExpanded) +
          '" aria-controls="' +
          panelId +
          '">' +
          '      <div>' +
          '        <div class="exp-meta">' +
          escapeHtml(data.period) +
          '</div>' +
          '        <h3 class="exp-role">' +
          escapeHtml(data.role) +
          '</h3>' +
          '        <div class="exp-company">' +
          escapeHtml(data.company) +
          '</div>' +
          '      </div>' +
          '      <svg class="exp-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>' +
          '    </button>' +
          '    <div class="exp-panel" id="' +
          panelId +
          '">' +
          '      <div class="exp-panel-inner">' +
          '        <div class="exp-body">' +
          '          <p class="exp-summary">' +
          escapeHtml(data.summary) +
          '</p>' +
          '          <ul class="exp-achievements">' +
          bullets +
          '</ul>' +
          '        </div>' +
          '      </div>' +
          '    </div>' +
          '  </article>' +
          '</li>'
        );
      })
      .join('');

    list.querySelectorAll('.exp-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        var card = trigger.closest('.exp-card');
        trigger.setAttribute('aria-expanded', String(!expanded));
        if (card) {
          card.classList.toggle('is-expanded', !expanded);
        }
      });
    });

    observeReveals(list, skipRevealAnimation);
  }

  /* ==================== Formación y Certificaciones (js/education.js) ==================== */

  function buildCertCardHTML(cert, viewCertLabel) {
    var d = cert[currentLang] || cert.es;
    var metaParts = [];
    if (d.institucion) metaParts.push(d.institucion);
    if (d.fecha) metaParts.push(d.fecha);

    var linkHtml = cert.link
      ? '<a class="btn btn-secondary btn-sm cert-link" href="' +
        escapeHtml(cert.link) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(viewCertLabel) +
        '</a>'
      : '';

    return (
      '<li class="cert-item">' +
      '  <div>' +
      '    <h4 class="cert-name">' +
      escapeHtml(d.nombre) +
      '</h4>' +
      '    <div class="cert-meta">' +
      escapeHtml(metaParts.join(' · ')) +
      '</div>' +
      '  </div>' +
      linkHtml +
      '</li>'
    );
  }

  function renderEducation(skipRevealAnimation) {
    var container = document.getElementById('education-container');
    var edu = window.PORTFOLIO_EDUCATION;
    if (!container || !edu) return;

    var labels = (TRANSLATIONS[currentLang] || TRANSLATIONS.es).education;

    var degreesHtml = (edu.degrees || [])
      .map(function (item) {
        var d = item[currentLang] || item.es;
        return (
          '<li class="edu-item">' +
          '  <div class="edu-row">' +
          '    <div>' +
          '      <h4 class="edu-title">' +
          escapeHtml(d.title) +
          '</h4>' +
          '      <div class="edu-place">' +
          escapeHtml(d.place) +
          '</div>' +
          '    </div>' +
          '    <span class="edu-badge">' +
          escapeHtml(d.tag) +
          '</span>' +
          '  </div>' +
          '</li>'
        );
      })
      .join('');

    var langsHtml = (edu.languages || [])
      .map(function (langItem) {
        var d = langItem[currentLang] || langItem.es;
        return (
          '<li class="edu-item">' +
          '  <div class="lang-row">' +
          '    <span class="lang-name">' +
          escapeHtml(d.name) +
          '</span>' +
          '    <span class="lang-level">' +
          escapeHtml(d.level) +
          '</span>' +
          '  </div>' +
          '</li>'
        );
      })
      .join('');

    var visibleCerts = (edu.certifications || []).filter(function (c) {
      return c.visible !== false;
    });
    var featuredCerts = visibleCerts.filter(function (c) {
      return c.destacada === true;
    });
    var extraCerts = visibleCerts.filter(function (c) {
      return c.destacada !== true;
    });

    var featuredCertsHtml = featuredCerts
      .map(function (c) {
        return buildCertCardHTML(c, labels.viewCert);
      })
      .join('');

    var extraCertsHtml = extraCerts
      .map(function (c) {
        return buildCertCardHTML(c, labels.viewCert);
      })
      .join('');

    var extraBlockHtml = extraCerts.length
      ? '<div id="extra-certs-panel"' +
        (showMoreEducation ? '' : ' hidden') +
        '>' +
        '  <h4 class="subsection-title" style="margin-top: 26px;">' +
        escapeHtml(labels.moreCertsHeading) +
        '</h4>' +
        '  <ul class="certs-grid">' +
        extraCertsHtml +
        '</ul>' +
        '</div>' +
        '<div class="edu-toggle-wrap">' +
        '  <button type="button" class="btn btn-secondary btn-sm" id="toggle-more-edu" aria-expanded="' +
        String(showMoreEducation) +
        '" aria-controls="extra-certs-panel">' +
        escapeHtml(showMoreEducation ? labels.lessBtn : labels.moreBtn) +
        '</button>' +
        '</div>'
      : '';

    container.innerHTML =
      '<div class="education-top-grid">' +
      '  <article class="card edu-card reveal">' +
      '    <h3 class="subsection-title">' +
      escapeHtml(labels.degreesHeading) +
      '</h3>' +
      '    <ul class="edu-list">' +
      degreesHtml +
      '</ul>' +
      '  </article>' +
      '  <article class="card edu-card reveal">' +
      '    <h3 class="subsection-title">' +
      escapeHtml(labels.langsHeading) +
      '</h3>' +
      '    <ul class="edu-list">' +
      langsHtml +
      '</ul>' +
      '  </article>' +
      '</div>' +
      '<article class="card edu-card reveal">' +
      '  <h3 class="subsection-title">' +
      escapeHtml(labels.certsHeading) +
      '</h3>' +
      '  <ul class="certs-grid">' +
      featuredCertsHtml +
      '</ul>' +
      extraBlockHtml +
      '</article>';

    var toggleBtn = document.getElementById('toggle-more-edu');
    var extraPanel = document.getElementById('extra-certs-panel');
    if (toggleBtn && extraPanel) {
      toggleBtn.addEventListener('click', function () {
        showMoreEducation = !showMoreEducation;
        extraPanel.hidden = !showMoreEducation;
        toggleBtn.setAttribute('aria-expanded', String(showMoreEducation));
        toggleBtn.textContent = showMoreEducation ? labels.lessBtn : labels.moreBtn;
      });
    }

    observeReveals(container, skipRevealAnimation);
  }

  /* ==================== IA y Automatización (js/ai-tools.js) ==================== */

  function renderAiTools(skipRevealAnimation) {
    var grid = document.getElementById('ai-tools-grid');
    var tools = window.PORTFOLIO_AI_TOOLS;
    if (!grid || !Array.isArray(tools)) return;

    grid.innerHTML = tools
      .map(function (tool) {
        var d = tool[currentLang] || tool.es;
        return (
          '<article class="card ai-card reveal">' +
          '  <h3 class="ai-name">' +
          escapeHtml(tool.name) +
          '</h3>' +
          '  <p class="ai-desc">' +
          escapeHtml(d.desc) +
          '</p>' +
          '</article>'
        );
      })
      .join('');

    observeReveals(grid, skipRevealAnimation);
  }

  /* ==================== Copiar email ==================== */

  function initCopyEmail() {
    var btn = document.getElementById('copy-email-btn');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email') || '';
      var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            showToast(dict.contact.emailCopied);
          })
          .catch(function () {
            showToast(dict.contact.emailCopyFallback);
          });
        return;
      }

      try {
        var temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(dict.contact.emailCopied);
      } catch (e) {
        showToast(dict.contact.emailCopyFallback);
      }
    });
  }

  function initTodoCvLinks() {
    document.querySelectorAll('[data-todo-cv-en="true"]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
        showToast(dict.contact.cvEnPending);
      });
    });
  }

  /* ==================== Proyectos y Modal accesible ==================== */

  var activeFilter = 'all';
  var activeSearch = '';
  var modalProject = null;
  var modalSlideIndex = 0;
  var lastFocusedBeforeModal = null;

  function attachImageFallbacks(container) {
    if (!container) return;
    container.querySelectorAll('.project-thumb img').forEach(function (img) {
      img.addEventListener('error', function () {
        img.hidden = true;
        var placeholder = img.parentElement && img.parentElement.querySelector('.img-placeholder');
        if (placeholder) placeholder.hidden = false;
      });
    });
  }

  function initProfileFallback() {
    var profileImg = document.querySelector('[data-fallback-img="true"]');
    if (!profileImg) return;
    profileImg.addEventListener('error', function () {
      var frame = profileImg.parentElement;
      profileImg.hidden = true;
      if (frame && !frame.querySelector('.img-placeholder')) {
        var ph = document.createElement('div');
        ph.className = 'img-placeholder';
        ph.textContent = 'NP';
        frame.appendChild(ph);
      }
    });
  }

  function buildProjectCardHTML(project) {
    var data = project[currentLang] || project.es;
    var dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.es).projects;
    var cover = (project.images && project.images[0]) || {
      src: '',
      width: 1600,
      height: 900,
      altEs: data.title,
      altEn: data.title
    };
    var coverAlt = currentLang === 'en' ? cover.altEn : cover.altEs;
    var w = cover.width || 1600;
    var h = cover.height || 900;
    var displayTags = (currentLang === 'en' && Array.isArray(project.tagsEn)) ? project.tagsEn : (project.tags || []);
    var tagsHtml = displayTags
      .slice(0, 5)
      .map(function (t) {
        return '<li class="tag">' + escapeHtml(t) + '</li>';
      })
      .join('');

    return (
      '<article class="card project-card reveal" data-project-id="' +
      escapeHtml(project.id) +
      '">' +
      '  <div class="project-thumb">' +
      '    <img src="' +
      escapeHtml(cover.src) +
      '" alt="' +
      escapeHtml(coverAlt) +
      '" width="' +
      w +
      '" height="' +
      h +
      '" loading="lazy">' +
      '    <div class="img-placeholder" hidden><span>' +
      escapeHtml(dict.imagePending) +
      '</span></div>' +
      '  </div>' +
      '  <div class="project-body">' +
      '    <h3 class="project-title">' +
      escapeHtml(data.title) +
      '</h3>' +
      '    <p class="project-desc">' +
      escapeHtml(data.shortDesc) +
      '</p>' +
      '    <p class="project-highlight">' +
      escapeHtml(data.result) +
      '</p>' +
      '    <ul class="tag-list">' +
      tagsHtml +
      '</ul>' +
      '    <div class="project-links">' +
      '      <button type="button" class="btn btn-primary btn-sm" data-open-modal="' +
      escapeHtml(project.id) +
      '">' +
      escapeHtml(dict.viewDetails) +
      '</button>' +
      (project.repoUrl
        ? '      <a class="btn btn-secondary btn-sm" href="' +
          escapeHtml(project.repoUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(dict.viewRepo) +
          '</a>'
        : '') +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  function bindCardInteractions(container) {
    if (!container) return;

    attachImageFallbacks(container);

    container.querySelectorAll('[data-open-modal]').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.stopPropagation();
        openProjectModal(btn.getAttribute('data-open-modal'), btn);
      });
    });

    container.querySelectorAll('.project-card[data-project-id]').forEach(function (card) {
      card.addEventListener('click', function (event) {
        if (event.target.closest('a, button')) return;
        var openBtn = card.querySelector('[data-open-modal]');
        openProjectModal(card.getAttribute('data-project-id'), openBtn || card);
      });
    });
  }

  function renderFeaturedProjects(skipRevealAnimation) {
    var grid = document.getElementById('featured-projects-grid');
    var projects = window.PORTFOLIO_PROJECTS;
    if (!grid || !Array.isArray(projects)) return;

    var featured = projects.filter(function (p) {
      return p.featured;
    }).slice(0, 3);

    grid.innerHTML = featured.map(buildProjectCardHTML).join('');
    bindCardInteractions(grid);
    observeReveals(grid, skipRevealAnimation);
  }

  function renderAllProjects(skipRevealAnimation) {
    var grid = document.getElementById('all-projects-grid');
    var emptyState = document.getElementById('projects-empty-state');
    var projects = window.PORTFOLIO_PROJECTS;
    if (!grid || !Array.isArray(projects)) return;

    var query = activeSearch.trim().toLowerCase();

    var filtered = projects.filter(function (project) {
      var matchesCategory =
        activeFilter === 'all' ||
        (Array.isArray(project.categories) && project.categories.indexOf(activeFilter) !== -1);

      if (!matchesCategory) return false;
      if (!query) return true;

      var data = project[currentLang] || project.es;
      var haystack = [
        data.title,
        data.shortDesc,
        data.problem,
        data.whatIDid,
        data.result,
        (project.tags || []).join(' '),
        (project.tagsEn || []).join(' '),
        (project.categories || []).join(' ')
      ]
        .join(' ')
        .toLowerCase();

      return haystack.indexOf(query) !== -1;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;
    grid.innerHTML = filtered.map(buildProjectCardHTML).join('');
    bindCardInteractions(grid);
    observeReveals(grid, skipRevealAnimation);
  }

  function initProjectFilters() {
    var grid = document.getElementById('all-projects-grid');
    if (!grid) return;

    var pills = document.querySelectorAll('.filter-pill');
    var searchInput = document.getElementById('project-search');
    var resetBtn = document.getElementById('reset-filters-btn');
    if (searchInput && searchInput.value) {
      activeSearch = searchInput.value;
    }

    function applyFilterTransition() {
      if (prefersReducedMotion) {
        renderAllProjects(true);
        return;
      }

      grid.querySelectorAll('.project-card').forEach(function (card) {
        card.classList.add('is-filtering-out');
      });

      setTimeout(function () {
        renderAllProjects(true);
      }, 130);
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        activeFilter = pill.getAttribute('data-filter') || 'all';
        pills.forEach(function (p) {
          var isSelected = p === pill;
          p.classList.toggle('is-active', isSelected);
          p.setAttribute('aria-pressed', String(isSelected));
        });
        applyFilterTransition();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        activeSearch = searchInput.value || '';
        renderAllProjects(true);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeFilter = 'all';
        activeSearch = '';
        if (searchInput) searchInput.value = '';
        pills.forEach(function (p) {
          var isAll = p.getAttribute('data-filter') === 'all';
          p.classList.toggle('is-active', isAll);
          p.setAttribute('aria-pressed', String(isAll));
        });
        renderAllProjects(true);
      });
    }
  }

  function updateModalSlide() {
    if (!modalProject) return;
    var images = modalProject.images || [];
    var imgEl = document.getElementById('modal-img');
    var placeholderEl = document.getElementById('modal-img-placeholder');
    var dotsEl = document.getElementById('carousel-dots');
    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');

    if (!images.length) {
      if (imgEl) imgEl.hidden = true;
      if (placeholderEl) placeholderEl.hidden = false;
      if (prevBtn) prevBtn.hidden = true;
      if (nextBtn) nextBtn.hidden = true;
      if (dotsEl) dotsEl.innerHTML = '';
      return;
    }

    var slide = images[modalSlideIndex] || images[0];

    if (imgEl) {
      imgEl.hidden = false;
      if (placeholderEl) placeholderEl.hidden = true;
      imgEl.src = slide.src;
      imgEl.alt = currentLang === 'en' ? slide.altEn : slide.altEs;
      if (slide.width) imgEl.width = slide.width;
      if (slide.height) imgEl.height = slide.height;
    }

    if (prevBtn) prevBtn.hidden = images.length <= 1;
    if (nextBtn) nextBtn.hidden = images.length <= 1;

    if (dotsEl) {
      var slideLabel = ((TRANSLATIONS[currentLang] || TRANSLATIONS.es).modal.slideAria) || 'Slide';
      dotsEl.innerHTML =
        images.length > 1
          ? images
            .map(function (_, idx) {
              return (
                '<button type="button" class="carousel-dot' +
                (idx === modalSlideIndex ? ' is-active' : '') +
                '" data-slide-idx="' +
                idx +
                '" aria-label="' +
                escapeHtml(slideLabel) +
                ' ' +
                (idx + 1) +
                '"></button>'
              );
            })
            .join('')
          : '';

      dotsEl.querySelectorAll('.carousel-dot').forEach(function (dot) {
        dot.addEventListener('click', function () {
          modalSlideIndex = parseInt(dot.getAttribute('data-slide-idx'), 10) || 0;
          updateModalSlide();
        });
      });
    }
  }

  function openProjectModal(projectId, triggerEl) {
    var modal = document.getElementById('project-modal');
    var projects = window.PORTFOLIO_PROJECTS || [];
    var project = projects.find(function (p) {
      return p.id === projectId;
    });
    if (!modal || !project) return;

    modalProject = project;
    modalSlideIndex = 0;
    lastFocusedBeforeModal = triggerEl || document.activeElement;

    var data = project[currentLang] || project.es;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-problem').textContent = data.problem;
    document.getElementById('modal-what-i-did').textContent = data.whatIDid;
    document.getElementById('modal-result').textContent = data.result;

    var tagsEl = document.getElementById('modal-tags');
    var modalTags = (currentLang === 'en' && Array.isArray(project.tagsEn)) ? project.tagsEn : (project.tags || []);
    tagsEl.innerHTML = modalTags
      .map(function (t) {
        return '<li class="tag">' + escapeHtml(t) + '</li>';
      })
      .join('');

    var repoLink = document.getElementById('modal-repo');
    if (project.repoUrl) {
      repoLink.href = project.repoUrl;
      repoLink.hidden = false;
    } else {
      repoLink.href = '#';
      repoLink.hidden = true;
    }

    // Ocultar "Ver demo" cuando demoUrl esté vacío
    var demoLink = document.getElementById('modal-demo');
    if (project.demoUrl) {
      demoLink.href = project.demoUrl;
      demoLink.hidden = false;
    } else {
      demoLink.href = '#';
      demoLink.hidden = true;
    }

    updateModalSlide();

    modal.hidden = false;
    document.body.classList.add('modal-open');

    var closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    var modal = document.getElementById('project-modal');
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.classList.remove('modal-open');
    modalProject = null;

    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  function initProjectModal() {
    var modal = document.getElementById('project-modal');
    if (!modal) return;

    var featuredStripBtn = document.querySelector('#proyecto-destacado [data-open-modal]');
    if (featuredStripBtn) {
      featuredStripBtn.addEventListener('click', function () {
        openProjectModal(featuredStripBtn.getAttribute('data-open-modal'), featuredStripBtn);
      });
    }

    var closeBtn = document.getElementById('modal-close');
    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');
    var modalImg = document.getElementById('modal-img');
    var modalPlaceholder = document.getElementById('modal-img-placeholder');

    if (modalImg && modalPlaceholder) {
      modalImg.addEventListener('error', function () {
        modalImg.hidden = true;
        modalPlaceholder.hidden = false;
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (!modalProject || !modalProject.images.length) return;
        modalSlideIndex = (modalSlideIndex - 1 + modalProject.images.length) % modalProject.images.length;
        updateModalSlide();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (!modalProject || !modalProject.images.length) return;
        modalSlideIndex = (modalSlideIndex + 1) % modalProject.images.length;
        updateModalSlide();
      });
    }

    document.addEventListener('keydown', function (event) {
      if (modal.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeProjectModal();
        return;
      }

      if (event.key === 'ArrowLeft' && prevBtn && !prevBtn.hidden) {
        prevBtn.click();
        return;
      }

      if (event.key === 'ArrowRight' && nextBtn && !nextBtn.hidden) {
        nextBtn.click();
        return;
      }

      if (event.key === 'Tab') {
        var focusable = Array.prototype.slice.call(
          modal.querySelectorAll('a[href]:not([hidden]), button:not([hidden]):not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
        if (!focusable.length) return;

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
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
    initThemeToggle();
    initMobileMenu();
    initPageTransitions();
    initScrollFeatures();
    initProfileFallback();
    initCopyEmail();
    initTodoCvLinks();
    initProjectFilters();
    initProjectModal();
    initLanguageSwitcher();
    initNavSpy();
    observeReveals(document);
  });
})();
