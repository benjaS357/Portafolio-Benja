import { ref, computed } from 'vue'
import proyectosEn from '../data/proyectos-en.json'

const STORAGE_KEY = 'portafolio-lang'

function detectInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'es' || saved === 'en') return saved
  } catch { /* ignore */ }
  return 'es'
}

const lang = ref(detectInitialLang())

const messages = {
  es: {
    meta: {
      title: 'MastersLogic — Benjamín Velazco · Portafolio',
      description: 'Portafolio de Benjamín Velazco (MastersLogic). Desarrollo Full Stack, automatización empresarial, integración SAP, agentes de IA y aplicaciones móviles.'
    },
    nav: {
      home: 'Inicio',
      about: 'Sobre Mí',
      experience: 'Experiencia',
      services: 'Servicios',
      projects: 'Proyectos',
      flyers: 'Diseño',
      contact: 'Contacto',
      cta: 'Hablemos',
      menu: 'Menú',
      switchThemeLight: 'Cambiar a tema claro',
      switchThemeDark: 'Cambiar a tema oscuro',
      switchLang: 'Cambiar idioma a Inglés'
    },
    hero: {
      available: 'Disponible para nuevos proyectos',
      eyebrow: 'ESTUDIO DE INGENIERÍA & DESARROLLO',
      headlineLead: 'Construyo software que',
      headlineAccent: 'automatiza y escala',
      headlineEnd: 'operaciones reales.',
      subtitle: 'Soy Benjamín Velazco (MastersLogic), Desarrollador Full Stack y especialista en automatización empresarial, integración de APIs (SAP, pasarelas de pago) y sistemas con IA.',
      roles: [
        'Desarrollador Full Stack',
        'Automatización Empresarial (n8n)',
        'Integración SAP & APIs',
        'Agentes de IA & Backend'
      ],
      ctaPrimary: 'Explorar Proyectos',
      ctaWhatsapp: 'WhatsApp Directo',
      ctaCv: 'Descargar CV',
      locationLabel: 'Ubicación',
      locationValue: 'Caracas, Venezuela · Remoto',
      focusLabel: 'Especialidad',
      focusValue: 'Python · Django · Vue · Flutter · SAP · IA',
      statProjects: 'Proyectos',
      statYears: 'Años Exp.',
      statCompanies: 'Empresas',
      terminalTitle: 'masterslogic.config.ts',
      scrollDown: 'Desplazar hacia abajo'
    },
    about: {
      eyebrow: '01 / PERFIL',
      title: 'Sobre',
      titleAccent: 'Mí',
      yearsLabel: 'Años de experiencia',
      bio: 'Desarrollador Backend & Full Stack con más de 3 años de experiencia construyendo software a medida, integraciones corporativas y automatizaciones de alto impacto. Especializado en Python (Django, DRF, FastAPI), TypeScript/Node.js, React/Vue y ASP.NET Core, conectando SAP Business One, APIs bancarias y de verificación de identidad (KYC), orquestación con n8n/Kommo y agentes de IA con Gemini, Claude y CrewAI sobre servidores Ubuntu, Docker y Cloudflare. Nivel de inglés B2 técnico profesional, enfocado en arquitectura limpia, confiabilidad en producción y entrega continua.',
      pillarsTitle: 'Enfoque Principal',
      pillars: [
        { title: 'Backend & APIs Robustas', desc: 'Django, DRF, FastAPI, Node.js/TypeScript y ASP.NET Core sobre PostgreSQL y SQL Server.' },
        { title: 'Automatización, SAP & KYC', desc: 'Orquestación con n8n y Kommo, SAP Business One, APIs bancarias y verificación de identidad.' },
        { title: 'IA Aplicada a Negocios', desc: 'Agentes y asistentes con Gemini, Claude y CrewAI conectados a datos internos.' },
        { title: 'Web, Móvil & Infraestructura', desc: 'React, Vue, Next.js y Flutter desplegados sobre Ubuntu, Docker, Nginx y Cloudflare.' }
      ],
      stackTitle: 'Stack Tecnológico',
      toolsWord: 'herramientas',
      stats: {
        projects: 'Proyectos construidos',
        companies: 'Empresas impactadas',
        years: 'Años de trayectoria',
        english: 'Nivel de inglés'
      }
    },
    experience: {
      eyebrow: '02 / TRAYECTORIA',
      title: 'Experiencia',
      titleAccent: 'Profesional',
      subtitle: 'Roles donde he diseñado automatizaciones, integraciones empresariales y soluciones técnicas de alto impacto.',
      current: 'Actualidad',
      present: 'Actualidad'
    },
    services: {
      eyebrow: '03 / SERVICIOS',
      title: 'Soluciones',
      titleAccent: 'a Medida',
      subtitle: 'Tecnología pensada para ahorrar horas operativas, conectar tus sistemas y acelerar tu negocio.',
      quoteCta: 'Cotizar servicio',
      waPrefix: 'Hola! Me interesa el servicio de'
    },
    cta: {
      eyebrow: '¿LISTO PARA EMPEZAR?',
      title: '¿Tienes un proyecto o proceso que automatizar?',
      text: 'Cuéntame qué necesitas y te respondo hoy mismo con una propuesta clara, sin compromiso y sin tecnicismos.',
      waBtn: 'Cotizar por WhatsApp',
      waText: 'Hola! Tengo un proyecto en mente y quiero una cotización.',
      contactBtn: 'Ver otras vías de contacto',
      perks: ['Respuesta el mismo día', 'Cotización sin costo', 'Soporte post-entrega']
    },
    projects: {
      eyebrow: '04 / PORTAFOLIO',
      title: 'Proyectos',
      titleAccent: 'Destacados',
      subtitle: 'Sistemas empresariales, integraciones bancarias y SAP, apps móviles, agentes de IA y herramientas de escritorio.',
      searchPlaceholder: 'Buscar por nombre, tecnología o descripción...',
      showing: 'Mostrando',
      of: 'de',
      projectsWord: 'proyectos',
      viewDetail: 'Ver detalle',
      featured: 'Destacado',
      showMore: 'Cargar más proyectos',
      showLess: 'Mostrar menos',
      empty: 'No se encontraron proyectos con ese filtro o búsqueda.',
      clearFilters: 'Limpiar filtros',
      modalTechTitle: 'Stack & Herramientas',
      modalNoLinks: 'Proyecto privado o interno sin demo pública.',
      modalDemo: 'Ver Demo',
      modalCode: 'Ver Código',
      modalClose: 'Cerrar',
      share: 'Compartir',
      shareLink: 'Compartir enlace',
      shareTitle: 'Copiar enlace directo del proyecto',
      shareNativeTitle: 'Compartir con otra app',
      linkCopied: '¡Enlace copiado!',
      copiedToast: 'Enlace copiado',
      categories: {
        all: 'Todos',
        web: 'Web',
        app: 'Apps',
        backend: 'Backend / IA',
        sistemas: 'Sistemas',
        work: 'Laboral',
        personal: 'Personal',
        internship: 'Pasantías',
        university: 'Universitario',
        future: 'Futuros'
      }
    },
    flyers: {
      eyebrow: '05 / DISEÑO GRÁFICO',
      title: 'Diseño',
      titleAccent: 'Publicitario',
      subtitle: 'Material visual y flyers creados para promocionar productos digitales y servicios técnicos.',
      zoomHint: 'Ampliar'
    },
    contact: {
      eyebrow: '06 / CONTACTO',
      title: 'Hablemos de tu',
      titleAccent: 'Próximo Proyecto',
      subtitle: 'Disponible para desarrollo freelance, consultoría de automatización o posiciones remotas.',
      emailLabel: 'Correo electrónico',
      copyEmail: 'Copiar',
      copied: '¡Copiado!',
      waLabel: 'WhatsApp',
      waValue: 'Escríbeme directo · Respuesta rápida',
      locationLabel: 'Ubicación',
      locationValue: 'Caracas, Venezuela (GMT-4)',
      socialsTitle: 'Perfiles & Repositorios'
    },
    footer: {
      tagline: 'Desarrollo Full Stack, automatización empresarial e integraciones con IA a tu medida.',
      rights: 'Todos los derechos reservados.',
      builtWith: 'Diseñado y desarrollado por Benjamín Velazco'
    },
    floating: {
      waAria: 'Escríbeme por WhatsApp',
      waLabel: '¿Hablamos?',
      waDefault: 'Hola! Vi tu portafolio y me interesa conversar sobre un proyecto.',
      backToTop: 'Volver arriba'
    }
  },
  en: {
    meta: {
      title: 'MastersLogic — Benjamín Velazco · Portfolio',
      description: 'Portfolio of Benjamín Velazco (MastersLogic). Full Stack Development, business automation, SAP integrations, AI agents, and mobile applications.'
    },
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      services: 'Services',
      projects: 'Projects',
      flyers: 'Design',
      contact: 'Contact',
      cta: "Let's talk",
      menu: 'Menu',
      switchThemeLight: 'Switch to light theme',
      switchThemeDark: 'Switch to dark theme',
      switchLang: 'Switch language to Spanish'
    },
    hero: {
      available: 'Available for new projects',
      eyebrow: 'ENGINEERING & SOFTWARE STUDIO',
      headlineLead: 'I build software that',
      headlineAccent: 'automates & scales',
      headlineEnd: 'real operations.',
      subtitle: "I'm Benjamín Velazco (MastersLogic), a Full Stack Developer specializing in business automation, API integrations (SAP, payment gateways), and AI-powered systems.",
      roles: [
        'Full Stack Developer',
        'Business Automation (n8n)',
        'SAP & API Integrations',
        'AI Agents & Backend Systems'
      ],
      ctaPrimary: 'Explore Projects',
      ctaWhatsapp: 'Direct WhatsApp',
      ctaCv: 'Download CV',
      locationLabel: 'Location',
      locationValue: 'Caracas, Venezuela · Remote',
      focusLabel: 'Core Stack',
      focusValue: 'Python · Django · Vue · Flutter · SAP · AI',
      statProjects: 'Projects',
      statYears: 'Years Exp.',
      statCompanies: 'Companies',
      terminalTitle: 'masterslogic.config.ts',
      scrollDown: 'Scroll down'
    },
    about: {
      eyebrow: '01 / PROFILE',
      title: 'About',
      titleAccent: 'Me',
      yearsLabel: 'Years of experience',
      bio: 'Backend & Full Stack Developer with 3+ years of experience building custom enterprise software, mission-critical API integrations, and high-impact operational automations. Specialized in Python (Django, DRF, FastAPI), TypeScript/Node.js, React/Vue, and ASP.NET Core—connecting SAP Business One, banking & KYC identity APIs, n8n/Kommo workflows, and AI agents with Gemini, Claude, and CrewAI on Ubuntu servers, Docker, and Cloudflare. Technical B2 English proficiency, focused on clean architecture, production reliability, and continuous delivery.',
      pillarsTitle: 'Core Focus',
      pillars: [
        { title: 'Robust Backend & APIs', desc: 'Django, DRF, FastAPI, Node.js/TypeScript, and ASP.NET Core on PostgreSQL & SQL Server.' },
        { title: 'Automation, SAP & KYC', desc: 'n8n & Kommo orchestration, SAP Business One, banking APIs, and identity verification.' },
        { title: 'Applied Business AI', desc: 'Custom agents with Gemini, Claude, and CrewAI connected to internal enterprise data.' },
        { title: 'Web, Mobile & Cloud Infra', desc: 'React, Vue, Next.js, and Flutter deployed across Ubuntu, Docker, Nginx, and Cloudflare.' }
      ],
      stackTitle: 'Tech Stack',
      toolsWord: 'tools',
      stats: {
        projects: 'Projects delivered',
        companies: 'Companies impacted',
        years: 'Years of experience',
        english: 'English level'
      }
    },
    experience: {
      eyebrow: '02 / CAREER TRACK',
      title: 'Work',
      titleAccent: 'Experience',
      subtitle: 'Roles where I architected automations, enterprise integrations, and high-impact technical solutions.',
      current: 'Current',
      present: 'Present'
    },
    services: {
      eyebrow: '03 / SERVICES',
      title: 'Tailored',
      titleAccent: 'Solutions',
      subtitle: 'Technology engineered to eliminate manual bottlenecks, connect your tools, and accelerate growth.',
      quoteCta: 'Request quote',
      waPrefix: "Hi! I'm interested in your service:"
    },
    cta: {
      eyebrow: 'READY TO BUILD?',
      title: 'Have a project or workflow to automate?',
      text: "Tell me what you need and I'll reply today with a clear proposal—no commitment, no jargon.",
      waBtn: 'Quote on WhatsApp',
      waText: "Hi! I have a project in mind and I'd like to request a quote.",
      contactBtn: 'Other contact options',
      perks: ['Same-day reply', 'Free estimate', 'Post-delivery support']
    },
    projects: {
      eyebrow: '04 / PORTFOLIO',
      title: 'Featured',
      titleAccent: 'Projects',
      subtitle: 'Enterprise platforms, banking & SAP integrations, mobile apps, AI agents, and desktop utilities.',
      searchPlaceholder: 'Search by name, tech stack, or description...',
      showing: 'Showing',
      of: 'of',
      projectsWord: 'projects',
      viewDetail: 'View details',
      featured: 'Featured',
      showMore: 'Load more projects',
      showLess: 'Show less',
      empty: 'No projects matched your current filter or search.',
      clearFilters: 'Clear filters',
      modalTechTitle: 'Tech Stack & Tools',
      modalNoLinks: 'Private or internal enterprise project without a public demo.',
      modalDemo: 'Live Demo',
      modalCode: 'Source Code',
      modalClose: 'Close',
      share: 'Share',
      shareLink: 'Share link',
      shareTitle: 'Copy direct project link',
      shareNativeTitle: 'Share via app',
      linkCopied: 'Link copied!',
      copiedToast: 'Link copied',
      categories: {
        all: 'All',
        web: 'Web',
        app: 'Apps',
        backend: 'Backend / AI',
        sistemas: 'Systems',
        work: 'Work',
        personal: 'Personal',
        internship: 'Internship',
        university: 'University',
        future: 'Upcoming'
      }
    },
    flyers: {
      eyebrow: '05 / GRAPHIC DESIGN',
      title: 'Promotional',
      titleAccent: 'Design',
      subtitle: 'Visual assets and promotional flyers designed for digital products and technical services.',
      zoomHint: 'Expand'
    },
    contact: {
      eyebrow: '06 / CONTACT',
      title: "Let's Build Your",
      titleAccent: 'Next Project',
      subtitle: 'Available for freelance development, automation consulting, and remote engineering roles.',
      emailLabel: 'Email address',
      copyEmail: 'Copy',
      copied: 'Copied!',
      waLabel: 'WhatsApp',
      waValue: 'Message me directly · Fast reply',
      locationLabel: 'Location',
      locationValue: 'Caracas, Venezuela (GMT-4)',
      socialsTitle: 'Profiles & Repositories'
    },
    footer: {
      tagline: 'Full Stack engineering, business automation, and custom AI integrations.',
      rights: 'All rights reserved.',
      builtWith: 'Designed & engineered by Benjamín Velazco'
    },
    floating: {
      waAria: 'Message me on WhatsApp',
      waLabel: "Let's chat?",
      waDefault: "Hi! I saw your portfolio and I'd love to discuss a project.",
      backToTop: 'Back to top'
    }
  }
}

// English overrides for dynamic records (works whether data comes from local JSON or Supabase)
const EXPERIENCE_EN = {
  '5': {
    title: 'Backend & Automation Developer',
    period: 'Jan 2026 — Present',
    tasks: [
      'Development of technological solutions for workflow automation and internal business process integration.',
      'Integration of SAP Business One enterprise portals with custom software for reliable data synchronization.',
      'Design and implementation of complex multi-step automations using n8n and Kommo CRM to boost operational efficiency.',
      'Third-party integrations across KYC, national banking, and messaging platforms: Veridas, MetaMap/Incode, Ventia/Mixia, R4, Mercantil, BNC, Infosen, and Resend.',
      'Infrastructure support on Cloudflare and Ubuntu servers, integration QA, and internal software engineering.'
    ],
    techs: ['Python', 'Django', 'FastAPI', 'Node.js', 'TypeScript', 'SAP', 'SQL Server', 'n8n', 'Gemini', 'Cloudflare', 'Docker', 'Linux']
  },
  '3': {
    title: 'Warranty & IT Support Specialist',
    period: 'Jun 2025 — Jan 2026',
    tasks: [
      'End-to-end warranty case management, specialized hardware diagnostics, and repair of consumer technology devices.',
      'IT infrastructure maintenance and direct technical support for computing equipment.',
      'Operation of internal spare-parts inventory systems and operational case tracking.'
    ],
    techs: ['Hardware', 'Diagnostics', 'Inventory', 'IT Support']
  },
  '4': {
    title: 'IT Intern',
    period: 'Oct 2024 — Nov 2024',
    tasks: [
      'Built custom internal tools and integrations in Python (Flask, Pandas) to automate shopping mall reports, cutting report generation time by 60%.',
      'Supported deployment and configuration of corporate IT management platforms (osTicket, OCS Inventory).',
      'Collaborated on IT infrastructure initiatives, technical documentation, and end-user training.'
    ],
    techs: ['Python', 'Flask', 'Pandas', 'MySQL', 'osTicket', 'OCS Inventory']
  }
}

const EXPERIENCE_ES_TECHS = {
  '5': ['Python', 'Django', 'FastAPI', 'Node.js', 'TypeScript', 'SAP', 'SQL Server', 'n8n', 'Gemini', 'Cloudflare', 'Docker', 'Linux'],
  '3': ['Hardware', 'Diagnóstico', 'Inventario', 'Soporte TI'],
  '4': ['Python', 'Flask', 'Pandas', 'MySQL', 'osTicket', 'OCS Inventory']
}

const SERVICES_EN = {
  '1': {
    title: 'Web Development',
    description: 'I build modern, responsive, high-performance web applications tailored to real business workflows.'
  },
  '2': {
    title: 'Backend & API Engineering',
    description: 'I design robust REST APIs, optimized databases, SAP integrations, and scalable architectures.'
  },
  '3': {
    title: 'Mobile Applications',
    description: 'Cross-platform mobile apps with Flutter and React Native delivering smooth, reliable experiences.'
  },
  '4': {
    title: 'Automation & Tech Consulting',
    description: 'n8n workflows, AI agents, and architecture guidance to choose the right stack for your project.'
  }
}

const FLYERS_EN = {
  '1': { title: 'CSEN Commercial System', tag: 'Software' },
  '2': { title: 'Inventory Control', tag: 'Product' },
  '3': { title: 'Pre-Sales Campaign', tag: 'Marketing' },
  '4': { title: 'Custom Development', tag: 'Services' },
  '5': { title: 'Technical Support', tag: 'IT Services' }
}

const FLYERS_ES_TAGS = {
  '1': 'Software',
  '2': 'Producto',
  '3': 'Marketing',
  '4': 'Servicios',
  '5': 'Soporte TI'
}

const MONTH_MAP = {
  Ene: 'Jan', Feb: 'Feb', Mar: 'Mar', Abr: 'Apr', May: 'May', Jun: 'Jun',
  Jul: 'Jul', Ago: 'Aug', Sep: 'Sep', Oct: 'Oct', Nov: 'Nov', Dic: 'Dec'
}

function translatePeriod(period = '') {
  if (!period) return ''
  let out = String(period).replace(/Actualidad/gi, 'Present')
  for (const [es, en] of Object.entries(MONTH_MAP)) {
    out = out.replace(new RegExp(`\\b${es}\\b`, 'g'), en)
  }
  return out
}

function applyDocumentMeta(code) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('lang', code)
  const meta = messages[code]?.meta
  if (meta?.title) document.title = meta.title
  const desc = document.querySelector('meta[name="description"]')
  if (desc && meta?.description) desc.setAttribute('content', meta.description)
}

// Initialize document lang immediately
applyDocumentMeta(lang.value)

export function useI18n() {
  const isEn = computed(() => lang.value === 'en')
  const isEs = computed(() => lang.value === 'es')

  function setLang(code) {
    if (code !== 'es' && code !== 'en') return
    lang.value = code
    applyDocumentMeta(code)
    try { localStorage.setItem(STORAGE_KEY, code) } catch { /* ignore */ }
  }

  function toggleLang() {
    setLang(lang.value === 'es' ? 'en' : 'es')
  }

  function t(path) {
    const parts = path.split('.')
    let cur = messages[lang.value]
    for (const p of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
        cur = cur[p]
      } else {
        return path
      }
    }
    return cur
  }

  function localizeProject(project) {
    if (!project) return project
    if (lang.value !== 'en') return project
    const tr = proyectosEn[project.id]
    if (!tr) return project
    return {
      ...project,
      title: tr.title || project.title,
      short_description: tr.short_description || project.short_description,
      description: tr.description || project.description
    }
  }

  function localizeExperience(job) {
    if (!job) return job
    const idKey = String(job.id ?? '')
    const defaultTechs = (job.techs && job.techs.length)
      ? job.techs
      : (lang.value === 'en' ? (EXPERIENCE_EN[idKey]?.techs || []) : (EXPERIENCE_ES_TECHS[idKey] || []))

    if (lang.value !== 'en') {
      return { ...job, techs: defaultTechs }
    }

    const tr = EXPERIENCE_EN[idKey]
    if (tr) {
      return {
        ...job,
        title: tr.title,
        period: tr.period,
        tasks: tr.tasks,
        techs: defaultTechs
      }
    }

    // Fallback by company name if Supabase generated a different UUID/ID
    const companyLower = String(job.company || '').toLowerCase()
    if (companyLower.includes('damasco')) {
      return { ...job, ...EXPERIENCE_EN['5'], techs: defaultTechs.length ? defaultTechs : EXPERIENCE_EN['5'].techs }
    }
    if (companyLower.includes('simax') || companyLower.includes('ivoo')) {
      return { ...job, ...EXPERIENCE_EN['3'], techs: defaultTechs.length ? defaultTechs : EXPERIENCE_EN['3'].techs }
    }
    if (companyLower.includes('candelaria') || companyLower.includes('sambil')) {
      return { ...job, ...EXPERIENCE_EN['4'], techs: defaultTechs.length ? defaultTechs : EXPERIENCE_EN['4'].techs }
    }

    return {
      ...job,
      period: translatePeriod(job.period),
      techs: defaultTechs
    }
  }

  function localizeService(service, index = 0) {
    if (!service) return service
    if (lang.value !== 'en') return service
    const idKey = String(service.id ?? index + 1)
    const tr = SERVICES_EN[idKey]
    if (tr) return { ...service, ...tr }

    const titleLower = String(service.title || '').toLowerCase()
    if (titleLower.includes('web')) return { ...service, ...SERVICES_EN['1'] }
    if (titleLower.includes('backend')) return { ...service, ...SERVICES_EN['2'] }
    if (titleLower.includes('móvil') || titleLower.includes('movil') || titleLower.includes('app')) {
      return { ...service, ...SERVICES_EN['3'] }
    }
    if (titleLower.includes('consult')) return { ...service, ...SERVICES_EN['4'] }
    return service
  }

  function localizeFlyer(flyer, index = 0) {
    if (!flyer) return flyer
    const idKey = String(flyer.id ?? index + 1)
    if (lang.value === 'en') {
      const tr = FLYERS_EN[idKey]
      if (tr) return { ...flyer, title: tr.title, tag: flyer.tag || tr.tag }
      return flyer
    }
    return {
      ...flyer,
      tag: flyer.tag || FLYERS_ES_TAGS[idKey] || 'Diseño'
    }
  }

  return {
    lang,
    isEn,
    isEs,
    setLang,
    toggleLang,
    t,
    localizeProject,
    localizeExperience,
    localizeService,
    localizeFlyer
  }
}
