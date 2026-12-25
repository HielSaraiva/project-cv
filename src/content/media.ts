const localized = (pt: string, en: string) => ({ pt, en });

function photo(name: string, width: number, height: number, caption: ReturnType<typeof localized>, alt: ReturnType<typeof localized>) {
  return { src: `/media/${name}.webp`, width, height, caption, alt };
}

function video(name: string, width: number, height: number, caption: ReturnType<typeof localized>, hasAudio = true) {
  return { src: `/media/${name}-integral.mp4`, poster: `/media/${name}-poster.webp`, width, height, caption, hasAudio };
}

export const media = {
  origens: {
    photos: [
      photo('obr-2018', 1600, 1129, localized('OBR, bronze nacional na modalidade teórica', 'OBR, national bronze in the theory category'), localized('Certificado da Olimpíada Brasileira de Robótica de 2018', '2018 Brazilian Robotics Olympiad certificate')),
      photo('canguru-2018', 1504, 1063, localized('Canguru de Matemática, medalha de prata', 'Mathematical Kangaroo, silver medal'), localized('Certificado Canguru Sem Fronteiras de 2018', '2018 Mathematical Kangaroo certificate')),
      photo('oba-2018', 1500, 1069, localized('OBA, medalha de bronze', 'OBA, bronze medal'), localized('Certificado da Olimpíada Brasileira de Astronomia e Astronáutica de 2018', '2018 Brazilian Astronomy and Astronautics Olympiad certificate')),
      photo('obmep-2018', 1504, 1076, localized('OBMEP, menção honrosa', 'OBMEP, honorable mention'), localized('Certificado da 14ª OBMEP, de 2018', '2018 certificate from the 14th OBMEP')),
    ],
    videos: [
      video('ifce-bancada', 712, 1280, localized('Primeiros contatos com hardware no IFCE, na bancada do laboratório', 'Early hands-on work with hardware at an IFCE lab bench'), false),
    ],
  },
  jogo: {
    videos: [
      video('jogo-gameplay', 1280, 726, localized('Gravação da versão original do jogo, com a nave em ação', 'Gameplay footage from the original version, with the ship in action')),
    ],
  },
  chronoair: {
    videos: [
      video('chronoair-demonstracao', 1280, 720, localized('Do controle remoto ao painel web: captura do sinal e acionamento do ar-condicionado', 'From the remote to the web dashboard: capturing the signal and switching on the air conditioner')),
      video('chronoair-teste-led', 1280, 722, localized('Teste do LED na bancada', 'LED test on the workbench'), false),
      video('chronoair-prototipo', 1280, 720, localized('Celery e HiveMQ em ação: acompanhe os comandos agendados chegando aos tópicos MQTT', 'Celery and HiveMQ in action: watch scheduled commands arrive on MQTT topics'), false),
    ],
    photos: [
      photo('chronoair-protoboard', 1080, 608, localized('Primeiro circuito na protoboard', 'First breadboard circuit'), localized('ESP32 ligado a um LED vermelho e a um receptor infravermelho em uma protoboard', 'ESP32 wired to a red LED and an infrared receiver on a breadboard')),
      photo('chronoair-solda', 1080, 1440, localized('Ligações soldadas na placa perfurada', 'Wiring soldered onto perfboard'), localized('Verso da placa com ligações em fios amarelos', 'Underside of the board with yellow jumper wires')),
      photo('chronoair-carcaca', 1080, 762, localized('Modelo 3D da carcaça', '3D enclosure model'), localized('Render da carcaça escura com quatro botões coloridos', 'Rendering of the dark enclosure with four colored buttons')),
      photo('chronoair-montagem', 1080, 752, localized('Protótipo montado com ESP32 e emissores infravermelhos', 'Assembled prototype with ESP32 and infrared emitters'), localized('Placa do ChronoAir dentro da carcaça verde, com a tampa ao lado', 'ChronoAir board inside its green enclosure, with the lid beside it')),
      photo('chronoair-defesa', 1080, 810, localized('Equipe e banca no dia da defesa do TCC no IFCE', 'Team and committee on the day of the capstone defense at IFCE'), localized('Seis pessoas posam juntas na sala da defesa', 'Six people posing together in the defense room')),
    ],
  },
  resource: {
    videos: [
      video('resource-doacao', 1280, 720, localized('Uma doação no ReSource: publicação, aceite, entrega e confirmação de recebimento', 'A donation in ReSource: listing, acceptance, delivery and receipt confirmation')),
    ],
  },
} as const;
