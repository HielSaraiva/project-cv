import { profiles, identity, type Locale } from './career.ts';
export type {Locale};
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
  intro: { title: string; position: string; summary: string };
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
    intro: profiles.pt.intro,
    chapters: [
      {
        id: 'origens',
        title: 'Antes do primeiro commit',
        kicker: 'Do Ensino Médio ao IFCE Fortaleza',
        summary: 'A curiosidade veio antes do curso, entre programas, jogos e as peças do meu PC.',
        paragraphs: [
          'Fiz o ensino médio no Colégio 7 de Setembro, em Fortaleza. Gostava de instalar programas, jogar e desmontar meu PC para descobrir como ele funcionava. Também hospedava servidores locais de jogos para jogar com meus amigos. A Olimpíada Brasileira de Robótica me aproximou da programação.',
          'Essa curiosidade também me levou às olimpíadas. Em 2018, conquistei bronze nacional na modalidade teórica da OBR, prata no Canguru, bronze na OBA e menção honrosa na OBMEP. Depois do ensino médio, fiz três anos de cursinho ITA/IME no C7S e mais um no Farias Brito, resolvendo problemas que exigiam insistência e raciocínio.',
          'Durante a preparação, fui aprovado duas vezes na AFA, duas na EFOMM e duas em Engenharia Elétrica na Unicamp pelas vagas olímpicas. Também fui aprovado em Engenharia Civil, Mecânica e de Computação no IFCE e avancei pelas etapas iniciais do ITA e do IME em várias ocasiões.',
          'Foi em 2023.1 que entrei em Engenharia de Computação no IFCE, campus Fortaleza. Ali passei da curiosidade de abrir uma máquina para a vontade de construir sistemas que ligassem software e hardware.',
        ],
      },
      {
        id: 'jogo',
        title: 'A bala que aprendeu a perseguir',
        kicker: 'Primeiro projeto em equipe · Java e libGDX',
        summary: 'O projeto final de Programação Orientada a Objetos (POO) virou meu primeiro jogo em equipe.',
        paragraphs: [
          'Eu queria que o disparo de um inimigo acompanhasse a nave. Foi quando lembrei de Pitágoras. Uma ideia que eu conhecia do papel começou a mudar o jeito de jogar.',
          'Desenvolvi o jogo com Roberta Alanis e João Marcelo Pimenta. Além do tiro perseguidor, trabalhei na animação da nave, no segundo jogador, nas colisões e na geração de inimigos.',
        ],
        href: repositories.jogo,
      },
      {
        id: 'chronoair',
        title: 'ChronoAir',
        kicker: 'Trabalho de conclusão de curso · Backend e IoT',
        summary: 'Com o ChronoAir, dá para controlar o ar-condicionado pelo navegador e programar o horário de cada sala.',
        paragraphs: [
          'Desenvolvemos o ChronoAir em equipe: Ryan Leite, Roberta Alanis e eu, com orientação do professor Anaxágoras Maia Girão. Cuidei do hardware, do firmware ESP32, da aplicação Django e das integrações. No protótipo, o ESP32 capturava os sinais do controle remoto para poder reproduzi-los mais tarde.',
          'Na bancada, o receptor às vezes gravava ruído junto com o sinal do controle. Foi ali que entendi por que o protótipo falhava e adicionei o capacitor azul que aparece na foto.',
          'O TCC recebeu nota 10/10. O trabalho no ChronoAir também abriu caminho para minha primeira experiência profissional, no laboratório do meu orientador.',
        ],
        href: repositories.chronoair,
      },
      {
        id: 'resource',
        title: 'ReSource',
        kicker: 'Backend e infraestrutura · ReSource',
        summary: 'Uma plataforma que conecta doadores às necessidades de instituições sociais e acompanha cada oferta até o recebimento.',
        paragraphs: [
          'Desenvolvemos o ReSource na disciplina de Projeto de Sistemas de Informação do IFCE: João Marcelo Cavalcante Pimenta, Caylane Paiva e eu. A plataforma faz o matching entre ofertas de doação e necessidades de instituições.',
          'Uma pergunta guiou meu trabalho no backend. Como garantir que duas instituições não contem com a mesma doação? Também desenhei telas no Figma e acompanhei o projeto até a publicação.',
        ],
        href: repositories.resource,
      },
      {
        id: 'experiencia',
        ...profiles.pt.chapter,
      },
      {
        id: 'portfolio',
        title: 'Um lugar para percorrer a história',
        kicker: 'Capítulo atual · Portfólio',
        summary: 'Este site reúne as decisões, os experimentos e os projetos que me trouxeram até aqui.',
        paragraphs: [
          'Quis que o próprio portfólio ajudasse a explicar como penso. Cada demonstração dá ao visitante uma forma de experimentar uma decisão técnica antes de olhar o código.',
          identity.closing.pt,
        ],
        href: repositories.portfolio,
      },
    ],
  },
  en: {
    intro: profiles.en.intro,
    chapters: [
      {
        id: 'origens',
        title: 'Before the first commit',
        kicker: 'From High School to IFCE Fortaleza',
        summary: 'Long before college, I was already curious about how things worked. I installed software, played games and took my PC apart.',
        paragraphs: [
          'I attended high school at Colégio 7 de Setembro in Fortaleza. I liked installing software, playing games and taking my PC apart to understand how it worked. I also hosted local game servers to play with friends. The Brazilian Robotics Olympiad introduced me to programming.',
          'That curiosity also drew me to academic competitions. In 2018, I earned a national bronze medal in the theoretical category of OBR, silver in Canguru, bronze in OBA and an honorable mention in OBMEP. After high school, I spent three years in ITA/IME preparatory classes at C7S and another year at Farias Brito, working through problems that required persistence and reasoning.',
          'During those years, I passed the entrance exams for AFA and EFOMM twice each, and was admitted twice to Electrical Engineering at Unicamp through its Olympiad admission route. I also gained admission to Civil, Mechanical and Computer Engineering at IFCE and progressed through the initial stages of ITA and IME entrance exams on several occasions.',
          'I eventually started studying Computer Engineering at IFCE in Fortaleza in the first semester of 2023. I went from wanting to open up a machine to wanting to build systems that connect software and hardware.',
        ],
      },
      {
        id: 'jogo',
        title: 'The bullet that learned to follow',
        kicker: 'First team project · Java and libGDX',
        summary: 'I built my first game with a team for our final project in Object-Oriented Programming.',
        paragraphs: [
          'I wanted an enemy’s shot to follow the ship. That’s when I remembered Pythagoras. An idea I knew from the classroom began to change how the game played.',
          'I built the game with Roberta Alanis and João Marcelo Pimenta. Alongside the tracking shot, I worked on ship animation, a second player, collisions and enemy spawning.',
        ],
        href: repositories.jogo,
      },
      {
        id: 'chronoair',
        title: 'ChronoAir',
        kicker: 'Capstone project · Backend and IoT',
        summary: 'ChronoAir lets you control air conditioners from a browser and set a schedule for each room.',
        paragraphs: [
          'Ryan Leite, Roberta Alanis and I developed ChronoAir as a team, supervised by Professor Anaxágoras Maia Girão. I handled the hardware, ESP32 firmware, Django application and integrations. The prototype captured infrared signals from a physical remote so the ESP32 could replay them later.',
          'At the bench, the receiver sometimes recorded noise along with the remote signal. That was where I worked out why the prototype failed and added the blue capacitor in the photo.',
          'The capstone received a grade of 10/10. Working on ChronoAir also led to my first professional experience in my supervisor’s lab.',
        ],
        href: repositories.chronoair,
      },
      {
        id: 'resource',
        title: 'ReSource',
        kicker: 'Backend and infrastructure · ReSource',
        summary: 'A platform that connects donors to the needs of social organizations and tracks each offer through delivery.',
        paragraphs: [
          'João Marcelo Cavalcante Pimenta, Caylane Paiva and I developed ReSource for the Information Systems Project course at IFCE. The platform matches donation offers with the needs of social organizations.',
          'One question guided my backend work. How could we keep two organizations from relying on the same donation? I also designed screens in Figma and took the project through deployment.',
        ],
        href: repositories.resource,
      },
      {
        id: 'experiencia',
        ...profiles.en.chapter,
      },
      {
        id: 'portfolio',
        title: 'A place to walk through the story',
        kicker: 'Current chapter · Portfolio',
        summary: 'This site brings together the decisions, experiments and projects that got me here.',
        paragraphs: [
          'I wanted the portfolio itself to show how I think. Each demo gives visitors a way to try a technical decision before opening the code.',
          identity.closing.en,
        ],
        href: repositories.portfolio,
      },
    ],
  },
};
