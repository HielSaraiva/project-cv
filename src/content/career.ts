import {
  buildCareer,
  local,
  type Entry,
  type Locale,
} from "../lib/buildCareer.ts";
export type { Entry, Locale } from "../lib/buildCareer.ts";

// Edite os dados desta seção. Uma string vale para os dois idiomas.
// Para traduções, use { pt: '...', en: '...' }.
export const identity = {
  firstName: "Hiel",
  lastName: "Saraiva",
  email: "hielsaraiva11.hs@gmail.com",
  linkedin: "https://www.linkedin.com/in/hielsaraiva/",
  github: "https://github.com/HielSaraiva",
  resume: { pt: "/cv/Hiel-Saraiva-PT.pdf", en: "/cv/Hiel-Saraiva-EN.pdf" },
  title: {
    pt: "De um PC desmontado a sistemas conectados",
    en: "From a PC in pieces to connected systems",
  },
  availability: {
    pt: "Estou aberto a oportunidades em backend, infraestrutura, IoT e sistemas embarcados.",
    en: "I’m open to opportunities in backend, infrastructure, IoT and embedded systems.",
  },
  closing: {
    pt: "Quero continuar desenvolvendo esse tipo de projeto. Por isso, busco oportunidades em backend, IoT, sistemas embarcados e infraestrutura. Para conversar sobre uma vaga ou um projeto, entre em contato por e-mail ou pelo LinkedIn.",
    en: "I want to keep building projects like these, so I’m looking for roles in backend, IoT, embedded systems and infrastructure. If you’d like to talk about a role or a project, send me an email or connect with me on LinkedIn.",
  },
  experienceTitle: {
    pt: "Da bancada ao trabalho",
    en: "From the workbench to the workplace",
  },
  experienceIntro: {
    pt: "O trabalho no ChronoAir abriu as portas para minhas primeiras experiências profissionais.",
    en: "My work on ChronoAir opened the door to my first professional experiences.",
  },
  coreSkills: [
    "Java",
    "Spring Boot",
    "Python",
    "Django",
    "PostgreSQL",
    "TypeScript",
    "React",
    "MQTT",
    "Docker",
    "GitHub Actions",
    "OCI",
  ],
};
export const fullName = identity.firstName + " " + identity.lastName;

// start e end usam AAAA-MM. end: null = em andamento.
// Omita end para um marco pontual sem data de conclusão informada.
// Ao trocar de empresa, preencha o fim do cargo anterior e acrescente outro.
// Ao iniciar um mestrado, acrescente uma formação sem alterar o emprego.
// Use o nome do curso em degree. Preencher end gera o marco de conclusão
// na Trajetória e mantém um só período no modo recrutador.
export const entries: readonly Entry[] = [
  {
    type: "education",
    start: "2023-03",
    end: "2027-06",
    institution: "IFCE · Fortaleza",
    degree: {
      pt: "Bacharelado em Engenharia de Computação",
      en: "Bachelor’s Degree in Computer Engineering",
    },
    summary: {
      pt: "Sou bacharel em Engenharia de Computação pelo IFCE, campus Fortaleza.",
      en: "I hold a bachelor’s degree in Computer Engineering from IFCE’s Fortaleza campus.",
    },
    paragraphs: [],
  },
  {
    type: "work",
    company: "LAPADA · IFCE",
    shortName: "LAPADA",
    start: "2025-07",
    end: "2025-10",
    role: {
      pt: "Estágio em desenvolvimento de sistemas",
      en: "Systems Development Intern",
    },
    technologies: ["ESP32", "MQTT", "Bootstrap", "Chart.js"],
    paragraphs: [
      {
        pt: "O ChronoAir ainda estava em desenvolvimento quando consegui um estágio no LAPADA, o Laboratório de Pesquisa e Desenvolvimento Aplicado em Automação. De julho a outubro de 2025, trabalhei no laboratório enquanto avançava na reta final do TCC. No estágio, meu foco foi fazer o ESP32 se reconectar automaticamente ao Wi-Fi e ao broker MQTT. Também refiz a interface web com Bootstrap, tornando-a responsiva e mais fácil de usar, e usei Chart.js para criar dashboards interativos.",
        en: "ChronoAir was still in development when I earned an internship at LAPADA, the Laboratory of Applied Research and Development in Automation. From July to October 2025, I worked at the lab while finishing my capstone. My focus during the internship was making the ESP32 reconnect automatically to Wi-Fi and the MQTT broker. I also rebuilt the web interface with Bootstrap to make it responsive and easier to use, and used Chart.js to build interactive dashboards.",
      },
    ],
  },
  {
    type: "work",
    company: "Eletra Energy Solutions",
    shortName: "Eletra",
    start: "2025-11",
    end: "2026-12",
    role: {
      pt: "Estágio em P&D de sistemas AMI",
      en: "AMI Systems R&D Intern",
    },
    technologies: ["Java", "Spring Boot", "JUnit", "Testcontainers", "Mockito"],
    paragraphs: [
      {
        pt: "Do laboratório, passei para a indústria. Em novembro de 2025, comecei um estágio na Eletra Energy Solutions, em P&D de Sistemas AMI. Trabalhei com testes de integração em Java e Spring, usando JUnit, Testcontainers e Mockito em microsserviços com SAGA. Para validar novas versões, implantei e atualizei em QA sistemas Java como o ORCA, o sistema proprietário de coleta de dados de medidores (Meter Data Collection, MDC) da Eletra e do Grupo Hexing, e configurei seus serviços e os medidores de teste. Além disso, validei integrações REST, SOAP e FTP/SFTP e documentei o fluxo de microsserviços para novos desenvolvedores. Também acompanhei a disponibilidade dos medidores e o crescimento das bases para ajudar a diagnosticar incidentes.",
        en: "From the lab, I moved into industry. In November 2025, I started an internship at Eletra Energy Solutions in AMI Systems R&D. I worked on Java and Spring integration tests using JUnit, Testcontainers and Mockito in SAGA-based microservices. To validate new releases, I deployed and updated Java systems in QA, including ORCA, the proprietary Meter Data Collection (MDC) system from Eletra and the Hexing Group, and configured its services and test meters. I also validated REST, SOAP and FTP/SFTP integrations, and documented the microservices workflow for new developers. I also tracked meter availability and database growth to help diagnose incidents.",
      },
    ],
  },
  {
    type: "work",
    company: { pt: "Instituto Gridtech", en: "Gridtech Institute" },
    shortName: "Gridtech",
    start: "2027-01",
    end: null,
    role: { pt: "Analista de Sistemas Jr.", en: "Junior Systems Analyst" },
    technologies: ["Java", "Spring Boot"],
    summary: {
      pt: "Trabalho com Java e Spring em sistemas AMI e medição inteligente.",
      en: "I work with Java and Spring on AMI systems and smart metering.",
    },
    paragraphs: [
      {
        pt: "Depois de um ano e dois meses na Eletra, fui efetivado no Instituto Gridtech — Inovação e Tecnologia em Pesquisa e Desenvolvimento, ligado à Eletra. Essa efetivação foi um reflexo do meu empenho durante o estágio.",
        en: "After one year and two months at Eletra, I moved into a permanent position at Gridtech Institute — Innovation and Technology in Research and Development, an institute affiliated with Eletra. This reflected the effort I put into my internship.",
      },
      {
        pt: "Na Gridtech, assumi o desenvolvimento de serviços de backend com Java e Spring Boot para sistemas de medição inteligente, a implantação e validação de versões, o monitoramento dos serviços e a investigação de falhas na aplicação e na infraestrutura.",
        en: "At Gridtech, I took on Java and Spring Boot backend development for smart metering, release deployment and validation, service monitoring, and incident investigation across applications and infrastructure.",
      },
    ],
  },
];

// Exemplos para copiar para entries acima (substitua os dados fictícios):
// {type:'work',company:'Empresa',role:{pt:'Engenheiro de Software',en:'Software Engineer'},
//  start:'2028-08',end:null,technologies:['AWS'],summary:{pt:'Desenvolvo serviços em nuvem.',en:'I build cloud services.'}},
// {type:'education',institution:'Universidade',degree:{pt:'Mestrado em Computação',en:'MSc in Computing'},
//  start:'2028-03',end:null,technologies:['PyTorch']},

// Certificações aparecem automaticamente na página e no modo recrutador.
// Omita expires, credentialUrl ou badge se não se aplicarem. Guarde a imagem em public/.
// Badge oficial: https://www.credly.com/org/amazon-web-services/badge/aws-certified-solutions-architect-associate
// {type:'certification',name:'AWS Certified Solutions Architect – Associate',issuer:'Amazon Web Services',
//  start:'2028-05',expires:'2031-05',credentialUrl:'https://example.org/credencial',
//  badge:'/badges/aws-solutions-architect-associate.png',technologies:['AWS']},

type Example = { name: string; url: string; evidence: string };
type SkillGroup = [area: string, tools: string, examples: Example[]];

function skillGroups(pt: boolean): SkillGroup[] {
  const code = (name: string, repo: string, path: string, evidence: string): Example => ({
    name, evidence, url: `${identity.github}/project-${repo}/blob/main/${path}`,
  });
  const resource = (evidence: string, path: string) => code("ReSource", "re-source", path, evidence);
  const chrono = (evidence: string, path: string) => code("ChronoAir", "chronoair", path, evidence);
  const ami = (evidence: string) => code("AMI", "ami-systems-integration", "P0/docker-compose.yml", evidence);
  return [
    [pt ? "Linguagens" : "Languages",
      "Java (8, 11, 17, 21, 25) · Python · C/C++ · JavaScript · TypeScript · Dart · SQL",
      [resource("Java 25", "pom.xml"), chrono("Python", "ac_mm_system/website/mqtt.py"), code("Questions", "questions", "lib/main.dart", "Dart")]],
    [pt ? "Backend e frameworks" : "Backend and frameworks",
      "Spring Boot · Spring Security · Spring Data JPA · Spring gRPC · Hibernate · Django · Django REST Framework",
      [resource("Spring Boot", "pom.xml"), chrono("Django", "ac_mm_system/ac_mm_system/settings.py")]],
    [pt ? "Segurança e integrações" : "Security and integrations",
      "OAuth2 · OpenID Connect (OIDC) · HTTPS/TLS · SMTP · DNS (SPF, DKIM, DMARC) · REST · SOAP",
      [resource("OAuth2 / OIDC", "README.md")]],
    [pt ? "Frontend e UI" : "Frontend and UI",
      "HTML · CSS · Astro · React · Thymeleaf · Bootstrap · Chart.js · JavaFX · Figma",
      [code("Todo List", "todo-list-react", "mvc-architecture/package.json", "React"), code("Eletra", "eletra-energy-integration", "frontend/pom.xml", "JavaFX"),
       code(pt ? "Portfólio" : "Portfolio", "cv", "package.json", "Astro")]],
    [pt ? "Mensageria e processamento assíncrono" : "Messaging and asynchronous processing",
      "Kafka · RabbitMQ · ActiveMQ Artemis · HiveMQ · MQTT · Celery",
      [chrono("MQTT / Celery", "ac_mm_system/website/tasks_mqtt.py"), ami("ActiveMQ Artemis"), resource("RabbitMQ", "compose.yaml")]],
    [pt ? "Bancos de dados e persistência" : "Databases and persistence",
      "OracleDB · MySQL · PostgreSQL · SQLite · MongoDB · Redis · Flyway",
      [resource("PostgreSQL / Flyway", "pom.xml"), ami("Redis")]],
    [pt ? "Testes automatizados" : "Automated testing",
      "JUnit · Mockito · Testcontainers · JaCoCo · PITest · Pytest",
      [resource("JUnit / Testcontainers", "pom.xml")]],
    [pt ? "Nuvem" : "Cloud",
      "Azure (VMs, VNets, App Services, Blob Storage, Entra ID / Active Directory) · OCI (Compute Instances, Networking, Email Delivery)",
      [{name: "ReSource", url: "#resource", evidence: "OCI"}]],
    ["DevOps & CI/CD",
      "Docker · Docker Compose · GitHub Actions · GHCR · Nginx · GitLab CI/CD · TeamCity · Maven",
      [resource("GitHub Actions", ".github/workflows/deploy.yml"), ami("Docker Compose")]],
    [pt ? "Sistemas operacionais" : "Operating systems",
      "Linux (Ubuntu) · Windows · macOS", []],
    [pt ? "Controle de versão" : "Version control",
      "Git · GitFlow · GitHub · GitLab", [{name: "Eletra", url: identity.github + "/project-eletra-energy-integration/branches", evidence: "GitHub"}]],
    [pt ? "Metodologias ágeis" : "Agile methodologies", "Scrum · Kanban", []],
    [pt ? "Sistemas embarcados" : "Embedded systems", "C/C++ · ESP32 · MQTT · NVS", [{name: "ChronoAir", url: "#chronoair", evidence: "ESP32"}]],
    [pt ? "IA no desenvolvimento" : "AI development tools",
      pt ? "Agentes com Claude e Codex · Inferência com Groq · Figma MCP"
         : "Agents with Claude and Codex · Groq inference · Figma MCP", []],
    [pt ? "Aprendizado de máquina" : "Machine learning", "Python · Naive Bayes · Jupyter · Django",
      [code("Naive Bayes", "naive-bayes-web", "naive_bayes_training/train_model.ipynb", "Jupyter")]],
    [pt ? "Jogos e computação gráfica" : "Games and graphics", "Java · libGDX · Python",
      [{ name: pt ? "O jogo" : "The game", url: "#jogo", evidence: "libGDX" },
       code("Chess", "chess-graphics-pipeline", "core/renderer.py", "Python")]],
  ];
}

export function careerFor(lang: Locale, source: readonly Entry[] = entries) {
  const pt = lang === "pt";
  const career = buildCareer(source, lang);
  const groups = skillGroups(pt);
  const known = new Set(groups.flatMap(([, tools]) => tools.split(" · ").map(tool => tool.split(" (")[0])));
  const skillSources = [...career.timeline].reverse();
  for (const { entry, organization } of [...skillSources, ...career.certifications]) {
    const extra = (entry.technologies ?? []).filter((t) => !known.has(t));
    if (extra.length) groups.push([organization, extra.join(" · "), []]);
    extra.forEach((t) => known.add(t));
  }
  const skills = [
    ...new Set([
      ...career.focus,
      ...identity.coreSkills,
      ...source.flatMap((e) => e.technologies ?? []),
    ]),
  ];
  const employers = new Intl.ListFormat(pt ? "pt-BR" : "en").format(
    career.employers,
  );
  return {
    ...career,
    groups,
    skills,
    intro: {
      title: local(identity.title, lang),
      position: career.position,
      summary: career.summary,
    },
    chapter: {
      title: local(identity.experienceTitle, lang),
      kicker: [
        pt ? "Trajetória" : "Journey",
        employers,
      ]
        .filter(Boolean)
        .join(" · "),
      summary: local(identity.experienceIntro, lang),
      paragraphs: career.paragraphs,
    },
  };
}
export const profiles = { pt: careerFor("pt"), en: careerFor("en") };
