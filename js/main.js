(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'portfolio_lang';
  var STORAGE_THEME_KEY = 'portfolio_theme';
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var TRANSLATIONS = {
    es: {
      meta: {
        homeTitle: 'Nicolás Benjamín Pereira | RR. HH., People Analytics & Datos',
        homeDesc:
          'Soy Licenciado en RR. HH. y aprendí a programar para trabajar mejor con datos. Portfolio de People Analytics, SQL, Python, Power BI y Excel para equipos remotos.',
        projectsTitle: 'Proyectos | Nicolás Benjamín Pereira',
        projectsDesc:
          'Explorá mis proyectos de People Analytics, Power BI, SQL, Python y Excel, con el problema que resuelven, lo que construí y sus resultados.'
      },
      a11y: { skip: 'Saltar al contenido principal' },
      nav: {
        ariaLabel: 'Navegación principal',
        home: 'Inicio',
        about: 'Sobre mí',
        experience: 'Experiencia',
        education: 'Formación',
        skills: 'Habilidades',
        projects: 'Proyectos',
        contact: 'Contacto',
        langAria: 'Selector de idioma',
        themeAria: 'Cambiar modo claro u oscuro',
        menuAria: 'Abrir menú de navegación'
      },
      hero: {
        badge: 'Busco trabajo remoto · People Analytics & HR Tech',
        role: 'Licenciado en RR. HH. · Datos & Programación',
        value:
          'Soy Licenciado en RR. HH. y aprendí a programar para poder hacer mejor mi trabajo. Me gusta entender a las personas y también lo que dicen los datos. Trabajo con SQL, Python, Power BI y Excel, y busco sumarme a un equipo, de forma remota, donde pueda aportar las dos miradas.',
        ctaProjects: 'Ver proyectos',
        ctaCv: 'Descargar CV',
        ctaContact: 'Hablemos',
        photoAlt: 'Foto de perfil de Nicolás Benjamín Pereira'
      },
      about: {
        title: 'Sobre mí',
        bioP1:
          'Vengo del mundo de Recursos Humanos y payroll, donde aprendí de cerca la importancia de la confidencialidad, la escucha activa y el trato cotidiano con las personas. Con el tiempo, la curiosidad por entender mejor lo que pasaba en los equipos me llevó a aprender programación Full Stack y análisis de datos, sumando herramientas técnicas sin perder el foco humano.',
        bioP2:
          'Me manejo con autonomía y disfruto resolver problemas concretos trabajando en equipo y comunicando hallazgos en lenguaje claro, sin vueltas. Busco sumarme de forma remota a un proyecto o equipo de People Analytics, análisis de datos o HR Tech donde pueda seguir aprendiendo y aportar criterio de RR. HH. junto con SQL, Python, Power BI y Excel.',
        countersAria: 'Resumen numérico de proyectos',
        c1Label: 'Proyectos públicos en GitHub',
        c2Label: 'Registros en el proyecto de retención',
        c3Label: 'Tests automatizados con pytest'
      },
      experience: {
        title: 'Experiencia',
        lead: 'Hacé clic en cada puesto para ver el detalle de tareas y herramientas.'
      },
      education: {
        title: 'Formación',
        lead: 'Estudios formales, cursos, certificaciones e idiomas.',
        studiesHeading: 'Estudios',
        complementaryHeading: 'Formación complementaria',
        certsHeading: 'Certificaciones',
        langsHeading: 'Idiomas'
      },
      skills: {
        title: 'Habilidades',
        lead: 'Lo técnico que uso todos los días y la forma en la que trabajo con otras personas.',
        techHeading: 'Herramientas y técnicas',
        tabsAria: 'Categorías de herramientas',
        tabs: { data: 'Datos y BI', dev: 'Programación', hr: 'RR. HH.' },
        chips: {
          excel: 'Excel (Tablas dinámicas y KPIs)',
          retention: 'Retención y rotación de talento',
          recruiting: 'Análisis de canales de reclutamiento',
          comp: 'Equidad salarial y compa-ratio'
        },
        softHeading: 'Habilidades personales',
        soft: {
          s1Title: 'Comunicación clara',
          s1Desc: 'Explico lo que muestran los datos sin tecnicismos innecesarios para que cualquiera en el equipo pueda usarlos.',
          s2Title: 'Trato con las personas',
          s2Desc: 'Vengo de RR. HH. y escucho antes de sacar conclusiones; detrás de cada registro hay una persona real.',
          s3Title: 'Confidencialidad',
          s3Desc: 'Trabajar con nóminas y datos sensibles me formó en el cuidado estricto de la privacidad de la información.',
          s4Title: 'Autonomía',
          s4Desc: 'Organizo mis tiempos, documento mi código y avanzo por mi cuenta, algo clave para trabajar en remoto.',
          s5Title: 'Aprendizaje continuo',
          s5Desc: 'Pasé de planillas manuales a programar en Python y SQL porque siempre busco aprender lo que me falta.',
          s6Title: 'Resolución de problemas',
          s6Desc: 'Antes de escribir una línea de código o armar un tablero, me aseguro de entender cuál es la pregunta real.',
          s7Title: 'Trabajo en equipo',
          s7Desc: 'Me siento cómodo colaborando entre áreas de negocio, RR. HH. y perfiles técnicos.'
        }
      },
      projects: {
        featuredTitle: 'Proyectos destacados',
        featuredLead: 'Tres trabajos concretos que podés revisar en detalle o explorar en la página completa.',
        viewAllBtn: 'Ver todos los proyectos →',
        viewDetails: 'Ver detalle',
        viewRepo: 'Ver repositorio',
        viewDemo: 'Ver demo',
        demoPendingToast: 'Todavía no publiqué la demo en vivo de este proyecto, pero podés ver todo el código en el repositorio.'
      },
      projectsPage: {
        backHome: '← Volver al inicio',
        title: 'Todos mis proyectos',
        lead: 'Filtrá por herramienta o buscá por palabra clave. Hacé clic en cualquier tarjeta para ver el detalle completo.',
        filterAria: 'Filtrar proyectos por tecnología o área',
        filterAll: 'Todos',
        filterHr: 'RR. HH.',
        searchPlaceholder: 'Buscar por nombre, tecnología o tema...',
        searchAria: 'Buscar proyectos',
        emptyMessage: 'No encontré proyectos que coincidan con ese filtro o búsqueda.',
        resetFilters: 'Limpiar filtros'
      },
      modal: {
        closeAria: 'Cerrar detalle del proyecto',
        prevAria: 'Captura anterior',
        nextAria: 'Captura siguiente',
        problemHeading: 'Qué problema resuelve',
        whatIDidHeading: 'Qué hice yo',
        resultHeading: 'Resultado',
        toolsHeading: 'Herramientas'
      },
      contact: {
        title: 'Contacto',
        lead: '¿Te interesa mi perfil o querés charlar sobre una búsqueda remota? Escribime por el canal que te quede más cómodo.',
        downloadCv: 'Descargar CV (PDF)',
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
        homeTitle: 'Nicolás Benjamín Pereira | HR, People Analytics & Data',
        homeDesc:
          "I'm an HR professional who learned to code to do my job better. Portfolio covering People Analytics, SQL, Python, Power BI, and Excel for remote teams.",
        projectsTitle: 'Projects | Nicolás Benjamín Pereira',
        projectsDesc:
          'Browse my People Analytics, Power BI, SQL, Python, and Excel projects—what problem they solve, what I built, and the real results.'
      },
      a11y: { skip: 'Skip to main content' },
      nav: {
        ariaLabel: 'Primary navigation',
        home: 'Home',
        about: 'About',
        experience: 'Experience',
        education: 'Education',
        skills: 'Skills',
        projects: 'Projects',
        contact: 'Contact',
        langAria: 'Language selector',
        themeAria: 'Toggle light or dark mode',
        menuAria: 'Open navigation menu'
      },
      hero: {
        badge: 'Open to remote roles · People Analytics & HR Tech',
        role: 'HR Graduate · Data & Programming',
        value:
          "I'm an HR professional who learned to code to do my job better. I care about understanding people and what the data says about them. I work with SQL, Python, Power BI, and Excel, and I'm looking to join a remote team where both perspectives matter.",
        ctaProjects: 'View projects',
        ctaCv: 'Download CV',
        ctaContact: "Let's talk",
        photoAlt: 'Profile photo of Nicolás Benjamín Pereira'
      },
      about: {
        title: 'About me',
        bioP1:
          'My background is in Human Resources and payroll, where working closely with people taught me how much confidentiality, active listening, and everyday empathy matter. Over time, wanting to understand team dynamics more clearly pushed me to learn Full Stack programming and data analysis—adding technical depth without losing the human side.',
        bioP2:
          "I work well independently, enjoy solving practical problems alongside a team, and like explaining findings in plain language. I'm looking for a remote role in People Analytics, data analysis, or HR Tech where I can keep learning and bring both HR judgment and hands-on skills in SQL, Python, Power BI, and Excel.",
        countersAria: 'Project numbers summary',
        c1Label: 'Public projects on GitHub',
        c2Label: 'Records analyzed in my retention project',
        c3Label: 'Automated tests with pytest'
      },
      experience: {
        title: 'Experience',
        lead: 'Click any role to expand responsibilities and tools.'
      },
      education: {
        title: 'Education',
        lead: 'Formal degrees, courses, certifications, and languages.',
        studiesHeading: 'Studies',
        complementaryHeading: 'Additional training',
        certsHeading: 'Certifications',
        langsHeading: 'Languages'
      },
      skills: {
        title: 'Skills',
        lead: 'The technical tools I use day to day and how I work with people.',
        techHeading: 'Tools & technical skills',
        tabsAria: 'Tool categories',
        tabs: { data: 'Data & BI', dev: 'Programming', hr: 'HR' },
        chips: {
          excel: 'Excel (Pivot tables & KPIs)',
          retention: 'Talent retention & turnover',
          recruiting: 'Recruiting channel analysis',
          comp: 'Pay equity & compa-ratio'
        },
        softHeading: 'Personal skills',
        soft: {
          s1Title: 'Clear communication',
          s1Desc: 'I explain what the numbers show in plain language so anyone on the team can act on them.',
          s2Title: 'Working with people',
          s2Desc: 'With an HR background, I listen before jumping to conclusions—behind every row is a real person.',
          s3Title: 'Confidentiality',
          s3Desc: 'Handling payroll and sensitive employee data taught me strict care for privacy.',
          s4Title: 'Autonomy',
          s4Desc: 'I manage my own schedule, document my code, and keep work moving—essential for remote teams.',
          s5Title: 'Continuous learning',
          s5Desc: 'I went from manual spreadsheets to Python and SQL because I always look to learn what I need next.',
          s6Title: 'Problem solving',
          s6Desc: 'Before writing code or building a dashboard, I make sure I understand the actual question.',
          s7Title: 'Teamwork',
          s7Desc: 'I enjoy collaborating across business stakeholders, HR partners, and engineering teams.'
        }
      },
      projects: {
        featuredTitle: 'Featured projects',
        featuredLead: 'Three hands-on projects you can inspect here or browse on the full projects page.',
        viewAllBtn: 'View all projects →',
        viewDetails: 'Details',
        viewRepo: 'View repository',
        viewDemo: 'Live demo',
        demoPendingToast: "This project doesn't have a live demo link yet, but you can inspect the full code in the repository."
      },
      projectsPage: {
        backHome: '← Back to home',
        title: 'All projects',
        lead: 'Filter by tool or search by keyword. Click any card to view the full breakdown.',
        filterAria: 'Filter projects by tool or area',
        filterAll: 'All',
        filterHr: 'HR',
        searchPlaceholder: 'Search by title, tool, or topic...',
        searchAria: 'Search projects',
        emptyMessage: 'No projects matched that filter or search.',
        resetFilters: 'Clear filters'
      },
      modal: {
        closeAria: 'Close project details',
        prevAria: 'Previous screenshot',
        nextAria: 'Next screenshot',
        problemHeading: 'Problem it solves',
        whatIDidHeading: 'What I did',
        resultHeading: 'Result',
        toolsHeading: 'Tools'
      },
      contact: {
        title: 'Contact',
        lead: "Interested in my background or hiring for a remote team? Reach out whichever way works best for you.",
        downloadCv: 'Download CV (PDF)',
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
    } catch (e) {}

    var browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
    return browserLang.toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  var currentLang = detectInitialLanguage();
  var isProjectsPage = Boolean(document.getElementById('all-projects-grid'));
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

  function applyLanguage(lang) {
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

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });

    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (e) {}

    renderExperience();
    renderEducation();
    renderFeaturedProjects();
    renderAllProjects();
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

  /* ==================== Tema Claro / Oscuro ==================== */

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

  /* ==================== Progreso de lectura, Volver arriba y Contadores ==================== */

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

  function observeReveals(root) {
    var revealEls = (root || document).querySelectorAll('.reveal');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    revealEls.forEach(function (el) {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });
  }

  function initAnimatedCounters() {
    var counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    function animateCounter(el) {
      var target = parseInt(el.getAttribute('data-counter'), 10);
      if (isNaN(target)) return;

      if (prefersReducedMotion) {
        el.textContent = String(target);
        return;
      }

      var duration = 700;
      var start = performance.now();

      function tick(now) {
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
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

  function renderExperience() {
    var list = document.getElementById('experience-list');
    var items = window.PORTFOLIO_EXPERIENCE;
    if (!list || !Array.isArray(items)) return;

    list.innerHTML = items
      .map(function (item, idx) {
        var data = item[currentLang] || item.es;
        var panelId = 'exp-panel-' + escapeHtml(item.id || idx);
        var bullets = (data.achievements || [])
          .map(function (ach) {
            return '<li>' + escapeHtml(ach) + '</li>';
          })
          .join('');

        return (
          '<li class="exp-item reveal">' +
          '  <span class="exp-dot" aria-hidden="true"></span>' +
          '  <article class="exp-card card">' +
          '    <button type="button" class="exp-trigger" aria-expanded="false" aria-controls="' +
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

    observeReveals(list);
  }

  /* ==================== Formación (js/education.js) ==================== */

  function renderEducation() {
    var container = document.getElementById('education-container');
    var edu = window.PORTFOLIO_EDUCATION;
    if (!container || !edu) return;

    var labels = (TRANSLATIONS[currentLang] || TRANSLATIONS.es).education;

    var studiesHtml = (edu.studies || [])
      .map(function (s) {
        var d = s[currentLang] || s.es;
        return (
          '<li class="edu-item">' +
          '  <span class="edu-period">' +
          escapeHtml(d.period) +
          '</span>' +
          '  <h4 class="edu-title">' +
          escapeHtml(d.title) +
          '</h4>' +
          '  <div class="edu-place">' +
          escapeHtml(d.institution) +
          '</div>' +
          (d.detail ? '<p class="edu-detail">' + escapeHtml(d.detail) + '</p>' : '') +
          '</li>'
        );
      })
      .join('');

    var compHtml = (edu.complementary || [])
      .map(function (c) {
        var d = c[currentLang] || c.es;
        return (
          '<li class="edu-item">' +
          '  <span class="edu-period">' +
          escapeHtml(d.period) +
          '</span>' +
          '  <h4 class="edu-title">' +
          escapeHtml(d.title) +
          '</h4>' +
          '  <div class="edu-place">' +
          escapeHtml(d.institution) +
          '</div>' +
          '</li>'
        );
      })
      .join('');

    var certsHtml = (edu.certifications || [])
      .map(function (cert) {
        var d = cert[currentLang] || cert.es;
        return (
          '<li class="edu-item">' +
          '  <span class="edu-period">' +
          escapeHtml(d.year) +
          '</span>' +
          '  <h4 class="edu-title">' +
          escapeHtml(d.title) +
          '</h4>' +
          '  <div class="edu-place">' +
          escapeHtml(d.issuer) +
          '</div>' +
          '</li>'
        );
      })
      .join('');

    var langsHtml = (edu.languages || [])
      .map(function (langItem) {
        var d = langItem[currentLang] || langItem.es;
        var pct = Math.max(0, Math.min(100, Number(langItem.levelPercent) || 0));
        return (
          '<li class="edu-item lang-item">' +
          '  <div class="lang-row">' +
          '    <span class="lang-name">' +
          escapeHtml(d.name) +
          '</span>' +
          '    <span class="lang-level">' +
          escapeHtml(d.level) +
          '</span>' +
          '  </div>' +
          '  <div class="lang-meter" aria-hidden="true"><div class="lang-meter-fill" style="width:' +
          pct +
          '%"></div></div>' +
          '</li>'
        );
      })
      .join('');

    container.innerHTML =
      '<article class="card edu-card reveal"><h3 class="subsection-title">' +
      escapeHtml(labels.studiesHeading) +
      '</h3><ul class="edu-list">' +
      studiesHtml +
      '</ul></article>' +
      '<article class="card edu-card reveal"><h3 class="subsection-title">' +
      escapeHtml(labels.complementaryHeading) +
      '</h3><ul class="edu-list">' +
      compHtml +
      '</ul></article>' +
      '<article class="card edu-card reveal"><h3 class="subsection-title">' +
      escapeHtml(labels.certsHeading) +
      '</h3><ul class="edu-list">' +
      certsHtml +
      '</ul></article>' +
      '<article class="card edu-card reveal"><h3 class="subsection-title">' +
      escapeHtml(labels.langsHeading) +
      '</h3><ul class="edu-list">' +
      langsHtml +
      '</ul></article>';

    observeReveals(container);
  }

  /* ==================== Habilidades (Pestañas) ==================== */

  function initSkillTabs() {
    var tabButtons = Array.prototype.slice.call(document.querySelectorAll('[data-skill-tab]'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[data-skill-panel]'));
    if (!tabButtons.length) return;

    function activateTab(tabName) {
      tabButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-skill-tab') === tabName;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      panels.forEach(function (panel) {
        var active = panel.getAttribute('data-skill-panel') === tabName;
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });
    }

    tabButtons.forEach(function (btn, index) {
      btn.addEventListener('click', function () {
        activateTab(btn.getAttribute('data-skill-tab'));
      });

      btn.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        var nextIndex =
          event.key === 'ArrowRight'
            ? (index + 1) % tabButtons.length
            : (index - 1 + tabButtons.length) % tabButtons.length;
        tabButtons[nextIndex].focus();
        activateTab(tabButtons[nextIndex].getAttribute('data-skill-tab'));
      });
    });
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

  /* ==================== Proyectos y Modal accesible ==================== */

  var activeFilter = 'all';
  var activeSearch = '';
  var modalProject = null;
  var modalSlideIndex = 0;
  var lastFocusedBeforeModal = null;

  function buildProjectCardHTML(project) {
    var data = project[currentLang] || project.es;
    var dict = (TRANSLATIONS[currentLang] || TRANSLATIONS.es).projects;
    var cover = (project.images && project.images[0]) || { src: '', altEs: data.title, altEn: data.title };
    var coverAlt = currentLang === 'en' ? cover.altEn : cover.altEs;
    var tagsHtml = (project.tags || [])
      .slice(0, 5)
      .map(function (t) {
        return '<li class="tag">' + escapeHtml(t) + '</li>';
      })
      .join('');

    return (
      '<article class="card project-card reveal" tabindex="0" role="button" data-project-id="' +
      escapeHtml(project.id) +
      '" aria-label="' +
      escapeHtml(data.title + ' — ' + dict.viewDetails) +
      '">' +
      '  <div class="project-thumb">' +
      '    <img src="' +
      escapeHtml(cover.src) +
      '" alt="' +
      escapeHtml(coverAlt) +
      '" width="800" height="450" loading="lazy">' +
      '  </div>' +
      '  <div class="project-body">' +
      '    <h3 class="project-title">' +
      escapeHtml(data.title) +
      '</h3>' +
      '    <p class="project-desc">' +
      escapeHtml(data.shortDesc) +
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
      '      <a class="btn btn-secondary btn-sm" href="' +
      escapeHtml(project.repoUrl) +
      '" target="_blank" rel="noopener noreferrer" data-stop-card>' +
      escapeHtml(dict.viewRepo) +
      '</a>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  function bindCardInteractions(container) {
    if (!container) return;

    container.querySelectorAll('[data-stop-card]').forEach(function (el) {
      el.addEventListener('click', function (event) {
        event.stopPropagation();
      });
    });

    container.querySelectorAll('.project-card[data-project-id]').forEach(function (card) {
      card.addEventListener('click', function () {
        openProjectModal(card.getAttribute('data-project-id'), card);
      });

      card.addEventListener('keydown', function (event) {
        if (event.target !== card) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openProjectModal(card.getAttribute('data-project-id'), card);
        }
      });
    });
  }

  function renderFeaturedProjects() {
    var grid = document.getElementById('featured-projects-grid');
    var projects = window.PORTFOLIO_PROJECTS;
    if (!grid || !Array.isArray(projects)) return;

    var featured = projects.filter(function (p) {
      return p.featured;
    }).slice(0, 3);

    grid.innerHTML = featured.map(buildProjectCardHTML).join('');
    bindCardInteractions(grid);
    observeReveals(grid);
  }

  function renderAllProjects() {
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
    observeReveals(grid);
  }

  function initProjectFilters() {
    var grid = document.getElementById('all-projects-grid');
    if (!grid) return;

    var pills = document.querySelectorAll('.filter-pill');
    var searchInput = document.getElementById('project-search');
    var resetBtn = document.getElementById('reset-filters-btn');

    function applyFilterTransition() {
      if (prefersReducedMotion) {
        renderAllProjects();
        return;
      }

      grid.querySelectorAll('.project-card').forEach(function (card) {
        card.classList.add('is-filtering-out');
      });

      setTimeout(renderAllProjects, 130);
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
        renderAllProjects();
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
        renderAllProjects();
      });
    }
  }

  function updateModalSlide() {
    if (!modalProject) return;
    var images = modalProject.images || [];
    if (!images.length) return;

    var slide = images[modalSlideIndex] || images[0];
    var imgEl = document.getElementById('modal-img');
    var dotsEl = document.getElementById('carousel-dots');
    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');

    if (imgEl) {
      imgEl.src = slide.src;
      imgEl.alt = currentLang === 'en' ? slide.altEn : slide.altEs;
    }

    if (prevBtn) prevBtn.hidden = images.length <= 1;
    if (nextBtn) nextBtn.hidden = images.length <= 1;

    if (dotsEl) {
      dotsEl.innerHTML =
        images.length > 1
          ? images
              .map(function (_, idx) {
                return (
                  '<button type="button" class="carousel-dot' +
                  (idx === modalSlideIndex ? ' is-active' : '') +
                  '" data-slide-idx="' +
                  idx +
                  '" aria-label="Slide ' +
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
    tagsEl.innerHTML = (project.tags || [])
      .map(function (t) {
        return '<li class="tag">' + escapeHtml(t) + '</li>';
      })
      .join('');

    var repoLink = document.getElementById('modal-repo');
    repoLink.href = project.repoUrl;

    var demoLink = document.getElementById('modal-demo');
    if (project.demoUrl) {
      demoLink.href = project.demoUrl;
      demoLink.classList.remove('is-disabled');
      demoLink.removeAttribute('aria-disabled');
      demoLink.removeAttribute('data-demo-pending');
    } else {
      demoLink.href = '#';
      demoLink.classList.add('is-disabled');
      demoLink.setAttribute('aria-disabled', 'true');
      demoLink.setAttribute('data-demo-pending', 'true');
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

    var closeBtn = document.getElementById('modal-close');
    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');
    var demoLink = document.getElementById('modal-demo');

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

    if (demoLink) {
      demoLink.addEventListener('click', function (event) {
        if (demoLink.getAttribute('data-demo-pending') === 'true') {
          event.preventDefault();
          var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
          showToast(dict.projects.demoPendingToast);
        }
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
          modal.querySelectorAll('a[href], button:not([hidden]):not([disabled]), [tabindex]:not([tabindex="-1"])')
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
    initSkillTabs();
    initCopyEmail();
    initProjectFilters();
    initProjectModal();
    initLanguageSwitcher();
    initAnimatedCounters();
    initNavSpy();
    observeReveals(document);
  });
})();
