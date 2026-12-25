export type Locale = 'pt' | 'en';
export type ChapterId = 'origens' | 'jogo' | 'chronoair' | 'resource' | 'portfolio';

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
      summary: 'Sou estudante de Engenharia de Computação no IFCE Fortaleza. Construo software e sistemas embarcados e gosto de entender o caminho inteiro entre um comando e o que ele faz no mundo.',
    },
    chapters: [
      {
        id: 'origens',
        title: 'Antes do primeiro commit',
        kicker: 'Origens · IFCE Fortaleza',
        summary: 'A curiosidade veio antes do curso, entre programas, jogos e as peças do meu PC.',
        paragraphs: [
          'No ensino médio, comecei a programar com a Olimpíada Brasileira de Robótica e ganhei uma medalha de bronze. Eu gostava dos problemas de matemática da turma ITA/IME do C7S e de descobrir como as coisas funcionavam desmontando meu próprio computador.',
          'Em 2023.1, entrei em Engenharia de Computação no IFCE, campus Fortaleza. Ali passei da curiosidade de abrir uma máquina para a vontade de construir sistemas que ligassem software e hardware.',
        ],
      },
      {
        id: 'jogo',
        title: 'A bala que aprendeu a perseguir',
        kicker: 'Primeiro projeto em equipe · Java e libGDX',
        summary: 'Um exercício de programação orientada a objetos virou meu primeiro jogo em equipe.',
        paragraphs: [
          'Eu queria que o disparo de um inimigo acompanhasse a nave. Pensei em Pitágoras para entender a distância entre eles. Na implementação, usei as diferenças de posição nos eixos X e Y a cada atualização para ajustar a trajetória do tiro.',
          'Uma ideia de geometria mudou o jeito de jogar. O projeto foi desenvolvido com Roberta Alanis e João Marcelo Pimenta. Entre minhas contribuições, implementei a mecânica de perseguição.',
        ],
        href: repositories.jogo,
      },
      {
        id: 'chronoair',
        title: 'ChronoAir',
        kicker: 'Trabalho de conclusão de curso · Backend e IoT',
        summary: 'Do navegador ao infravermelho. Um sistema para agendar e acionar aparelhos de ar-condicionado em espaços compartilhados.',
        paragraphs: [
          'Trabalhei no circuito, no firmware ESP32, na aplicação Django e nas integrações. No protótipo, o ESP32 capturava os sinais do controle remoto para poder reproduzi-los mais tarde.',
          'Quando vários comandos chegavam juntos, precisei separar o recebimento do processamento. Usei RabbitMQ como fila de tarefas, Celery para processá-las e MQTT com HiveMQ para encaminhar os comandos ao ESP32.',
          'Na bancada, às vezes o receptor registrava interferência junto com o sinal que queríamos gravar. Usamos um capacitor como parte do filtro e voltamos a testar a captura. O problema só ficou claro quando vimos o comportamento do circuito.',
        ],
        href: repositories.chronoair,
      },
      {
        id: 'resource',
        title: 'ReSource',
        kicker: 'Backend · Aplicação e operação',
        summary: 'Uma plataforma que conecta doadores às necessidades de instituições sociais e acompanha cada oferta até o recebimento.',
        paragraphs: [
          'Uma oferta passa por avaliação, entrega e confirmação. Implementei o fluxo transacional para reservar quantidades enquanto a doação avança e liberar a reserva quando a oferta vence.',
          'Levei a aplicação da implementação à operação. Trabalhei com Java, Spring Boot e PostgreSQL, login com Google via OAuth 2.0, notificações por SMTP e a configuração de DNS, Nginx, Docker e firewall na OCI.',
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
          'Busco oportunidades em backend, IoT e sistemas embarcados. Para conversar sobre uma vaga ou um projeto, me encontre no LinkedIn ou no GitHub.',
        ],
        href: repositories.portfolio,
      },
    ],
  },
  en: {
    intro: {
      title: 'From a PC in pieces to connected systems',
      summary: 'I study Computer Engineering at IFCE Fortaleza. I build software and embedded systems, and I like tracing what happens from the moment a command is sent to the moment it changes something in the real world.',
    },
    chapters: [
      {
        id: 'origens',
        title: 'Before the first commit',
        kicker: 'Origins · IFCE Fortaleza',
        summary: 'The curiosity came first, somewhere between installing software, playing games and taking my PC apart.',
        paragraphs: [
          'In high school, I started coding through the Brazilian Robotics Olympiad and earned a bronze medal. I enjoyed the math problems in my ITA/IME prep class at C7S and liked taking my computer apart to see how it worked.',
          'In the first semester of 2023, I started studying Computer Engineering at IFCE in Fortaleza. I went from wanting to open up a machine to wanting to build systems that connect software and hardware.',
        ],
      },
      {
        id: 'jogo',
        title: 'The bullet that learned to follow',
        kicker: 'First team project · Java and libGDX',
        summary: 'An object-oriented programming assignment became my first game built with a team.',
        paragraphs: [
          'I wanted an enemy’s shot to follow the player’s ship. Thinking about the Pythagorean theorem helped me reason about the distance between them. In the game, I used the horizontal and vertical position differences on each update to adjust the shot’s path.',
          'A geometry problem changed how the game played. I built the project with Roberta Alanis and João Marcelo Pimenta. The homing projectile was one of my contributions.',
        ],
        href: repositories.jogo,
      },
      {
        id: 'chronoair',
        title: 'ChronoAir',
        kicker: 'Capstone project · Backend and IoT',
        summary: 'From the browser to infrared. A system for scheduling and controlling air conditioners in shared spaces.',
        paragraphs: [
          'I worked on the circuit, ESP32 firmware, Django application and integrations. The prototype captured infrared signals from a physical remote so the ESP32 could replay them later.',
          'When several commands arrived together, I needed to separate intake from processing. I used RabbitMQ to queue tasks, Celery to process them and MQTT through HiveMQ to send commands to the ESP32.',
          'At the bench, the receiver sometimes picked up interference along with the signal we wanted to record. We added a capacitor as part of the filter and tested capture again. Seeing the circuit in action was what made the problem clear.',
        ],
        href: repositories.chronoair,
      },
      {
        id: 'resource',
        title: 'ReSource',
        kicker: 'Backend · Application and operations',
        summary: 'A platform that connects donors to the needs of social organizations and tracks each offer through delivery.',
        paragraphs: [
          'An offer moves through review, delivery and confirmation. I built a transactional flow that reserves quantities as the donation moves forward and releases them when the offer expires.',
          'I took the application from implementation to operations. I worked with Java, Spring Boot and PostgreSQL, Google sign-in via OAuth 2.0, SMTP notifications and the setup of DNS, Nginx, Docker and firewalls on OCI.',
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
          'I’m looking for roles in backend, IoT and embedded systems. If you’d like to talk about a role or a project, you can find me on LinkedIn or GitHub.',
        ],
        href: repositories.portfolio,
      },
    ],
  },
};
