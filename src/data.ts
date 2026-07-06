import { MatchScenario, Operator } from './types';

export const OPERATORS: Record<string, Operator> = {
  Ash: {
    name: 'Ash',
    role: 'Attacker',
    kd: 1.45,
    pickRate: 68,
    totalKills: 1240,
    headshotsCount: 780,
    clutchesCount: 45,
    mostUsedGun: 'R4-C',
    description: 'Atacante veloz de Rush com o Lançador de Carga de Arrombamento M120.'
  },
  Jäger: {
    name: 'Jäger',
    role: 'Defender',
    kd: 1.25,
    pickRate: 58,
    totalKills: 980,
    headshotsCount: 512,
    clutchesCount: 30,
    mostUsedGun: '416-C Carbine',
    description: 'Defensor âncora/roamer com o Sistema de Defesa Ativa (ADS) contra projéteis.'
  },
  Doc: {
    name: 'Doc',
    role: 'Defender',
    kd: 1.18,
    pickRate: 48,
    totalKills: 850,
    headshotsCount: 410,
    clutchesCount: 25,
    mostUsedGun: 'MP5',
    description: 'Médico de combate capaz de curar e reanimar aliados de longe com a Pistola Stim.'
  },
  Bandit: {
    name: 'Bandit',
    role: 'Defender',
    kd: 1.22,
    pickRate: 52,
    totalKills: 910,
    headshotsCount: 490,
    clutchesCount: 38,
    mostUsedGun: 'MP7',
    description: 'Especialista em negar arrombamento eletrificando paredes reforçadas com o Fio de Chope.'
  },
  Thermite: {
    name: 'Thermite',
    role: 'Attacker',
    kd: 1.08,
    pickRate: 42,
    totalKills: 620,
    headshotsCount: 310,
    clutchesCount: 15,
    mostUsedGun: '556XI',
    description: 'Hard breacher essencial capaz de quebrar paredes reforçadas com a Carga Exotérmica.'
  },
  Ace: {
    name: 'Ace',
    role: 'Attacker',
    kd: 1.31,
    pickRate: 64,
    totalKills: 1140,
    headshotsCount: 610,
    clutchesCount: 29,
    mostUsedGun: 'AK-12',
    description: 'Atacante versátil com o Dispositivo de Arrombamento S.E.L.M.A. ativado por gravidade.'
  },
  Iana: {
    name: 'Iana',
    role: 'Attacker',
    kd: 1.28,
    pickRate: 50,
    totalKills: 890,
    headshotsCount: 520,
    clutchesCount: 22,
    mostUsedGun: 'ARX200',
    description: 'Intel de ataque avançado com o Replicador de Holograma Gemini.'
  },
  Valkyrie: {
    name: 'Valkyrie',
    role: 'Defender',
    kd: 1.15,
    pickRate: 46,
    totalKills: 740,
    headshotsCount: 380,
    clutchesCount: 21,
    mostUsedGun: 'MPX',
    description: 'Fornecedora de inteligência tática defensiva com as câmeras adesivas Olho Negro.'
  },
  Mute: {
    name: 'Mute',
    role: 'Defender',
    kd: 1.12,
    pickRate: 44,
    totalKills: 690,
    headshotsCount: 320,
    clutchesCount: 18,
    mostUsedGun: 'M590A1',
    description: 'Inibidor de sinal eletrônico que silencia drones, gadgets e cargas de demolição.'
  },
  Smoke: {
    name: 'Smoke',
    role: 'Defender',
    kd: 1.10,
    pickRate: 40,
    totalKills: 670,
    headshotsCount: 280,
    clutchesCount: 35,
    mostUsedGun: 'M590A1',
    description: 'Negador de área tático equipado com Granadas de Gás Tóxico por controle remoto.'
  },
  Mira: {
    name: 'Mira',
    role: 'Defender',
    kd: 1.09,
    pickRate: 35,
    totalKills: 510,
    headshotsCount: 240,
    clutchesCount: 19,
    mostUsedGun: 'Vector .45 ACP',
    description: 'Espelho Negro unidirecional para obter visão crucial através de paredes reforçadas.'
  },
  Kaid: {
    name: 'Kaid',
    role: 'Defender',
    kd: 1.14,
    pickRate: 41,
    totalKills: 580,
    headshotsCount: 270,
    clutchesCount: 16,
    mostUsedGun: 'AUG A3',
    description: 'Eletrifica superfícies reforçadas, incluindo alçapões, usando a Garra Eletrificadora Rtila.'
  },
  Azami: {
    name: 'Azami',
    role: 'Defender',
    kd: 1.20,
    pickRate: 55,
    totalKills: 820,
    headshotsCount: 460,
    clutchesCount: 28,
    mostUsedGun: '9x19VSN',
    description: 'Cria coberturas táticas de concreto sólido com as Kunais de Barreira Kiba.'
  },
  Fenrir: {
    name: 'Fenrir',
    role: 'Defender',
    kd: 1.26,
    pickRate: 60,
    totalKills: 905,
    headshotsCount: 505,
    clutchesCount: 32,
    mostUsedGun: 'MP7',
    description: 'Desorienta oponentes liberando gás de medo com as Minas de Terror F-NATT.'
  }
};

export const MATCH_SCENARIOS: MatchScenario[] = [
  {
    id: 'oregon-ace',
    title: 'Ash Ace Absurdo - Oregon Ranked',
    map: 'Oregon',
    date: '2026-06-30',
    duration: '03:15',
    size: '184 MB',
    operatorUsed: 'Ash',
    roundsPlayed: 5,
    totalKills: 8,
    headshotRate: 75,
    avgReactionTimeMs: 165,
    aggressivenessIndex: 92,
    audioWaveData: [5, 8, 12, 10, 5, 2, 4, 30, 85, 95, 60, 15, 8, 4, 2, 35, 75, 99, 88, 40, 10, 3, 5, 12, 8, 5, 10, 45, 95, 90, 80, 45, 15, 5, 8, 3, 2, 5, 20, 60, 99, 90, 95, 85, 40, 10, 5, 8, 4, 3, 25, 95, 99, 85, 45, 15, 12, 8, 5],
    events: [
      {
        id: 'ev-1',
        timestamp: 12.5,
        type: 'Spawn Peek',
        importance: 'medium',
        probability: 94,
        operator: 'Ash',
        description: 'Ash elimina o Jäger que tentou fazer spawn peek da janela dos dormitórios.',
        duration: 8
      },
      {
        id: 'ev-2',
        timestamp: 45.2,
        type: 'Wallbang',
        importance: 'high',
        probability: 88,
        operator: 'Ash',
        description: 'Eliminação através do soft wall no corredor da lavanderia ouvindo passos.',
        duration: 6
      },
      {
        id: 'ev-3',
        timestamp: 110.0,
        type: 'Double Kill',
        importance: 'high',
        probability: 96,
        operator: 'Ash',
        description: 'Entrada explosiva pela escada principal eliminando o Bandit e o Doc de uma vez.',
        duration: 10
      },
      {
        id: 'ev-4',
        timestamp: 125.8,
        type: 'Ace',
        importance: 'legendary',
        probability: 99,
        operator: 'Ash',
        description: 'Último abate contra a Mira dentro do bomb site com flick shot rápido de 180° graus.',
        duration: 12
      }
    ]
  },
  {
    id: 'clubhouse-clutch',
    title: 'Clutch 1v3 Impossível no Porão - Clubhouse',
    map: 'Clubhouse',
    date: '2026-07-02',
    duration: '04:02',
    size: '228 MB',
    operatorUsed: 'Azami',
    roundsPlayed: 7,
    totalKills: 5,
    headshotRate: 60,
    avgReactionTimeMs: 182,
    aggressivenessIndex: 68,
    audioWaveData: [3, 4, 6, 8, 5, 3, 4, 15, 35, 50, 40, 20, 10, 5, 3, 8, 12, 10, 6, 4, 2, 1, 10, 45, 80, 90, 75, 45, 15, 5, 3, 2, 4, 8, 6, 12, 35, 75, 95, 99, 90, 85, 40, 15, 8, 4, 12, 55, 98, 92, 99, 95, 70, 30, 10, 5, 4, 2, 3],
    events: [
      {
        id: 'ev-5',
        timestamp: 72.0,
        type: 'Nitro Kill',
        importance: 'high',
        probability: 91,
        operator: 'Azami',
        description: 'Arremesso de C4 perfeito por cima do alçapão aberto da cozinha eliminando o Thermite.',
        duration: 7
      },
      {
        id: 'ev-6',
        timestamp: 165.4,
        type: 'Clutch',
        importance: 'legendary',
        probability: 98,
        operator: 'Azami',
        description: 'Ficou sozinho 1v3 contra Ace, Iana e Gridlock. Utilizou barreiras Kiba para se isolar e vencer os x1.',
        duration: 15
      },
      {
        id: 'ev-7',
        timestamp: 178.2,
        type: 'Defuse',
        importance: 'medium',
        probability: 95,
        operator: 'Azami',
        description: 'Desativou o desativador nos últimos 2 segundos de rodada após limpar o site.',
        duration: 9
      }
    ]
  },
  {
    id: 'consulate-spawn',
    title: 'Doc Spawn Peek Nervoso de MP5 - Consulate',
    map: 'Consulate',
    date: '2026-07-03',
    duration: '02:45',
    size: '156 MB',
    operatorUsed: 'Doc',
    roundsPlayed: 4,
    totalKills: 6,
    headshotRate: 83,
    avgReactionTimeMs: 158,
    aggressivenessIndex: 85,
    audioWaveData: [12, 45, 85, 99, 95, 70, 30, 10, 5, 3, 4, 6, 8, 4, 2, 1, 3, 5, 8, 12, 10, 6, 4, 2, 8, 25, 40, 20, 10, 5, 3, 15, 55, 85, 90, 60, 20, 10, 5, 3, 8, 25, 65, 85, 95, 99, 80, 40, 15, 8, 4, 2, 3, 5, 8, 4, 2, 1, 2],
    events: [
      {
        id: 'ev-8',
        timestamp: 4.8,
        type: 'Spawn Peek',
        importance: 'legendary',
        probability: 97,
        operator: 'Doc',
        description: 'Triplo headshot instantâneo nos atacantes correndo na entrada da garagem.',
        duration: 10
      },
      {
        id: 'ev-9',
        timestamp: 55.0,
        type: 'Grenade Kill',
        importance: 'medium',
        probability: 85,
        operator: 'Doc',
        description: 'Desvia de granada e elimina oponente que avançava desesperado no piano.',
        duration: 6
      },
      {
        id: 'ev-10',
        timestamp: 112.5,
        type: 'Runout',
        importance: 'high',
        probability: 92,
        operator: 'Doc',
        description: 'Doc pula a janela dos arquivos e surpreende inimigo pendurado no rapel.',
        duration: 8
      }
    ]
  },
  {
    id: 'border-nitro',
    title: 'C4 do Teto & Kaid 1v2 - Border Ranked Match',
    map: 'Border',
    date: '2026-07-04',
    duration: '03:50',
    size: '210 MB',
    operatorUsed: 'Kaid',
    roundsPlayed: 6,
    totalKills: 7,
    headshotRate: 57,
    avgReactionTimeMs: 190,
    aggressivenessIndex: 50,
    audioWaveData: [2, 3, 4, 3, 2, 5, 8, 12, 10, 6, 4, 2, 15, 45, 75, 60, 30, 10, 5, 3, 1, 2, 5, 8, 30, 85, 98, 92, 60, 25, 12, 8, 4, 15, 45, 70, 95, 90, 80, 40, 15, 8, 4, 2, 5, 12, 35, 75, 99, 90, 85, 60, 30, 10, 5, 4, 3, 2, 1],
    events: [
      {
        id: 'ev-11',
        timestamp: 88.0,
        type: 'Nitro Kill',
        importance: 'high',
        probability: 93,
        operator: 'Kaid',
        description: 'C4 jogado por baixo no chão macio da sala de segurança detonando dois inimigos plantando.',
        duration: 8
      },
      {
        id: 'ev-12',
        timestamp: 142.6,
        type: 'Clutch',
        importance: 'high',
        probability: 90,
        operator: 'Kaid',
        description: 'Venceu 1v2 na sala do armário utilizando a precisão de sua TCSG12 semi-automática.',
        duration: 10
      }
    ]
  }
];

export const MOCK_TITLES = {
  tiktok: [
    'THIS ACE SHOULD BE ILLEGAL 💀 #r6 #rainbowsixsiege #gaming',
    'THE CRAZIEST CLUTCH OF MY LIFE 🤯🔥 #r6siege #clutch #siegeclips',
    'POV: Jäger mains trying to anchor 😭 #r6memes #siege',
    'A C4 de teto mais perfeita que você vai ver hoje! R6 Siege #rainbow6',
    'O spawn peek que deixou o time inimigo irritado! Doc MP5 #r6clips'
  ],
  youtube: [
    'Como JOGAR como os Prós no R6 Siege - Análise Tática Completa',
    'Fiz o ACE mais RÁPIDO da temporada usando a ASH R4-C!',
    'A Mente de um Campeão: Como Vencer Situações 1vX Facilmente',
    'Eles disseram que o Spawn Peek morreu... Então eu fiz ISSO!',
    'O Guia Supremo de Barreiras de Azami no mapa Clubhouse'
  ],
  shorts: [
    'R6 Ace in 18 seconds! ⚡ #shorts #r6 #siege',
    'Impossível desviar desse C4! 💣 #rainbowsix #siegeclips',
    'O maior rage da história do Siege 😡 #r6siege #funny',
    'Azami 1v3 Clutch No Porão #rainbow6 #shorts',
    'Ash Rush is still meta! 🤫 #r6clips #siege'
  ]
};

export const MOCK_MUSIC_TRACKS = [
  { id: 'synthwave-siege', name: 'Neon Breach (Synthwave)', bpm: 128, duration: '02:30', style: 'High Energy' },
  { id: 'metal-combat', name: 'Tactical Destruction (Heavy Metal)', bpm: 145, duration: '03:15', style: 'Aggressive' },
  { id: 'cinematic-hype', name: 'Pro League Finals (Orchestral Hype)', bpm: 110, duration: '02:45', style: 'Epic' },
  { id: 'lofi-chill', name: 'Drone Phase Recess (Lofi Beats)', bpm: 85, duration: '03:00', style: 'Chill' }
];
