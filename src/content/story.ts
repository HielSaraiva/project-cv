export type Locale = 'pt' | 'en';
export type ChapterId = 'origens' | 'jogo' | 'chronoair' | 'experiencia' | 'resource' | 'portfolio';

type Chapter = {
  id: ChapterId;
  title: string;
  kicker?: string;
  summary: string;
  paragraphs: readonly string[];
  href?: string;
};

type Story = {
  intro: { title: string; summary: string };
  chapters: readonly Chapter[];
};

const repositories = {
  jogo: 'https://github.com/HielSaraiva/project-supernintendo-style-game',
  chronoair: 'https://github.com/HielSaraiva/project-chronoair',
  resource: 'https://github.com/HielSaraiva/project-re-source',
  portfolio: 'https://github.com/HielSaraiva/project-cv',
} as const;

export const stories: Record<Locale, Story> = {
  pt: {
    intro: {
      title: 'De um PC desmontado a sistemas conectados',
      summary: 'Minha formação em Engenharia de Computação no IFCE Fortaleza conecta software e sistemas embarcados. Gosto de entender o caminho inteiro entre um comando e o que ele faz no mundo.',
    },
    chapters: [
      {
        id: 'origens',
        title: 'Antes do primeiro commit',
        kicker: 'Do Ensino Médio ao IFCE Fortaleza',
        summary: 'A curiosidade veio antes do curso, entre programas, jogos e as peças do meu PC.',
        paragraphs: [
          'Fiz o ensino médio no Colégio 7 de Setembro, em Fortaleza. Gostava de instalar programas, jogar e desmontar meu PC para descobrir como ele funcionava. Também hospedava servidores locais de jogos para jogar com meus amigos. A Olimpíada Brasileira de Robótica me aproximou da programação.',
          'Em 2018, conquistei bronze nacional na modalidade teórica da OBR, prata no Canguru, bronze na OBA e menção honrosa na OBMEP. Foram três anos de cursinho ITA/IME no C7S e mais um no Farias Brito, resolvendo problemas que exigiam insistência e raciocínio.',
          'Fui aprovado duas vezes na AFA, uma na EFOMM e duas em Engenharia Elétrica na Unicamp pelas vagas olímpicas. Também fui aprovado em Engenharia Civil, Mecânica e de Computação no IFCE e avancei pelas etapas iniciais do ITA e do IME em várias ocasiões.',
          'Em 2023.1, entrei em Engenharia de Computação no IFCE, campus Fortaleza. Ali passei da curiosidade de abrir uma máquina para a vontade de construir sistemas que ligassem software e hardware.',
        ],
      },
      {
        id: 'jogo',
        title: 'A bala que aprendeu a perseguir',
        kicker: 'Primeiro projeto em equipe · Java e libGDX',
        summary: 'O projeto final de Programação Orientada a Objetos (POO) virou meu primeiro jogo em equipe.',
        paragraphs: [
          'Eu queria que o disparo de um inimigo acompanhasse a nave. Pensei em Pitágoras para entender a distância entre eles. Na implementação, usei as diferenças de posição nos eixos X e Y a cada atualização para ajustar a trajetória do tiro.',
          'Uma ideia de geometria mudou o jeito de jogar. O projeto foi desenvolvido com Roberta Alanis e João Marcelo Pimenta. Além da mecânica de perseguição, trabalhei na animação da nave, no segundo jogador, nas colisões e na geração de inimigos.',
        ],
        href: repositories.jogo,
      },
      {
        id: 'chronoair',
        title: 'ChronoAir',
        kicker: 'Trabalho de conclusão de curso · Backend e IoT',
        summary: 'Do navegador ao infravermelho. Um sistema para agendar e acionar aparelhos de ar-condicionado em espaços compartilhados.',
        paragraphs: [
          'Desenvolvemos o ChronoAir em equipe: Ryan Leite, Roberta Alanis e eu, com orientação do professor Anaxágoras Maia Girão. Cuidei do hardware, do firmware ESP32, da aplicação Django e das integrações. No protótipo, o ESP32 capturava os sinais do controle remoto para poder reproduzi-los mais tarde.',
          'Os comandos do frontend e do agendador podiam chegar ao mesmo tempo. O processamento virava um gargalo e quase todos os comandos se perdiam. Separei o recebimento da execução com RabbitMQ e processamento assíncrono em paralelo com Celery. MQTT com HiveMQ fazia o encaminhamento ao ESP32.',
          'Na bancada, às vezes o receptor registrava interferência junto com o sinal que queríamos gravar. Usamos um capacitor como parte do filtro e voltamos a testar a captura. O problema só ficou claro quando vimos o comportamento do circuito.',
          'O TCC recebeu nota 10/10. O trabalho continuou além da apresentação, com melhorias de conectividade, persistência no ESP32 e visualização de dados.',
        ],
        href: repositories.chronoair,
      },
      {
        id: 'experiencia',
        title: 'Da bancada ao trabalho',
        kicker: 'Experiência profissional · LAPADA, Eletra e Gridtech',
        summary: 'O trabalho no ChronoAir abriu as portas para minhas primeiras experiências profissionais.',
        paragraphs: [
          'A qualidade do ChronoAir me levou a um estágio em desenvolvimento de sistemas no LAPADA — Laboratório de Pesquisa e Desenvolvimento Aplicado em Automação, de julho a outubro de 2025. Ali evoluí o projeto com reconexão automática de Wi-Fi e MQTT, armazenamento NVS no ESP32 e painéis com Chart.js. Também refiz a interface responsiva com Bootstrap e implementei processamento assíncrono com Celery e RabbitMQ.',
          'Em novembro de 2025, comecei um estágio na Eletra Energy Solutions, em P&D de Sistemas AMI. Trabalhei com testes de integração em Java e Spring, usando JUnit, Testcontainers e Mockito em microsserviços com SAGA. Preparei ambientes de QA, configurei serviços e medidores, validei integrações REST, SOAP e FTP/SFTP e documentei o fluxo de microsserviços para novos desenvolvedores. Também acompanhei a disponibilidade dos medidores e o crescimento das bases para ajudar a diagnosticar incidentes.',
          'Após um ano e um mês, fui efetivado no Instituto Gridtech — Inovação e Tecnologia em Pesquisa e Desenvolvimento, ligado à Eletra. Essa efetivação foi um reflexo do meu empenho durante o estágio.',
        ],
      },
      {
        id: 'resource',
        title: 'ReSource',
        kicker: 'Backend e infraestrutura · ReSource',
        summary: 'Uma plataforma que conecta doadores às necessidades de instituições sociais e acompanha cada oferta até o recebimento.',
        paragraphs: [
          'Desenvolvemos o ReSource na disciplina de Projeto de Sistemas de Informação do IFCE: João Marcelo Cavalcante Pimenta, Caylane Paiva e eu. A plataforma faz o matching entre ofertas de doação e necessidades de instituições.',
          'No backend, trabalhei no fluxo transacional de reserva de estoque sob concorrência: as quantidades ficam reservadas enquanto a doação avança e são liberadas quando a oferta vence. O projeto também usa outbox e RabbitMQ para a comunicação assíncrona.',
          'Minha atuação incluiu a prototipação no Figma e a construção do frontend com apoio de MCP, além do backend em Java, Spring Boot e PostgreSQL. Implementei login com Google via OAuth 2.0 e notificações por SMTP. Também cuidei dos testes e de toda a infraestrutura: domínio e DNS, VPS na OCI, Nginx, Docker, firewall e CI/CD com GitHub Actions e GHCR para publicar versões por tag. Configurei HTTPS e autenticação do domínio de e-mail com SPF, DKIM e DMARC.',
        ],
        href: repositories.resource,
      },
      {
        id: 'portfolio',
        title: 'Um lugar para percorrer a história',
        kicker: 'Capítulo atual · Portfólio',
        summary: 'Este site reúne as decisões, os experimentos e os projetos que me trouxeram até aqui.',
        paragraphs: [
          'Quis que o próprio portfólio ajudasse a explicar como penso. Cada demonstração dá ao visitante uma forma de experimentar uma decisão técnica antes de olhar o código.',
          'Busco oportunidades em backend, IoT, sistemas embarcados e infraestrutura. Para conversar sobre uma vaga ou um projeto, me encontre no LinkedIn ou no GitHub.',
        ],
        href: repositories.portfolio,
      },
    ],
  },
  en: {
    intro: {
      title: 'From a PC in pieces to connected systems',
      summary: 'My background in Computer Engineering at IFCE Fortaleza connects software and embedded systems. I like tracing what happens from the moment a command is sent to the moment it changes something in the real world.',
    },
    chapters: [
      {
        id: 'origens',
        title: 'Before the first commit',
        kicker: 'From High School to IFCE Fortaleza',
        summary: 'The curiosity came first, somewhere between installing software, playing games and taking my PC apart.',
        paragraphs: [
          'I attended high school at Colégio 7 de Setembro in Fortaleza. I liked installing software, playing games and taking my PC apart to understand how it worked. I also hosted local game servers to play with friends. The Brazilian Robotics Olympiad introduced me to programming.',
          'In 2018, I earned a national bronze medal in the theoretical category of OBR, silver in Canguru, bronze in OBA and an honorable mention in OBMEP. I spent three years in ITA/IME preparatory classes at C7S and another year at Farias Brito, working through problems that required persistence and reasoning.',
          'I passed the AFA entrance process twice and EFOMM once, and was admitted twice to Electrical Engineering at Unicamp through its Olympiad admission route. I also gained admission to Civil, Mechanical and Computer Engineering at IFCE and progressed through the initial stages of ITA and IME entrance exams on several occasions.',
          'In the first semester of 2023, I started studying Computer Engineering at IFCE in Fortaleza. I went from wanting to open up a machine to wanting to build systems that connect software and hardware.',
        ],
      },
      {
        id: 'jogo',
        title: 'The bullet that learned to follow',
        kicker: 'First team project · Java and libGDX',
        summary: 'The final project for Object-Oriented Programming became my first game built with a team.',
        paragraphs: [
          'I wanted an enemy’s shot to follow the player’s ship. Thinking about the Pythagorean theorem helped me reason about the distance between them. In the game, I used the horizontal and vertical position differences on each update to adjust the shot’s path.',
          'A geometry problem changed how the game played. I built the project with Roberta Alanis and João Marcelo Pimenta. Alongside the homing projectile, I worked on the ship animation, a second player, collisions and enemy spawning.',
        ],
        href: repositories.jogo,
      },
      {
        id: 'chronoair',
        title: 'ChronoAir',
        kicker: 'Capstone project · Backend and IoT',
        summary: 'From the browser to infrared. A system for scheduling and controlling air conditioners in shared spaces.',
        paragraphs: [
          'Ryan Leite, Roberta Alanis and I developed ChronoAir as a team, supervised by Professor Anaxágoras Maia Girão. I handled the hardware, ESP32 firmware, Django application and integrations. The prototype captured infrared signals from a physical remote so the ESP32 could replay them later.',
          'Commands from the frontend and scheduler could arrive at the same time. Processing became a bottleneck and almost all commands were lost. I separated intake from execution with RabbitMQ and parallel asynchronous processing through Celery. MQTT through HiveMQ forwarded commands to the ESP32.',
          'At the bench, the receiver sometimes picked up interference along with the signal we wanted to record. We added a capacitor as part of the filter and tested capture again. Seeing the circuit in action was what made the problem clear.',
          'The capstone received a grade of 10/10. Development continued after the presentation, with improvements to connectivity, ESP32 persistence and data visualization.',
        ],
        href: repositories.chronoair,
      },
      {
        id: 'experiencia',
        title: 'From the workbench to the workplace',
        kicker: 'Professional experience · LAPADA, Eletra and Gridtech',
        summary: 'My work on ChronoAir opened the door to my first professional experiences.',
        paragraphs: [
          'The quality of ChronoAir led to a systems development internship at LAPADA — Laboratório de Pesquisa e Desenvolvimento Aplicado em Automação, from July to October 2025. There, I extended the project with automatic Wi-Fi and MQTT reconnection, NVS storage on the ESP32 and Chart.js dashboards. I also redesigned the responsive Bootstrap interface and implemented asynchronous processing with Celery and RabbitMQ.',
          'In November 2025, I started an internship at Eletra Energy Solutions in AMI Systems R&D. I worked on Java and Spring integration tests using JUnit, Testcontainers and Mockito in SAGA-based microservices. I prepared QA environments, configured services and meters, validated REST, SOAP and FTP/SFTP integrations, and documented the microservices workflow for new developers. I also tracked meter availability and database growth to help diagnose incidents.',
          'After a year and a month, I moved into a permanent position at Instituto Gridtech — Inovação e Tecnologia em Pesquisa e Desenvolvimento, which is affiliated with Eletra. This reflected the effort I put into my internship.',
        ],
      },
      {
        id: 'resource',
        title: 'ReSource',
        kicker: 'Backend and infrastructure · ReSource',
        summary: 'A platform that connects donors to the needs of social organizations and tracks each offer through delivery.',
        paragraphs: [
          'João Marcelo Cavalcante Pimenta, Caylane Paiva and I developed ReSource for the Information Systems Project course at IFCE. The platform matches donation offers with the needs of social organizations.',
          'On the backend, I worked on the transactional flow for stock reservations under concurrent requests: quantities remain reserved as a donation progresses and are released when an offer expires. The project also uses an outbox and RabbitMQ for asynchronous communication.',
          'My work included Figma prototyping and building the frontend with MCP support, alongside the Java, Spring Boot and PostgreSQL backend. I implemented Google sign-in via OAuth 2.0 and SMTP notifications. I also handled testing and the full infrastructure: the domain and DNS, an OCI VPS, Nginx, Docker, firewalls and GitHub Actions and GHCR for tag-based releases. I configured HTTPS and authenticated the email domain with SPF, DKIM and DMARC.',
        ],
        href: repositories.resource,
      },
      {
        id: 'portfolio',
        title: 'A place to walk through the story',
        kicker: 'Current chapter · Portfolio',
        summary: 'This site brings together the decisions, experiments and projects that got me here.',
        paragraphs: [
          'I wanted the portfolio itself to show how I think. Each demo gives visitors a way to try a technical decision before opening the code.',
          'I’m looking for roles in backend, IoT, embedded systems and infrastructure. If you’d like to talk about a role or a project, you can find me on LinkedIn or GitHub.',
        ],
        href: repositories.portfolio,
      },
    ],
  },
};
