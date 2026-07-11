export const profile = {
  name: "Darwin Jácome Zavala",
  role: "Full Stack Developer",
  roleSecondary: "Tech Entrepreneur",
  email: "dadajacome@hotmail.com",
  phone: "+593 979 053 373",
  linkedin: "linkedin.com/in/darwinjacome",
  linkedinUrl: "https://linkedin.com/in/darwinjacome",
  location: "Milagro, Guayas, Ecuador",
  tagline:
    "Construyo y lidero sistemas de producción críticos en .NET y Angular — del código a la estrategia, hablando el idioma del negocio y del C-Level.",
  summary:
    "Ingeniero en Sistemas con más de 12 años liderando desarrollo de software empresarial en .NET y Angular, y cofundador de una startup tecnológica activa. Combina liderazgo técnico en entornos industriales de alta exigencia con la integración de IA generativa en el flujo de desarrollo, comunicando directamente con ejecutivos C-Level para traducir necesidades de negocio en soluciones concretas.",
};

export const featuredProjects = [
  {
    name: "Portal QR",
    tag: "Trazabilidad",
    context: "EXPALSA",
    desc: "Trazabilidad de producto en tiempo real mediante código QR en etiquetas de exportación.",
  },
  {
    name: "Módulo de Exportación",
    tag: "Angular + Web API",
    context: "EXPALSA",
    desc: "Gestión integral de contenedores desde reserva hasta despacho, con certificados y guías electrónicas.",
  },
  {
    name: "Digifact",
    tag: "Fintech / SaaS",
    context: "Seti Corp EC",
    desc: "Facturación electrónica conforme a la normativa del SRI Ecuador.",
  },
  {
    name: "Taxi Express",
    tag: "Marketplace",
    context: "Seti Corp EC",
    desc: "Plataforma de movilidad para taxis legalizados, modelo marketplace.",
  },
];

export const stats = [
  { value: "12+", label: "años de experiencia" },
  { value: "3", label: "productos SaaS activos" },
  { value: "10+", label: "sistemas en producción" },
];

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  parallel?: boolean;
  highlight: string;
  intro?: string[];
  projects?: { name: string; desc: string }[];
  outro?: string;
}

export const experience: ExperienceItem[] = [
  {
    company: "EXPALSA S.A.",
    role: "Coordinador de Desarrollo de Proyectos de Producción",
    period: "Mar 2025 - Actualidad",
    location: "Durán, Ecuador",
    current: true,
    highlight:
      "Enlace técnico-ejecutivo con C-Level, liderando arquitectura y equipo de desarrollo en sistemas de producción críticos.",
    intro: [
      "Enlace técnico-ejecutivo con C-Level para traducir necesidades de negocio en soluciones tecnológicas alineadas con la estrategia organizacional.",
      "Diseño de arquitectura de sistemas de producción de alta criticidad para empresa líder en exportación de alimentos.",
      "Gestión y mentoría del equipo de desarrollo: asignación de tareas, revisiones de código y ciclos de feedback continuo.",
      "Supervisión del pipeline completo de despliegue: integración, testing y releases a producción.",
      "Administración de Git: estrategia de branching, gestión de permisos y flujos de merge request.",
    ],
  },
  {
    company: "EXPALSA S.A.",
    role: "Analista de Sistemas Sénior",
    period: "Feb 2017 - Feb 2025",
    location: "Durán, Ecuador",
    current: false,
    highlight:
      "Lideró 7 sistemas de producción end-to-end, desde liquidación de camarón hasta trazabilidad QR de exportación.",
    intro: [
      "Liderazgo técnico end-to-end: levantamiento de requerimientos, diseño, desarrollo, QA e implementación.",
      "Gestión de equipos multidisciplinarios asegurando cumplimiento de plazos y presupuestos.",
    ],
    projects: [
      {
        name: "SPro Web",
        desc: "Sistema de liquidación de camarón (ASP.NET C#). Automatizó cálculos y generación de reportes de producción.",
      },
      {
        name: "SPROCAMARÓN",
        desc: "Control en tiempo real de saldos de órdenes de producción con sincronización por mensajería (RabbitMQ).",
      },
      {
        name: "Módulo de Exportación",
        desc: "(Angular + Web API) Gestión integral de contenedores desde reserva hasta despacho, con certificados y guías de remisión electrónicas.",
      },
      {
        name: "Sistema Mano de Obra",
        desc: "Gestión de préstamos de personal entre centros de costo con flujo de aprobaciones por niveles.",
      },
      {
        name: "Portal QR",
        desc: "Trazabilidad de producto accesible en tiempo real mediante código QR en etiquetas de exportación.",
      },
      {
        name: "Integración Biométrica ZKTeco",
        desc: "Automatización de descarga de marcaciones para control de asistencia en planta.",
      },
      {
        name: "SPRO Mobile",
        desc: "Módulo de seguridad para dispositivos handheld con trazabilidad mejorada de operaciones en planta.",
      },
    ],
  },
  {
    company: "Seti Corp EC",
    role: "Co-Fundador & Tech Lead",
    period: "Jun 2019 - Actualidad",
    location: "Ecuador",
    current: true,
    parallel: true,
    highlight:
      "Cofundó y lidera la arquitectura técnica de 3 productos SaaS activos en el mercado ecuatoriano.",
    intro: ["Startup tecnológica con 3 productos activos en el mercado ecuatoriano:"],
    projects: [
      {
        name: "Digifact",
        desc: "Sistema integral de facturación electrónica conforme a la normativa del SRI Ecuador.",
      },
      {
        name: "Taxi Express",
        desc: "Plataforma de movilidad para taxis legalizados, modelo marketplace similar a Uber.",
      },
      {
        name: "LocaList",
        desc: "Plataforma de descubrimiento de negocios y productos locales con geolocalización.",
      },
    ],
    outro:
      "Responsable de arquitectura técnica, gestión de producto, equipo de desarrollo y estrategia go-to-market.",
  },
  {
    company: "GuruSoft S.A.",
    role: "Líder de Proyectos",
    period: "Ene 2015 - Ene 2017",
    location: "Guayaquil, Ecuador",
    current: false,
    highlight:
      "Implementó facturación electrónica para bancos y grandes retailers ecuatorianos.",
    intro: [
      "Implementación y personalización del sistema e-doc de facturación electrónica para: Banco Machala, Banco Amazonas, Dole, Almacenes Juan Eljuri, EasyNet, Aprofe.",
      "Optimización del procesamiento masivo de documentos electrónicos mediante multithreading en C#.",
      "Capacitación técnica y onboarding de nuevos desarrolladores del equipo.",
      "Levantamiento de requerimientos en campo (visitas a instituciones financieras) y diseño de soluciones a medida.",
    ],
  },
  {
    company: "GuruSoft S.A.",
    role: "Ingeniero de Proyectos",
    period: "Sep 2013 - Dic 2014",
    location: "Guayaquil, Ecuador",
    current: false,
    highlight:
      "Desarrolló el core del sistema e-doc, la base del producto insignia de la empresa.",
    intro: [
      "Desarrollo del core del sistema e-doc (facturación electrónica), base del producto principal de la empresa.",
      "Integración bidireccional con ERPs de clientes mediante archivos planos, Web Services y Windows Services.",
      "Trabajo en equipos multidisciplinarios para implementar nuevas funcionalidades y asegurar estabilidad del sistema.",
    ],
  },
];

export const skillGroups = [
  {
    label: "Backend",
    items: ["C#", ".NET Core / ASP.NET (MVC, Web API, Web Forms)", "VB.NET", "Java", "PHP"],
  },
  {
    label: "Frontend",
    items: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap", "DevExpress", "Syncfusion"],
  },
  {
    label: "Bases de datos",
    items: ["SQL Server", "MySQL", "ADO.NET", "Entity Framework"],
  },
  {
    label: "Cloud & DevOps",
    items: ["Microsoft Azure", "Git (branching strategy, workflows)", "RabbitMQ"],
  },
  {
    label: "IA & Datos",
    items: ["GitHub Copilot", "Integración de LLMs en flujos de desarrollo", "Power BI"],
  },
  {
    label: "Reportes",
    items: ["Stimulsoft Reports", "Crystal Reports", "Report Viewer"],
  },
  {
    label: "Herramientas",
    items: ["Visual Studio 2022", "VS Code", "Postman", "SoapUI"],
  },
];

export const education = {
  institution: "Universidad Estatal de Milagro (UNEMI)",
  degree: "Ingeniería en Sistemas Computacionales",
  period: "2009 - 2013",
  location: "Milagro, Ecuador",
};
