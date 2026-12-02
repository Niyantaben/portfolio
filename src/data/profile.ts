export type Lang = "en" | "de";
export type L = Record<Lang, string>;

export const PROFILE = {
  name: "Niyantaben Patoliya",
  email: "niyanta.patoliya95@gmail.com",
  location: "Pegnitz, Germany",
  github: "https://github.com/Niyanta-cloud",
  linkedin: "https://www.linkedin.com/in/niyantaben-patoliya-07007b164/",
  role: {
    en: "Junior Cloud Engineer | Software Developer",
    de: "Junior Cloud-Ingenieurin | Softwareentwicklerin",
  } as L,
  stack: ["AWS", "Terraform", "Docker", "Linux", "Azure", "DevOps", "Networking"],
  intro: {
    en: "Motivated IT graduate with a passion for cloud computing, automation, and innovation. Committed to building secure, scalable, and reliable cloud solutions using modern technologies.",
    de: "Motivierte IT-Absolventin mit Leidenschaft für Cloud Computing, Automatisierung und Innovation. Ich baue sichere, skalierbare und zuverlässige Cloud-Lösungen mit modernen Technologien.",
  } as L,
  about: {
    en: "Hands-on experience with AWS, Terraform, Docker, Linux, and Networking, leveraging Infrastructure as Code (IaC) and modern DevOps practices to build, automate, deploy, and manage secure, scalable, and highly available cloud infrastructure.",
    de: "Praktische Erfahrung mit AWS, Terraform, Docker, Linux und Netzwerken – mit Infrastructure as Code (IaC) und modernen DevOps-Praktiken baue, automatisiere, deploye und verwalte ich sichere, skalierbare und hochverfügbare Cloud-Infrastruktur.",
  } as L,
};

export const PILLARS: { title: L; text: L }[] = [
  {
    title: { en: "Cloud & DevOps", de: "Cloud & DevOps" },
    text: {
      en: "Hands-on experience in cloud infrastructure, Linux administration, networking, and DevOps practices.",
      de: "Praktische Erfahrung in Cloud-Infrastruktur, Linux-Administration, Netzwerken und DevOps-Praktiken.",
    },
  },
  {
    title: { en: "Problem Solver", de: "Problemlöserin" },
    text: {
      en: "Skilled in problem-solving, automation, and building efficient software. Always learning modern cloud technologies and best practices.",
      de: "Stark in Problemlösung, Automatisierung und effizienter Softwareentwicklung. Ich lerne ständig neue Cloud-Technologien und Best Practices.",
    },
  },
];

export interface TimelineItem {
  title: L;
  org: string;
  period: L;
  points: L[];
}

export const EXPERIENCE: TimelineItem[] = [
  {
    title: { en: "Software Developer", de: "Softwareentwicklerin" },
    org: "Deutsche Rentenversicherung Nordbayern",
    period: { en: "Jul 2025 – Oct 2025", de: "Jul 2025 – Okt 2025" },
    points: [
      {
        en: "Supported IT operations by monitoring data pipelines, debugging COBOL programs, and solving issues efficiently while ensuring data accuracy and compliance.",
        de: "Unterstützung des IT-Betriebs durch Überwachung von Datenpipelines, Debugging von COBOL-Programmen und effiziente Problemlösung bei gleichzeitiger Sicherstellung von Datengenauigkeit und Compliance.",
      },
      {
        en: "Contributed to modernising legacy systems with Java, JavaScript, HTML, CSS, and SQL.",
        de: "Beitrag zur Modernisierung von Legacy-Systemen mit Java, JavaScript, HTML, CSS und SQL.",
      },
    ],
  },
  {
    title: { en: "Professor / Lecturer", de: "Professorin / Dozentin" },
    org: "Yogiji Maharaj Mahavidhyalay",
    period: { en: "Aug 2018 – May 2021", de: "Aug 2018 – Mai 2021" },
    points: [
      {
        en: "Taught BCA students networking, programming, databases, web development, and cybersecurity, including LAN/WAN, the OSI model, protocols, cloud networking, and virtualisation.",
        de: "Unterrichtete BCA-Studierende in Netzwerken, Programmierung, Datenbanken, Webentwicklung und Cybersicherheit, einschließlich LAN/WAN, OSI-Modell, Protokolle, Cloud-Netzwerke und Virtualisierung.",
      },
      {
        en: "Trained and mentored students in C, C++, Java, data structures, SQL, Java EE, Android development, and full-stack web technologies.",
        de: "Ausbildung und Betreuung von Studierenden in C, C++, Java, Datenstrukturen, SQL, Java EE, Android-Entwicklung und Full-Stack-Webtechnologien.",
      },
    ],
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    title: {
      en: "IT System Administrator & Cloud Architect (AWS, Azure)",
      de: "IT-Systemadministratorin & Cloud-Architektin (AWS, Azure)",
    },
    org: "Digital Career Institute (DCI)",
    period: { en: "Feb 2026 – Present", de: "Feb 2026 – Heute" },
    points: [
      {
        en: "Cloud & infrastructure: AWS, Microsoft Azure, Terraform, Linux system administration, networking, and IT security.",
        de: "Cloud & Infrastruktur: AWS, Microsoft Azure, Terraform, Linux-Systemadministration, Netzwerke und IT-Sicherheit.",
      },
      {
        en: "DevOps & automation: Docker, Docker Compose, GitHub Actions, CI/CD pipelines, and Infrastructure as Code.",
        de: "DevOps & Automatisierung: Docker, Docker Compose, GitHub Actions, CI/CD-Pipelines und Infrastructure as Code.",
      },
      {
        en: "SRE & monitoring: Prometheus, Grafana, Loki, observability, high availability, and autoscaling.",
        de: "SRE & Monitoring: Prometheus, Grafana, Loki, Beobachtbarkeit, Hochverfügbarkeit und Autoscaling.",
      },
    ],
  },
  {
    title: { en: "Master of Computer Applications (MCA)", de: "Master of Computer Applications (MCA)" },
    org: "Gujarat Technological University",
    period: { en: "Jun 2016 – Jul 2018", de: "Jun 2016 – Jul 2018" },
    points: [
      {
        en: "Software development: Java, SQL, algorithms, and object-oriented programming.",
        de: "Softwareentwicklung: Java, SQL, Algorithmen und objektorientierte Programmierung.",
      },
      {
        en: "Data & AI: artificial intelligence, big data, and data analysis (R).",
        de: "Daten- & KI-Technologien: Künstliche Intelligenz, Big Data und Datenanalyse (R).",
      },
      {
        en: "Networks & systems: advanced networking, Linux/Unix administration, TCP/IP, DNS, and HTTP/HTTPS.",
        de: "Netzwerke & Systeme: Fortgeschrittene Netzwerke, Linux/Unix-Administration, TCP/IP, DNS und HTTP/HTTPS.",
      },
    ],
  },
  {
    title: { en: "Bachelor of Computer Applications (BCA)", de: "Bachelor of Computer Applications (BCA)" },
    org: "Saurashtra University",
    period: { en: "Jun 2013 – May 2016", de: "Jun 2013 – Mai 2016" },
    points: [
      {
        en: "Software development: C/C++, Java, .NET, PHP, databases, and web technologies.",
        de: "Softwareentwicklung: C/C++, Java, .NET, PHP, Datenbanken und Webtechnologien.",
      },
    ],
  },
];

export const SKILLS: { group: L; items: string[] }[] = [
  { group: { en: "Cloud & Infrastructure", de: "Cloud & Infrastruktur" }, items: ["AWS", "Azure", "Terraform & HCL (IaC)", "Networking"] },
  {
    group: { en: "DevOps & Tools", de: "DevOps & Tools" },
    items: ["Docker", "Kubernetes", "CI/CD", "Git/GitHub", "Linux","GitHub Actions"],
  },
  {
    group: { en: "Programming & Scripting Languages", de: "Programmier und Skriptsprachen" },
    items: ["TypeScript / JavaScript", "Java","C++","Python", "PHP", ".NET", "COBOL", "Bash / Shell", "YAML", "JSON"],
  },
  { group: { en: "Databases", de: "Datenbanken" }, items: ["SQL", "NoSQL", "PostgreSQL", "Oracle", "MongoDB"] },
  {
    group: { en: "Soft Skills & Methodologies", de: "Soft Skills & Methoden" },
    items: ["Communication", "Teamwork", "Problem Solving", "Time Management", "Troubleshooting & Root Cause Analysis"],
  },
  {
    group: { en: "Monitoring, Observability & SRE ", de: "Monitoring, Observability & SRE" },
    items: [ "Prometheus", "Grafana", "Amazon CloudWatch", "OpenTelemetry","Grafana Loki", "Alertmanager & Amazon SNS"],
  },
];

export const CERTIFICATIONS: { name: L; issuer: string; done: boolean }[] = [
  { name: { en: "Networking Basics", de: "Netzwerkgrundlagen" }, issuer: "Cisco Networking Academy", done: true },
  {
    name: { en: "AI & Automation Club – Project Developer", de: "KI- und Automatisierungsclub – Projektentwicklerin" },
    issuer: "Digital Career Institute (DCI)",
    done: true,
  },
  { name: { en: "JavaScript, COBOL", de: "JavaScript, COBOL" }, issuer: "Deutsche Rentenversicherung", done: true },
  { name: { en: "System Administration", de: "Systemadministration" }, issuer: "Digital Career Institute (DCI)", done: true },
  { name: { en: "AWS Architecture", de: "AWS-Architektur" }, issuer: "Digital Career Institute (DCI)", done: false },
  { name: { en: "Terraform (IaC)", de: "Terraform (IaC)" }, issuer: "Digital Career Institute (DCI)", done: false },
];

export function sortInProgressFirst<T>(items: readonly T[], isInProgress: (item: T) => boolean): T[] {
  return [...items].sort((a, b) => Number(isInProgress(b)) - Number(isInProgress(a)));
}

export const PROJECTS: { title: string; kind: L; text: L; tags: string[]; inProgress?: boolean; link?: string }[] = [
  {
    title: "AWS Serverless Order Management System",
    kind: { en: "Cloud infrastructure", de: "Cloud-Infrastruktur" },
    text: {
      en: "Provisioning AWS infrastructure entirely as code with Terraform — networking, compute, and security set up in a repeatable way.",
      de: "Bereitstellung von AWS-Infrastruktur vollständig als Code mit Terraform – Netzwerk, Compute und Sicherheit wiederholbar aufgebaut.",
    },
    tags: ["Terraform", "AWS", "IaC"],
    link: "https://github.com/Niyanta-cloud/AWS-Serverless-Order-Management-System",
  },
  {
    title: "Cloud Engineer IHK",
    kind: { en: "IHK further education · Cloud project", de: "IHK-Weiterbildung · Cloud-Projekt" },
    text: {
      en: "Cloud Engineer IHK programme project — planning, automating and operating cloud infrastructure with AWS, Terraform, Docker and Linux.",
      de: "Projekt im Rahmen der IHK-Weiterbildung Cloud Engineer – Planung, Automatisierung und Betrieb von Cloud-Infrastruktur mit AWS, Terraform, Docker und Linux.",
    },
    tags: ["AWS", "Terraform", "Docker", "Linux", "IHK"],
    inProgress: true,
    link: "https://github.com/Niyanta-cloud",
  },
  {
    title: "FoodLine",
    kind: { en: "Master's project · Mobile app", de: "Masterprojekt · Mobile App" },
    text: {
      en: "An Android food-ordering application with a PHP and MySQL backend.",
      de: "Eine Android-App zur Essensbestellung mit PHP- und MySQL-Backend.",
    },
    tags: ["Android Studio", "Java", "PHP", "MySQL"],
  },
  {
    title: "YMM",
    kind: { en: "Bachelor's project · Web app", de: "Bachelorprojekt · Web-App" },
    text: {
      en: "A college web application built on the MVC architecture.",
      de: "Eine Web-Anwendung für das College auf Basis der MVC-Architektur.",
    },
    tags: ["ASP.NET (C#)", "MVC", "SQL"],
  },
  {
    title: "Online Employment Card",
    kind: { en: "Bachelor's project · Web app", de: "Bachelorprojekt · Web-App" },
    text: {
      en: "A web application for issuing and managing employment cards online.",
      de: "Eine Web-Anwendung zur Online-Ausstellung und Verwaltung von Beschäftigungskarten.",
    },
    tags: ["ASP.NET (C#)", "MVC", "SQL"],
  },
];

export const LANGUAGES: { name: L; level: L }[] = [
  { name: { en: "German", de: "Deutsch" }, level: { en: "B2", de: "B2" } },
  { name: { en: "English", de: "Englisch" }, level: { en: "C1", de: "C1" } },
  { name: { en: "Gujarati", de: "Gujarati" }, level: { en: "Native", de: "Muttersprache" } },
  { name: { en: "Hindi", de: "Hindi" }, level: { en: "Native", de: "Muttersprache" } },
  { name: { en: "Sanskrit", de: "Sanskrit" }, level: { en: "Reading", de: "Lesen" } },
];

export const FAQ: { q: L; a: L }[] = [
  {
    q: { en: "Do you have a valid work permit for Germany?", de: "Haben Sie eine gültige Arbeitserlaubnis für Deutschland?" },
    a: { en: "Yes, I have a valid work permit for Germany.", de: "Ja, ich habe eine gültige Arbeitserlaubnis für Deutschland." },
  },
  {
    q: { en: "Are you willing to relocate within Germany?", de: "Sind Sie bereit, innerhalb Deutschlands umzuziehen?" },
    a: { en: "Yes, I am willing to relocate within Germany.", de: "Ja, ich bin bereit, innerhalb Deutschlands umzuziehen." },
  },
  {
    q: { en: "Are you open to remote or hybrid work?", de: "Sind Sie offen für Remote-/Hybridarbeit?" },
    a: { en: "Yes, I am open to remote, hybrid, and on-site work.", de: "Ja, ich bin offen für Remote-, Hybrid- und Vor-Ort-Arbeit." },
  },
  {
    q: { en: "Is your degree recognised in Germany?", de: "Wird Ihr Bildungsabschluss in Deutschland anerkannt?" },
    a: { en: "Yes, my degree is officially recognised in Germany.", de: "Ja, mein Bildungsabschluss wird in Deutschland offiziell anerkannt." },
  },
];

export const UI = {
  openToWork: { en: "Open to work", de: "Offen für Arbeit" },
  navAbout: { en: "About", de: "Über mich" },
  navSkills: { en: "Skills", de: "Fähigkeiten" },
  navProjects: { en: "Projects", de: "Projekte" },
  navContact: { en: "Contact", de: "Kontakt" },
  contactMe: { en: "Contact me", de: "Kontakt" },
  viewProjects: { en: "View projects", de: "Projekte ansehen" },
  aboutTitle: { en: "About me", de: "Über mich" },
  experience: { en: "Experience", de: "Erfahrung" },
  education: { en: "Education", de: "Bildung" },
  languages: { en: "Languages", de: "Sprachen" },
  skillsTitle: { en: "Technical skills", de: "Technische Fähigkeiten" },
  certifications: { en: "Certifications", de: "Zertifikate" },
  completed: { en: "Completed", de: "Abgeschlossen" },
  inProgress: { en: "In progress", de: "In Bearbeitung" },
  projectsTitle: { en: "Projects", de: "Projekte" },
  moreOnGithub: { en: "More on GitHub", de: "Mehr auf GitHub" },
  contactTitle: { en: "Contact", de: "Kontakt" },
  profileDetails: { en: "Profile details", de: "Profildetails" },
  faq: { en: "FAQ", de: "FAQ" },
  highlights: { en: "At a glance", de: "Auf einen Blick" },
  rights: { en: "All rights reserved.", de: "Alle Rechte vorbehalten." },
} satisfies Record<string, L>;
