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
          'Essa curiosidade também me levou às olimpíadas. Em 2018, conquistei bronze nacional na modalidade teórica da OBR, prata no Canguru, bronze na OBA e menção honrosa na OBMEP. Depois do ensino médio, fiz três anos de cursinho ITA/IME no C7S e mais um no Farias Brito, resolvendo problemas que exigiam insistência e raciocínio.',
          'Durante a preparação, fui aprovado duas vezes na AFA, uma na EFOMM e duas em Engenharia Elétrica na Unicamp pelas vagas olímpicas. Também fui aprovado em Engenharia Civil, Mecânica e de Computação no IFCE e avancei pelas etapas iniciais do ITA e do IME em várias ocasiões.',
          'Foi em 2023.1 que entrei em Engenharia de Computação no IFCE, campus Fortaleza. Ali passei da curiosidade de abrir uma máquina para a vontade de construir sistemas que ligassem software e hardware.',
        ],
      },
      {
        id: 'jogo',
        title: 'A bala que aprendeu a perseguir',
        kicker: 'Primeiro projeto em equipe · Java e libGDX',
        summary: 'O projeto final de Programação Orientada a Objetos (POO) virou meu primeiro jogo em equipe.',
        paragraphs: [
          'Eu queria que o disparo de um inimigo acompanhasse a nave. Pensei em Pitágoras para entender a distância entre eles. Na implementação, usei as diferenças de posição nos eixos X e Y a cada atualização para ajustar a trajetória do tiro.',
          'A geometria acabou mudando o jeito de jogar. Enquanto desenvolvia o jogo com Roberta Alanis e João Marcelo Pimenta, fui trabalhando também em outras partes da experiência. Além da mecânica de perseguição, trabalhei na animação da nave, no segundo jogador, nas colisões e na geração de inimigos.',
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
          'Quando vários comandos estavam agendados para o mesmo horário, o backend ficava sobrecarregado e parte deles se perdia. Além disso, no CPython, o GIL limita a execução paralela de código Python em threads de um mesmo processo. Para separar o agendamento da execução, colocamos os comandos em uma fila RabbitMQ. Assim, os workers do Celery podiam processar tarefas em paralelo, em processos distintos, e publicar cada comando no tópico MQTT correspondente no HiveMQ.',
          'Enquanto resolvíamos o gargalo no software, apareceu outro problema na bancada. Às vezes o receptor registrava interferência junto com o sinal que queríamos gravar. Usamos um capacitor como parte do filtro e voltamos a testar a captura. O problema só ficou claro quando vimos o comportamento do circuito.',
          'O TCC recebeu nota 10/10. O trabalho no ChronoAir também abriu caminho para minha primeira experiência profissional, no laboratório do meu orientador.',
        ],
        href: repositories.chronoair,
      },
      {
        id: 'experiencia',
        title: 'Da bancada ao trabalho',
        kicker: 'Experiência profissional · LAPADA, Eletra e Gridtech',
        summary: 'O trabalho no ChronoAir abriu as portas para minhas primeiras experiências profissionais.',
        paragraphs: [
          'O ChronoAir ainda estava em desenvolvimento quando consegui um estágio no LAPADA, o Laboratório de Pesquisa e Desenvolvimento Aplicado em Automação. De julho a outubro de 2025, trabalhei no laboratório enquanto avançava na reta final do TCC. No estágio, meu foco foi fazer o ESP32 se reconectar automaticamente ao Wi-Fi e ao broker MQTT. Também refiz a interface web com Bootstrap, tornando-a responsiva e mais fácil de usar, e usei Chart.js para criar dashboards interativos.',
          'Do laboratório, passei para a indústria. Em novembro de 2025, comecei um estágio na Eletra Energy Solutions, em P&D de Sistemas AMI. Trabalhei com testes de integração em Java e Spring, usando JUnit, Testcontainers e Mockito em microsserviços com SAGA. Para validar novas versões, implantei e atualizei em QA sistemas Java como o ORCA, o sistema proprietário de coleta de dados de medidores (Meter Data Collection, MDC) da Eletra e do Grupo Hexing, e configurei seus serviços e os medidores de teste. Além disso, validei integrações REST, SOAP e FTP/SFTP e documentei o fluxo de microsserviços para novos desenvolvedores. Também acompanhei a disponibilidade dos medidores e o crescimento das bases para ajudar a diagnosticar incidentes.',
          'Depois de um ano e um mês na Eletra, fui efetivado no Instituto Gridtech — Inovação e Tecnologia em Pesquisa e Desenvolvimento, ligado à Eletra. Essa efetivação foi um reflexo do meu empenho durante o estágio.',
        ],
      },
      {
        id: 'resource',
        title: 'ReSource',
        kicker: 'Backend e infraestrutura · ReSource',
        summary: 'Uma plataforma que conecta doadores às necessidades de instituições sociais e acompanha cada oferta até o recebimento.',
        paragraphs: [
          'Desenvolvemos o ReSource na disciplina de Projeto de Sistemas de Informação do IFCE: João Marcelo Cavalcante Pimenta, Caylane Paiva e eu. A plataforma faz o matching entre ofertas de doação e necessidades de instituições.',
          'Para que duas propostas não comprometessem as mesmas unidades ao mesmo tempo, trabalhei na reserva transacional de estoque. As unidades ficam reservadas enquanto a proposta avança e voltam a ficar disponíveis quando ela vence. A partir dessas mudanças de estado, uma outbox transacional e o RabbitMQ permitem preparar as notificações de forma assíncrona.',
          'Também levei esse fluxo para a interface. Minha atuação incluiu a prototipação no Figma e a construção do frontend com apoio de MCP, além do backend em Java, Spring Boot e PostgreSQL. Implementei login com Google via OAuth 2.0 e notificações por SMTP. Também cuidei dos testes e de toda a infraestrutura: domínio e DNS, VPS na OCI, Nginx, Docker, firewall e CI/CD com GitHub Actions e GHCR para publicar versões por tag. Configurei HTTPS e autenticação do domínio de e-mail com SPF, DKIM e DMARC.',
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
          'Quero continuar desenvolvendo esse tipo de projeto. Por isso, busco oportunidades em backend, IoT, sistemas embarcados e infraestrutura. Para conversar sobre uma vaga ou um projeto, me encontre no LinkedIn ou no GitHub.',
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
          'That curiosity also drew me to academic competitions. In 2018, I earned a national bronze medal in the theoretical category of OBR, silver in Canguru, bronze in OBA and an honorable mention in OBMEP. After high school, I spent three years in ITA/IME preparatory classes at C7S and another year at Farias Brito, working through problems that required persistence and reasoning.',
          'During those years, I passed the AFA entrance process twice and EFOMM once, and was admitted twice to Electrical Engineering at Unicamp through its Olympiad admission route. I also gained admission to Civil, Mechanical and Computer Engineering at IFCE and progressed through the initial stages of ITA and IME entrance exams on several occasions.',
          'I eventually started studying Computer Engineering at IFCE in Fortaleza in the first semester of 2023. I went from wanting to open up a machine to wanting to build systems that connect software and hardware.',
        ],
      },
      {
        id: 'jogo',
        title: 'The bullet that learned to follow',
        kicker: 'First team project · Java and libGDX',
        summary: 'The final project for Object-Oriented Programming became my first game built with a team.',
        paragraphs: [
          'I wanted an enemy’s shot to follow the player’s ship. Thinking about the Pythagorean theorem helped me reason about the distance between them. In the game, I used the horizontal and vertical position differences on each update to adjust the shot’s path.',
          'That bit of geometry changed how the game played. As I built the game with Roberta Alanis and João Marcelo Pimenta, I worked on other parts of the experience too. Alongside the homing projectile, I worked on the ship animation, a second player, collisions and enemy spawning.',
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
          'When several commands were scheduled for the same time, the backend became a bottleneck and some commands were lost. In CPython, the GIL also limits parallel execution of Python code across threads in the same process. To separate scheduling from execution, we put the commands on a RabbitMQ queue. Celery workers could then process tasks in parallel across separate processes and publish each command to its MQTT topic on HiveMQ.',
          'While we were addressing the software bottleneck, we ran into a different problem at the bench. The receiver sometimes picked up interference along with the signal we wanted to record. We added a capacitor as part of the filter and tested capture again. Seeing the circuit in action was what made the problem clear.',
          'The capstone received a grade of 10/10. Working on ChronoAir also led to my first professional experience in my supervisor’s lab.',
        ],
        href: repositories.chronoair,
      },
      {
        id: 'experiencia',
        title: 'From the workbench to the workplace',
        kicker: 'Professional experience · LAPADA, Eletra and Gridtech',
        summary: 'My work on ChronoAir opened the door to my first professional experiences.',
        paragraphs: [
          'ChronoAir was still in development when I earned an internship at LAPADA, the Laboratory of Applied Research and Development in Automation. From July to October 2025, I worked at the lab while finishing my capstone. My focus during the internship was making the ESP32 reconnect automatically to Wi-Fi and the MQTT broker. I also rebuilt the web interface with Bootstrap to make it responsive and easier to use, and used Chart.js to build interactive dashboards.',
          'From the lab, I moved into industry. In November 2025, I started an internship at Eletra Energy Solutions in AMI Systems R&D. I worked on Java and Spring integration tests using JUnit, Testcontainers and Mockito in SAGA-based microservices. To validate new releases, I deployed and updated Java systems in QA, including ORCA, the proprietary Meter Data Collection (MDC) system from Eletra and the Hexing Group, and configured its services and test meters. I also validated REST, SOAP and FTP/SFTP integrations, and documented the microservices workflow for new developers. I also tracked meter availability and database growth to help diagnose incidents.',
          'After a year and a month at Eletra, I moved into a permanent position at Instituto Gridtech — Inovação e Tecnologia em Pesquisa e Desenvolvimento, which is affiliated with Eletra. This reflected the effort I put into my internship.',
        ],
      },
      {
        id: 'resource',
        title: 'ReSource',
        kicker: 'Backend and infrastructure · ReSource',
        summary: 'A platform that connects donors to the needs of social organizations and tracks each offer through delivery.',
        paragraphs: [
          'João Marcelo Cavalcante Pimenta, Caylane Paiva and I developed ReSource for the Information Systems Project course at IFCE. The platform matches donation offers with the needs of social organizations.',
          'To keep simultaneous offers from reserving the same units, I worked on transactional inventory reservations. Units stay reserved as the offer progresses and become available again if it expires. A transactional outbox and RabbitMQ let the app prepare notifications asynchronously when the offer changes state.',
          'I also brought that workflow into the interface. My work included Figma prototyping and building the frontend with MCP support, alongside the Java, Spring Boot and PostgreSQL backend. I implemented Google sign-in via OAuth 2.0 and SMTP notifications. I also handled testing and the full infrastructure: the domain and DNS, an OCI VPS, Nginx, Docker, firewalls and GitHub Actions and GHCR for tag-based releases. I configured HTTPS and authenticated the email domain with SPF, DKIM and DMARC.',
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
          'I want to keep building projects like these, so I’m looking for roles in backend, IoT, embedded systems and infrastructure. If you’d like to talk about a role or a project, you can find me on LinkedIn or GitHub.',
        ],
        href: repositories.portfolio,
      },
    ],
  },
};
