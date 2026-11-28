export const profile = {
  name: "Darwin Jácome Z.",
  role: "Líder técnico",
  roleSecondary: "Full Stack Developer",
  email: "dadajacome@hotmail.com",
  phone: "+593 979 053 373",
  linkedin: "linkedin.com/in/darwinjacome",
  linkedinUrl: "https://linkedin.com/in/darwinjacome",
  location: "Milagro, Guayas, Ecuador",
  tagline:
    "Lidero equipos y proyectos de desarrollo que sostienen la operación de la empresa. Conecto las necesidades del negocio con soluciones en .NET y Angular, desde los requerimientos hasta su puesta en producción, integrando IA generativa en el flujo de desarrollo.",
  summary:
    "Ingeniero en Sistemas con más de 12 años construyendo el software que sostiene la operación de empresas industriales en Ecuador. Diseño arquitecturas en .NET y Angular, lidero equipos de desarrollo y llevo sistemas críticos de producción desde el requerimiento hasta el despliegue. Cofundador de Seti Corp EC, con productos SaaS en el mercado, integro IA generativa en el flujo de desarrollo para entregar más rápido y traducir los objetivos del negocio y del C-Level en soluciones que funcionan.",
};

export const valueProposition = {
  title: "Perfil profesional",
  items: [
    {
      icon: "direction",
      title: "Dirigir y fortalecer el desarrollo tecnológico:",
      description:
        "Coordinar proyectos, implementar mejoras funcionales integrales y atender requerimientos en los sistemas de producción y gestión empresarial, garantizando la continuidad y contribuyendo a la eficiencia operativa y a la toma de decisiones de la organización.",
    },
    {
      icon: "projects",
      title: "Liderar y coordinar proyectos de desarrollo:",
      description:
        "Supervisar los avances de los desarrolladores, revisar requerimientos funcionales y técnicos, validar soluciones, coordinar reuniones con las áreas involucradas y asegurar el cumplimiento de los requerimientos solicitados.",
    },
    {
      icon: "continuity",
      title: "Garantizar la continuidad operativa de los sistemas:",
      description:
        "Atender incidencias, corregir errores, gestionar usuarios, permisos y brindar soporte a las diferentes áreas para mantener la estabilidad de los procesos productivos y administrativos.",
    },
    {
      icon: "deployments",
      title: "Gestionar versiones y coordinar despliegues:",
      description:
        "Administrar repositorios, mantener actualizadas, organizar proyectos y coordinar publicaciones de cambios en ambientes de QA y producción, asegurando la correcta implementación de las sistemas.",
    },
    {
      icon: "infrastructure",
      title: "Impulsar la modernización de la infraestructura tecnológica:",
      description:
        "Participar en mejoras de arquitectura, configuración de ambientes, servicios, APIs, almacenamiento NAS y componentes en Azure, buscando mayor disponibilidad, rendimiento y escalabilidad.",
    },
    {
      icon: "business",
      title: "Visión de negocio",
      description:
        "Comunicación directa con el C-Level para convertir los objetivos del negocio en soluciones concretas.",
    },
  ],
} as const;

export type FocusIconKind = "leadership" | "systems" | "ai" | "business";

export const focusAreas: {
  title: string;
  desc: string;
  icon: FocusIconKind;
}[] = [
  {
    title: "Liderazgo técnico",
    desc: "Dirección de equipos y arquitectura de sistemas en entornos industriales críticos.",
    icon: "leadership",
  },
  {
    title: "Sistemas de producción",
    desc: "12+ años llevando software empresarial del requerimiento al despliegue.",
    icon: "systems",
  },
  {
    title: "IA generativa",
    desc: "Integración de LLMs en el flujo de desarrollo de software para acelerar los tiempos de entrega.",
    icon: "ai",
  },
  {
    title: "Visión de negocio",
    desc: "Comunicación directa con el C-Level para convertir los objetivos del negocio en soluciones concretas.",
    icon: "business",
  },
];

export type Project = {
  name: string;
  tag: string;
  context: string;
  desc: string;
  icons?: string[];
  status?: string;
  contextUrl?: string;
};

export const personalProjects: Project[] = [
  /*{
    name: "Digifact",
    tag: "DLL",
    context: "Seti Corp EC",
    status: "Vendida",
    desc: "Proceso de firma electrónica conforme a la normativa del SRI Ecuador.",
    icons: ["java"],
  },
  {
    name: "Taxi Express",
    tag: "Marketplace",
    context: "Seti Corp EC",
    desc: "Plataforma de movilidad para taxis legalizados, modelo marketplace.",
    icons: ["android"],
  },
  {
    name: "LocaList",
    tag: "Geolocalización",
    context: "Seti Corp EC",
    desc: "Plataforma de descubrimiento de negocios y productos locales con geolocalización.",
    icons: ["android"],
  },*/
];

export const workProjects: Project[] = [
  {
    name: "EDOC",
    tag: "Windows Services · C#",
    context: "GuruSoft",
    contextUrl: "https://guru-soft.com/es/",
    desc: "Proceso de generación de XML, firmado, invocación de Web Services del SRI según la ficha técnica. Una vez autorizado el documento, se genera el RIDE y se adjunta el XML en el correo enviado al cliente.",
  },
  {
    name: "SPRO Web",
    tag: "ASP.NET Web Forms · C#",
    context: "EXPALSA",
    contextUrl: "https://expalsa.com/",
    desc: "Sistema de liquidación de camarón: registro de información en línea, automatización de cuadre de libras y la generación de pdf en línea en base a los datos ingresados.",
  }/*,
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
  },*/
];

export const productionSystems = [
  "EDOC",
  "SPRO Web",
  "SPROCAMARÓN",
  "Módulo de Exportación",
  "Sistema Mano de Obra",
  "Portal QR",
  "Integración Biométrica ZKTeco",
  "SPRO Mobile",
  "Digifact",
  "Taxi Express",
  "LocaList",
];

export const stats = [
  { value: String(productionSystems.length), label: "sistemas en producción" },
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
      /*{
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
      },*/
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
      /*{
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
      },*/
    ],
    outro:
      "Responsable de arquitectura técnica, gestión de producto, equipo de desarrollo y estrategia go-to-market.",
  },
  {
    company: "GuruSoft S.A.",
    role: "Líder de Proyectos · Ingeniero de Proyectos",
    period: "Sep 2013 - Ene 2017",
    location: "Guayaquil, Ecuador",
    current: false,
    highlight:
      "Desarrolló el core del sistema e-doc y lideró su implementación de facturación electrónica para bancos y grandes retailers ecuatorianos.",
    intro: [
      "Desarrollo del core del sistema e-doc (facturación electrónica), base del producto principal de la empresa.",
      "Integración bidireccional con ERPs de clientes mediante archivos planos, Web Services y Windows Services.",
      "Implementación y personalización del sistema e-doc para: Banco Machala, Banco Amazonas, Dole, Almacenes Juan Eljuri, EasyNet, Aprofe.",
      "Optimización del procesamiento masivo de documentos electrónicos mediante multithreading en C#.",
      "Levantamiento de requerimientos en campo (visitas a instituciones financieras) y diseño de soluciones a medida.",
      "Capacitación técnica y onboarding de nuevos desarrolladores del equipo.",
      "Trabajo en equipos multidisciplinarios para asegurar la estabilidad del sistema.",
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
    items: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS", "Bootstrap", "DevExpress", "Syncfusion", "Telerik"],
  },
  {
    label: "Bases de datos",
    items: ["SQL Server", "MySQL", "Oracle", "PostgreSQL", "ADO.NET", "Entity Framework"],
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
    items: ["Visual Studio 2026", "VS Code", "Postman", "SoapUI"],
  },
];

export const education = {
  institution: "Universidad Estatal de Milagro (UNEMI)",
  degree: "Ingeniería en Sistemas Computacionales",
  period: "2009 - 2013",
  location: "Milagro, Ecuador",
};
