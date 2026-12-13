export const profile = {
  name: "Darwin Jácome Z.",
  role: "Líder técnico",
  roleSecondary: "Senior Full Stack Developer",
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
      icon: "business",
      title: "Visión de negocio:",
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

export const personalProjects: Project[] = [];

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
  }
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

export type ExperienceIconKind =
  | "production"
  | "balances"
  | "personnel"
  | "shipping"
  | "security"
  | "installation"
  | "integration"
  | "training"
  | "development"
  | "optimization"
  | "business"
  | "architecture"
  | "deployments"
  | "version-control";

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  hidden?: boolean;
  parallel?: boolean;
  highlight: string;
  intro?: (string | {
    text: string;
    icon: ExperienceIconKind;
    link?: { label: string; href: string };
  })[];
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
      "Enlace técnico-ejecutivo con C-Level, liderando análisis, diseño y equipo de desarrollo en sistemas de producción críticos 24/7.",
    intro: [
      {
        icon: "business",
        text: "Enlace técnico-ejecutivo con C-Level para traducir necesidades de negocio en soluciones tecnológicas alineadas con la estrategia organizacional.",
      },
      {
        icon: "architecture",
        text: "Diseño de arquitectura de sistemas de producción de alta criticidad para empresa líder en exportación de alimentos.",
      },
      {
        icon: "personnel",
        text: "Gestión y mentoría del equipo de desarrollo: asignación de tareas, revisiones de código y ciclos de feedback continuo.",
      },
      {
        icon: "deployments",
        text: "Supervisión del pipeline completo de despliegue: integración, testing y releases a producción.",
      },
      {
        icon: "version-control",
        text: "Administración de Git: estrategia de branching, gestión de permisos y flujos de merge request.",
      },
    ],
  },
  {
    company: "EXPALSA S.A.",
    role: "Analista de Sistemas Sénior",
    period: "Feb 2017 - Feb 2025",
    location: "Durán, Ecuador",
    current: false,
    highlight:
      "Creación de nuevo sistema y nuevos módulos para digitalización y evitar el uso de blocks para llenando manual de información.",
    intro: [
      {
        icon: "production",
        text: "Creación desde cero del Sistema Web de Producción, para registro de liquidación de libras de los lotes procesados, realizando cuadre envío-recepción y eliminación del registro en papel.",
      },
      {
        icon: "balances",
        text: "Creación del módulo de Control de Saldos para controlar la producción según los pedidos del cliente.",
      },      
      {
        icon: "personnel",
        text: "Modifición de Sistema Desktop de Rendimiento para aplicar validación de datos y registros de tiempos.",
      },
      {
        icon: "security",
        text: "Creación de módulo para descarga de marcaciones desde dispositivos biométricos ZKTeco.",
      },
      {
        icon: "personnel",
        text: "Creación desde cero del Sistema Web de Mano de Obra para solicitar y despachar personal de planta que es prestado entre Centros de Costo.",
      },
      {
        icon: "shipping",
        text: "Creación del módulo de Embarques para registro de bookings (espacios) y así controlar los containers desde su arribo hasta que son despachados a puerto, asociando facturas, ordenes de producción, carga y documentación requerida por Exportaciones.",
      },
      {
        icon: "security",
        text: "Creación de Web API para realizar login desde aplicacion Windows Mobile y Web MVC.",
      },
    ],
    projects: [],
  },
  {
    company: "Seti Corp EC",
    hidden: true,
    role: "Co-Fundador & Tech Lead",
    period: "Jun 2019 - Actualidad",
    location: "Ecuador",
    current: true,
    parallel: true,
    highlight:
      "Cofundó y lidera la arquitectura técnica de 3 productos SaaS activos en el mercado ecuatoriano.",
    intro: ["Startup tecnológica con 3 productos activos en el mercado ecuatoriano:"],
    projects: [],
    outro:
      "Responsable de arquitectura técnica, gestión de producto, equipo de desarrollo y estrategia go-to-market.",
  },
  {
    company: "GuruSoft S.A.",
    role: "Líder de Proyectos",
    period: "Enero 2015 - Ene 2017",
    location: "Guayaquil, Ecuador",
    current: false,
    highlight:
      "Liderar implementación y personalización del sistema e-Doc para bancos y grandes retailers.",
    intro: [
      {
        icon: "installation",
        text: "Instalación y personalización del sistema e-Doc para: Banco Amazonas, Dole y Aprofe.",
      },
      {
        icon: "integration",
        text: "Creación de componentes para integración bidireccional con ERPs de clientes mediante archivos planos, Web Services y Windows Services.",
      },
      {
        icon: "training",
        text: "Capacitación técnica a los nuevos desarrolladores de la empresa.",
      },
    ],
  },
  {
    company: "GuruSoft S.A.",
    role: "Ingeniero de Proyectos",
    period: "Sep 2013 - Dic 2014",
    location: "Guayaquil, Ecuador",
    current: false,
    highlight:
      "Desarrollo del core del sistema e-doc e instalación del sistema en los clientes.",
    intro: [
      {
        icon: "development",
        text: "Desarrollo del core del sistema de facturación electrónica (e-Doc) desde la creación de la factura, generación y firma del XML, autorización en el SRI y envío del XML autorizado y RIDE al cliente.",
      },
      {
        icon: "optimization",
        text: "Optimización del procesamiento masivo de documentos electrónicos mediante multithreading en C#.",
      },
      {
        icon: "installation",
        text: "Implementación piloto del sistema en Almacenes Juan ElJuri.",
      },
      {
        icon: "installation",
        text: "Instalación del sistema en EasyNet y Banco Machala.",
        link: { label: "Banco Machala", href: "https://bmdigital.bancomachala.com/" },
      }
    ],
  },
];

export const skillGroups = [
  {
    label: "Herramientas",
    items: ["Visual Studio 2026", "VS Code", "Git (branching strategy, workflows)", "Android Studio", "NetBeans", "Eclipse", "Postman", "SoapUI", "GitHub Copilot", "Claude", "Codex", "Cursor"],
  },
  {
    label: "Frontend",
    items: ["Angular", "ASP.NET MVC", "TypeScript", "Android", "JavaScript", "HTML5", "CSS", "Bootstrap"],
  },
  {
    label: "Backend",
    items: ["C#", ".NET Core", "SignalR", "VB.NET", "PHP", "Java"],
  },
  {
    label: "Bases de datos",
    items: ["SQL Server", "MySQL", "Oracle", "PostgreSQL", "ADO.NET", "Entity Framework"],
  },
  {
    label: "Cloud",
    items: ["Microsoft Azure", "AWS", "RabbitMQ"],
  },
  {
    label: "Componentes UI",
    items: ["Infragistics", "Telerik", "Syncfusion", "DevExpress"],
  },
  {
    label: "Reportes",
    items: ["Crystal Reports", "Stimulsoft Reports", "Power BI"],
  },
];

export const education = {
  institution: "Universidad Estatal de Milagro (UNEMI)",
  degree: "Ingeniería en Sistemas Computacionales",
  period: "2009 - 2013",
  location: "Milagro, Ecuador",
  courses: [
    {
      title: "Desarrollo de Aplicaciones ASP.Net MV5",
      institution: "SIPECOM",
      logo: "/sipecom.png",
      period: "Febrero – Marzo de 2018",
    },
    {
      title: "AWS Cloud Technical Essentials",
      institution: "edX",
      logo: "/edx.png",
      period: "Junio – Julio de 2022",
    },
    {
      title: "Curso Apps de Inteligencia Artificial con C# y Azure",
      institution: "Código Facilito",
      logo: "/codigo-facilito.png",
      date: "2026-02-07",
    },
  ],
};

export type Education = typeof education;
export type Course = Education["courses"][number];
