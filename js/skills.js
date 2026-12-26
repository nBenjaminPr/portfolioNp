/**
 * Datos y renderizado de la sección "Habilidades" (ES / EN)
 *
 * Regla de contenido: solo datos reales, sin niveles ni porcentajes.
 * Cada texto incluye su versión en español (es) e inglés (en) y su clave data-i18n.
 */
(function () {
  'use strict';

  /**
   * Diccionario bilingüe de la sección Habilidades.
   * Mantiene la estructura { es: '...', en: '...' } en cada texto.
   */
  var SKILLS_DATA = {
    eyebrow: {
      es: 'Herramientas y criterio',
      en: 'Tools & judgment'
    },
    title: {
      es: 'Habilidades',
      en: 'Skills'
    },
    columns: {
      toolsTitle: {
        es: 'Herramientas',
        en: 'Tools'
      },
      aiTitle: {
        es: 'IA aplicada',
        en: 'Applied AI'
      },
      softTitle: {
        es: 'Habilidades blandas con respaldo',
        en: 'Soft skills backed by evidence'
      }
    },

    /* Grupos de herramientas ordenados por relevancia para People Analytics, datos y selección IT */
    toolGroups: [
      {
        id: 'datos-bi',
        titleKey: 'skills.groups.datosBi.title',
        title: {
          es: 'Datos y BI',
          en: 'Data & BI'
        },
        items: [
          {
            key: 'skills.groups.datosBi.sql',
            es: 'SQL / SQLite',
            en: 'SQL / SQLite'
          },
          {
            key: 'skills.groups.datosBi.python',
            es: 'Python (pandas, numpy)',
            en: 'Python (pandas, numpy)'
          },
          {
            key: 'skills.groups.datosBi.powerbi',
            es: 'Power BI (DAX)',
            en: 'Power BI (DAX)'
          },
          {
            key: 'skills.groups.datosBi.excel',
            es: 'Excel (tablas dinámicas, Power Query)',
            en: 'Excel (pivot tables, Power Query)'
          },
          {
            key: 'skills.groups.datosBi.looker',
            es: 'Looker Studio (proyecto "People Analytics — Retención de Talento IT Remoto")',
            en: 'Looker Studio ("People Analytics — Remote IT Talent Retention" project)'
          },
          {
            key: 'skills.groups.datosBi.streamlit',
            es: 'Streamlit',
            en: 'Streamlit'
          }
        ]
      },
      {
        id: 'rrhh-seleccion',
        titleKey: 'skills.groups.rrhh.title',
        title: {
          es: 'RR. HH. y selección',
          en: 'HR & Recruiting'
        },
        items: [
          {
            key: 'skills.groups.rrhh.payroll',
            es: 'Liquidación de sueldos',
            en: 'Payroll processing'
          },
          {
            key: 'skills.groups.rrhh.admin',
            es: 'Administración de personal',
            en: 'Personnel administration'
          },
          {
            key: 'skills.groups.rrhh.recruiting',
            es: 'Reclutamiento y selección IT',
            en: 'IT recruitment & selection'
          },
          {
            key: 'skills.groups.rrhh.turnover',
            es: 'Análisis de rotación',
            en: 'Turnover analysis'
          }
        ]
      },
      {
        id: 'automatizacion',
        titleKey: 'skills.groups.automatizacion.title',
        title: {
          es: 'Automatización',
          en: 'Automation'
        },
        items: [
          {
            key: 'skills.groups.automatizacion.gas',
            es: 'Google Apps Script',
            en: 'Google Apps Script'
          },
          {
            key: 'skills.groups.automatizacion.sheets',
            es: 'Google Sheets',
            en: 'Google Sheets'
          },
          {
            key: 'skills.groups.automatizacion.excel',
            es: 'Excel',
            en: 'Excel'
          }
        ]
      },
      {
        id: 'gestion-remoto',
        titleKey: 'skills.groups.gestion.title',
        title: {
          es: 'Gestión y trabajo remoto',
          en: 'Management & Remote Work'
        },
        items: [
          {
            key: 'skills.groups.gestion.trello',
            es: 'Trello',
            en: 'Trello'
          },
          {
            key: 'skills.groups.gestion.slack',
            es: 'Slack',
            en: 'Slack'
          },
          {
            key: 'skills.groups.gestion.zoom',
            es: 'Zoom',
            en: 'Zoom'
          },
          {
            key: 'skills.groups.gestion.meet',
            es: 'Google Meet',
            en: 'Google Meet'
          },
          {
            key: 'skills.groups.gestion.workspace',
            es: 'Google Workspace',
            en: 'Google Workspace'
          },
          {
            key: 'skills.groups.gestion.scrum',
            es: 'Scrum (fundamentos)',
            en: 'Scrum (fundamentals)'
          }
        ]
      },
      {
        id: 'programacion-web',
        titleKey: 'skills.groups.programacion.title',
        title: {
          es: 'Programación y web',
          en: 'Programming & Web'
        },
        noteKey: 'skills.groups.programacion.note',
        note: {
          es: 'React, Node.js y MongoDB aplicados en proyectos de RollingCode School, 2022-2023.',
          en: 'React, Node.js, and MongoDB applied in RollingCode School projects, 2022–2023.'
        },
        items: [
          {
            key: 'skills.groups.programacion.js',
            es: 'JavaScript',
            en: 'JavaScript'
          },
          {
            key: 'skills.groups.programacion.htmlCss',
            es: 'HTML y CSS',
            en: 'HTML & CSS'
          },
          {
            key: 'skills.groups.programacion.react',
            es: 'React',
            en: 'React'
          },
          {
            key: 'skills.groups.programacion.node',
            es: 'Node.js',
            en: 'Node.js'
          },
          {
            key: 'skills.groups.programacion.mongodb',
            es: 'MongoDB',
            en: 'MongoDB'
          },
          {
            key: 'skills.groups.programacion.git',
            es: 'Git y GitHub',
            en: 'Git & GitHub'
          }
        ]
      }
    ],

    /* Bloque de IA aplicada (columna derecha superior) */
    appliedAi: {
      items: [
        {
          id: 'claude-antigravity',
          nameKey: 'skills.ai.claudeAntigravity.name',
          descKey: 'skills.ai.claudeAntigravity.desc',
          name: {
            es: 'Claude y Antigravity',
            en: 'Claude & Antigravity'
          },
          desc: {
            es: 'construir programas y aplicaciones y ponerlos a funcionar, como este portfolio.',
            en: 'building programs and applications and getting them up and running, like this portfolio.'
          }
        },
        {
          id: 'google-apps-script',
          nameKey: 'skills.ai.appsScript.name',
          descKey: 'skills.ai.appsScript.desc',
          name: {
            es: 'Google Apps Script',
            en: 'Google Apps Script'
          },
          desc: {
            es: 'automaticé el aviso diario de cumpleaños del día y del mes, y reportes con KPIs de la base de personal, como rotación y días de vacaciones que corresponden a cada empleado. Lo uso todos los días.',
            en: "I automated a daily notification of the day's and month's birthdays, and reports with KPIs from the staff database, such as turnover and vacation days owed to each employee. I use it every day."
          }
        },
        {
          id: 'chatgpt',
          nameKey: 'skills.ai.chatgpt.name',
          descKey: 'skills.ai.chatgpt.desc',
          name: {
            es: 'ChatGPT',
            en: 'ChatGPT'
          },
          desc: {
            es: 'borradores de textos y consulta de normativa laboral, siempre contrastada con fuentes oficiales y criterio profesional.',
            en: 'drafting texts and checking labor regulations, always cross-checked against official sources and professional judgment.'
          }
        },
        {
          id: 'gemini',
          nameKey: 'skills.ai.gemini.name',
          descKey: 'skills.ai.gemini.desc',
          name: {
            es: 'Gemini',
            en: 'Gemini'
          },
          desc: {
            es: 'apoyo en la redacción de textos.',
            en: 'support for writing and editing texts.'
          }
        }
      ],
      closingKey: 'skills.ai.closing',
      closing: {
        es: 'La IA me ayuda a avanzar más rápido; las decisiones y la revisión final son mías.',
        en: 'AI helps me move faster; the decisions and final review are mine.'
      }
    },

    /* Habilidades blandas con evidencia real (columna derecha inferior) */
    softSkills: [
      {
        id: 'confidencialidad',
        skillKey: 'skills.soft.confidencialidad.skill',
        evidenceKey: 'skills.soft.confidencialidad.evidence',
        skill: {
          es: 'Confidencialidad y discreción',
          en: 'Confidentiality & discretion'
        },
        evidence: {
          es: 'manejo de datos sensibles en payroll y RR. HH., como sueldos y embargos judiciales.',
          en: 'handling sensitive payroll and HR data, such as salaries and court-ordered wage garnishments.'
        }
      },
      {
        id: 'autonomia',
        skillKey: 'skills.soft.autonomia.skill',
        evidenceKey: 'skills.soft.autonomia.evidence',
        skill: {
          es: 'Autonomía',
          en: 'Autonomy'
        },
        evidence: {
          es: 'llevo solo el área de RR. HH. de una empresa.',
          en: "I run a company's HR function on my own."
        }
      },
      {
        id: 'aprendizaje',
        skillKey: 'skills.soft.aprendizaje.skill',
        evidenceKey: 'skills.soft.aprendizaje.evidence',
        skill: {
          es: 'Aprendizaje continuo',
          en: 'Continuous learning'
        },
        evidence: {
          es: 'pasé de RR. HH. a programar (Full Stack, 2022-2023) y sumé certificaciones de datos hasta 2026.',
          en: 'transitioned from HR to programming (Full Stack, 2022–2023) and added data certifications through 2026.'
        }
      },
      {
        id: 'resolucion',
        skillKey: 'skills.soft.resolucion.skill',
        evidenceKey: 'skills.soft.resolucion.evidence',
        skill: {
          es: 'Resolver problemas concretos',
          en: 'Practical problem-solving'
        },
        evidence: {
          es: 'automaticé embargos judiciales sobre haberes en Sanatorio 9 de Julio.',
          en: 'automated court-ordered wage garnishments at Sanatorio 9 de Julio.'
        }
      },
      {
        id: 'comunicacion',
        skillKey: 'skills.soft.comunicacion.skill',
        evidenceKey: 'skills.soft.comunicacion.evidence',
        skill: {
          es: 'Comunicar con claridad',
          en: 'Clear communication'
        },
        evidence: {
          es: 'especialización en People Analytics y data storytelling, aplicado en los tableros de mis proyectos.',
          en: 'specialization in People Analytics and data storytelling, applied in my project dashboards.'
        }
      },
      {
        id: 'organizacion-remoto',
        skillKey: 'skills.soft.organizacion.skill',
        evidenceKey: 'skills.soft.organizacion.evidence',
        skill: {
          es: 'Organización y trabajo remoto',
          en: 'Organization & remote work'
        },
        evidence: {
          es: 'Trabajé de forma remota en equipo en dos proyectos web de RollingCode School: Slack para comunicarnos, Trello para organizar tareas y Zoom para coordinar. Como reclutador freelance, me organizaba con Trello y armé mi propia base de candidatos con un formulario de Google para encontrar perfiles más rápido.',
          en: 'I worked remotely as part of a team on two web projects at RollingCode School: Slack for communication, Trello for task management and Zoom for coordination. As a freelance recruiter, I organized my work with Trello and built my own candidate database with a Google Form to find profiles faster.'
        }
      }
    ]
  };

  window.PORTFOLIO_SKILLS = SKILLS_DATA;

  /**
   * Escapa caracteres especiales para evitar inyección en HTML.
   */
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Obtiene el idioma activo desde el atributo lang del documento.
   */
  function getActiveLang() {
    var lang = document.documentElement.getAttribute('lang');
    return lang === 'en' ? 'en' : 'es';
  }

  /**
   * Activa la aparición suave al hacer scroll respetando prefers-reduced-motion.
   */
  function observeSkillsReveals(root, skipAnimation) {
    var revealEls = root.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    var reduceMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (skipAnimation || reduceMotion || !('IntersectionObserver' in window)) {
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
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * Renderiza toda la sección Habilidades en el idioma activo.
   */
  function renderSkillsSection(skipAnimation) {
    var section = document.getElementById('habilidades');
    if (!section) return;

    var lang = getActiveLang();

    // Actualiza la etiqueta superior y el título de la sección
    var eyebrowEl = section.querySelector('[data-i18n="skills.eyebrow"]');
    if (eyebrowEl) {
      eyebrowEl.textContent = SKILLS_DATA.eyebrow[lang];
    }

    var titleEl = section.querySelector('[data-i18n="skills.title"]');
    if (titleEl) {
      titleEl.textContent = SKILLS_DATA.title[lang];
    }

    // Renderiza la columna izquierda: Herramientas por grupo con chips
    var toolsContainer = document.getElementById('skills-tools-list');
    var toolsHeading = section.querySelector('[data-i18n="skills.columns.toolsTitle"]');
    if (toolsHeading) {
      toolsHeading.textContent = SKILLS_DATA.columns.toolsTitle[lang];
    }

    if (toolsContainer) {
      toolsContainer.innerHTML = SKILLS_DATA.toolGroups
        .map(function (group) {
          var chipsHtml = group.items
            .map(function (item) {
              return (
                '<li class="chip skill-chip" tabindex="0" data-i18n="' +
                escapeHtml(item.key) +
                '">' +
                escapeHtml(item[lang]) +
                '</li>'
              );
            })
            .join('');

          var noteHtml = group.note
            ? '<p class="skill-group-note" data-i18n="' +
              escapeHtml(group.noteKey) +
              '">' +
              escapeHtml(group.note[lang]) +
              '</p>'
            : '';

          return (
            '<article class="card skill-group-card reveal">' +
            '  <h4 class="skill-group-title" data-i18n="' +
            escapeHtml(group.titleKey) +
            '">' +
            escapeHtml(group.title[lang]) +
            '</h4>' +
            '  <ul class="chip-list">' +
            chipsHtml +
            '  </ul>' +
            noteHtml +
            '</article>'
          );
        })
        .join('');
    }

    // Renderiza la columna derecha superior: IA aplicada
    var aiHeading = section.querySelector('[data-i18n="skills.columns.aiTitle"]');
    if (aiHeading) {
      aiHeading.textContent = SKILLS_DATA.columns.aiTitle[lang];
    }

    var aiContainer = document.getElementById('skills-ai-card');
    if (aiContainer) {
      var aiItemsHtml = SKILLS_DATA.appliedAi.items
        .map(function (item) {
          return (
            '<li class="skill-ai-item">' +
            '  <span class="skill-ai-name" data-i18n="' +
            escapeHtml(item.nameKey) +
            '">' +
            escapeHtml(item.name[lang]) +
            '</span>' +
            '  <span class="skill-ai-sep" aria-hidden="true">: </span>' +
            '  <span class="skill-ai-desc" data-i18n="' +
            escapeHtml(item.descKey) +
            '">' +
            escapeHtml(item.desc[lang]) +
            '</span>' +
            '</li>'
          );
        })
        .join('');

      aiContainer.innerHTML =
        '<ul class="skill-ai-list">' +
        aiItemsHtml +
        '</ul>' +
        '<p class="skill-ai-closing" data-i18n="' +
        escapeHtml(SKILLS_DATA.appliedAi.closingKey) +
        '">' +
        escapeHtml(SKILLS_DATA.appliedAi.closing[lang]) +
        '</p>';
    }

    // Renderiza la columna derecha inferior: Habilidades blandas con respaldo
    var softHeading = section.querySelector('[data-i18n="skills.columns.softTitle"]');
    if (softHeading) {
      softHeading.textContent = SKILLS_DATA.columns.softTitle[lang];
    }

    var softContainer = document.getElementById('skills-soft-list');
    if (softContainer) {
      softContainer.innerHTML = SKILLS_DATA.softSkills
        .map(function (item, index) {
          return (
            '<li class="skill-soft-item">' +
            '  <span class="skill-soft-index" aria-hidden="true">' +
            (index + 1) +
            '.</span>' +
            '  <div class="skill-soft-body">' +
            '    <strong class="skill-soft-name" data-i18n="' +
            escapeHtml(item.skillKey) +
            '">' +
            escapeHtml(item.skill[lang]) +
            '</strong>' +
            '    <span class="skill-soft-arrow" aria-hidden="true"> → </span>' +
            '    <span class="skill-soft-evidence" data-i18n="' +
            escapeHtml(item.evidenceKey) +
            '">' +
            escapeHtml(item.evidence[lang]) +
            '</span>' +
            '  </div>' +
            '</li>'
          );
        })
        .join('');
    }

    observeSkillsReveals(section, skipAnimation);
  }

  /**
   * Inicializa el renderizado y observa cambios en el atributo lang del documento
   * para sincronizarse automáticamente con el selector ES / EN.
   */
  function initSkillsSection() {
    renderSkillsSection(false);

    var lastLang = getActiveLang();
    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        if (mutations[i].attributeName === 'lang') {
          var nextLang = getActiveLang();
          if (nextLang !== lastLang) {
            lastLang = nextLang;
            renderSkillsSection(true);
          }
          break;
        }
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang']
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSkillsSection);
  } else {
    initSkillsSection();
  }
})();
