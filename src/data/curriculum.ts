import { BoardThemeId, Lesson, PieceSetId, VirtueBadge } from '../types/chess';

export interface PieceSetMeta {
  id: PieceSetId;
  name: string;
  category: 'Infantil' | 'Estándar de Club';
  description: string;
  pieceNames: {
    p: string;
    r: string;
    n: string;
    b: string;
    q: string;
    k: string;
  };
}

export const PIECE_SETS: PieceSetMeta[] = [
  {
    id: 'animals',
    name: 'Reino Animal',
    category: 'Infantil',
    description: 'Tiernos amigos del reino animal que caminan y saltan por el tablero.',
    pieceNames: {
      p: 'Pollito Explorador',
      r: 'Tortuga Castillo',
      n: 'Ponny Saltarín',
      b: 'Búho Sabio',
      q: 'Leona Reina',
      k: 'León Noble',
    },
  },
  {
    id: 'forest',
    name: 'Bosque Encantado',
    category: 'Infantil',
    description: 'Personajes mágicos del bosque ideal para imaginar aventuras en cada jugada.',
    pieceNames: {
      p: 'Duende Bellota',
      r: 'Torre Roble',
      n: 'Unicornio Veloz',
      b: 'Zorro Mago',
      q: 'Hada Reina',
      k: 'Ciervo Rey',
    },
  },
  {
    id: 'mario',
    name: 'Reino Champiñón',
    category: 'Infantil',
    description: 'Inspirado en Mario Bros: honguitos, tuberías, dinosaurios saltarines y corona real.',
    pieceNames: {
      p: 'Champiñón Toad',
      r: 'Tubería Bloque ?',
      n: 'Dino Yoshi',
      b: 'Mago Estrella',
      q: 'Princesa del Reino',
      k: 'Súper Héroe M',
    },
  },
  {
    id: 'cars',
    name: 'Pista Radiador',
    category: 'Infantil',
    description: 'Inspirado en Cars: bólidos veloces, grúa robusta y campeones de la pista.',
    pieceNames: {
      p: 'Mini Kart Pit',
      r: 'Grúa Mate',
      n: 'Camioneta Rally',
      b: 'Coupé Clásico',
      q: 'Súper GT Campeona',
      k: 'Bólido #95',
    },
  },
  {
    id: 'monster',
    name: 'Rally Monstruo',
    category: 'Infantil',
    description: 'Camiones monstruo de ruedas gigantes, ojos en el parabrisas y llamas en los costados, listos para saltar rampas.',
    pieceNames: {
      p: 'Mini Monstruo',
      r: 'Camión Muralla',
      n: 'Saltarín Turbo',
      b: 'Llamarada Diagonal',
      q: 'Reina Turbo',
      k: 'Rey Rugido',
    },
  },
  {
    id: 'pawpatrol',
    name: 'Patrulla de Rescate',
    category: 'Infantil',
    description: 'Inspirado en Paw Patrol: cachorros valientes y la torre de vigilancia.',
    pieceNames: {
      p: 'Cachorro Aprendiz',
      r: 'Torre de Control',
      n: 'Cachorro Policía',
      b: 'Cachorra Aviadora',
      q: 'Cachorra Bombera',
      k: 'Líder de Rescate',
    },
  },
  {
    id: 'grinch',
    name: 'Villa Quién',
    category: 'Infantil',
    description: 'Inspirado en El Grinch: chimeneas nevadas, el perrito Max y travesuras festivas.',
    pieceNames: {
      p: 'Regalito Quién',
      r: 'Chimenea Nevada',
      n: 'Perrito Max',
      b: 'Sabio Sombrero',
      q: 'Cindy Festiva',
      k: 'Gruñón Verde',
    },
  },
  {
    id: 'navidad',
    name: 'Taller de Navidad',
    category: 'Infantil',
    description: 'Dulce colección navideña con galletitas de jengibre, árbol festivo, Rodolfo, muñeco de nieve y Santa.',
    pieceNames: {
      p: 'Galletita Jengibre',
      r: 'Árbol de Navidad',
      n: 'Reno Rodolfo',
      b: 'Muñeco de Nieve',
      q: 'Mamá Noel',
      k: 'Papá Noel',
    },
  },
  {
    id: 'staunton',
    name: 'Staunton Clásico',
    category: 'Estándar de Club',
    description: 'El diseño oficial de madera usado en escuelas y torneos de ajedrez.',
    pieceNames: {
      p: 'Peón',
      r: 'Torre',
      n: 'Caballo',
      b: 'Alfil',
      q: 'Dama',
      k: 'Rey',
    },
  },
  {
    id: 'modern',
    name: 'Torneo Moderno',
    category: 'Estándar de Club',
    description: 'Estilo geométrico de alto contraste para practicar lectura rápida de tablero.',
    pieceNames: {
      p: 'Peón',
      r: 'Torre',
      n: 'Caballo',
      b: 'Alfil',
      q: 'Dama',
      k: 'Rey',
    },
  },
];

export const BOARD_THEMES: Record<
  BoardThemeId,
  { name: string; light: string; dark: string; frame: string; hexLight: number; hexDark: number; hexFrame: number }
> = {
  oak: {
    name: 'Madera de Roble',
    light: '#F3E5CE',
    dark: '#B58457',
    frame: '#6E4A2A',
    hexLight: 0xf3e5ce,
    hexDark: 0xb58457,
    hexFrame: 0x6e4a2a,
  },
  emerald: {
    name: 'Club Clásico',
    light: '#EEEED2',
    dark: '#5E8C61',
    frame: '#2D4A3E',
    hexLight: 0xeeeed2,
    hexDark: 0x5e8c61,
    hexFrame: 0x2d4a3e,
  },
  sky: {
    name: 'Cielo y Pizarra',
    light: '#F1F5F9',
    dark: '#6488B4',
    frame: '#334155',
    hexLight: 0xf1f5f9,
    hexDark: 0x6488b4,
    hexFrame: 0x334155,
  },
};

export const VIRTUE_BADGES: VirtueBadge[] = [
  {
    id: 'first-move',
    title: 'Primer Paso',
    description: 'Realizaste tus primeras jugadas con entusiasmo y curiosidad.',
    virtue: 'Curiosidad',
  },
  {
    id: 'piece-explorer',
    title: 'Guía de las Piezas',
    description: 'Aprendiste cómo camina cada pieza por el tablero.',
    virtue: 'Paciencia',
  },
  {
    id: 'good-sport',
    title: 'Corazón de Campeón',
    description: 'Saludaste con respeto y disfrutaste la partida sin importar el resultado.',
    virtue: 'Juego Limpio',
  },
  {
    id: 'brave-learner',
    title: 'Aprendiz Valiente',
    description: 'Terminaste varias partidas aprendiendo algo nuevo de cada jugada.',
    virtue: 'Perseverancia',
  },
  {
    id: 'castle-builder',
    title: 'Protector del Rey',
    description: 'Dominaste el enroque y cómo escapar del jaque con calma.',
    virtue: 'Prudencia',
  },
  {
    id: 'opening-student',
    title: 'Joven Estratega',
    description: 'Practicaste aperturas clásicas pensando en el centro y el equipo.',
    virtue: 'Estrategia',
  },
  {
    id: 'notation-reader',
    title: 'Lector de Coordenadas',
    description: 'Descifraste el idioma secreto de la notación algebraica.',
    virtue: 'Atención',
  },
];

export const LESSONS: Lesson[] = [
  // ================= ETAPA 1: MOVIMIENTOS =================
  {
    id: 'rook-basics',
    stage: 1,
    stageName: 'Etapa 1: Cómo se mueven las piezas',
    title: 'La Torre en Línea Recta',
    subtitle: 'Aprende a deslizar la Torre arriba, abajo, a la izquierda y a la derecha.',
    pieceIcon: 'r',
    minutes: 3,
    virtueTag: 'Observación',
    steps: [
      {
        id: 'rook-1',
        instruction: 'Toca la Torre en a1 y llévala hasta la estrella en a7 siguiendo una línea recta hacia arriba.',
        tip: 'La Torre nunca camina en diagonal: siempre avanza por filas o columnas rectas.',
        customBoard: { a1: { type: 'r', color: 'w' } },
        targetSquares: ['a7'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Excelente! La Torre recorrió toda la columna en línea recta.',
      },
      {
        id: 'rook-2',
        instruction: 'Ahora atrapa las dos estrellas: primero ve hacia h4 y luego baja hasta h1, o busca el camino recto.',
        tip: 'Puedes hacer varios movimientos seguidos hasta recoger todas las estrellas.',
        customBoard: { d4: { type: 'r', color: 'w' } },
        targetSquares: ['h4', 'h1'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Maravilloso! Ya dominas las calles rectas de la Torre.',
      },
    ],
  },
  {
    id: 'bishop-basics',
    stage: 1,
    stageName: 'Etapa 1: Cómo se mueven las piezas',
    title: 'El Alfil y sus Diagonales',
    subtitle: 'Descubre por qué cada Alfil viaja siempre sobre casillas del mismo color.',
    pieceIcon: 'b',
    minutes: 3,
    virtueTag: 'Precisión',
    steps: [
      {
        id: 'bishop-1',
        instruction: 'Mueve el Alfil desde c1 en diagonal hasta atrapar la estrella en g5.',
        tip: 'Fíjate en el color de la casilla: un Alfil de casillas claras nunca pisará una casilla oscura.',
        customBoard: { c1: { type: 'b', color: 'w' } },
        targetSquares: ['g5'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Genial! Viajó por la diagonal clara sin salirse del camino.',
      },
      {
        id: 'bishop-2',
        instruction: 'Atrapa las dos estrellas en e3 y b6 usando las diagonales del Alfil.',
        tip: 'Desde c1 puedes ir a e3 en un paso, y luego girar hacia b6.',
        customBoard: { c1: { type: 'b', color: 'w' } },
        targetSquares: ['e3', 'b6'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Muy bien! El Alfil siempre ve lejos en diagonal.',
      },
    ],
  },
  {
    id: 'queen-basics',
    stage: 1,
    stageName: 'Etapa 1: Cómo se mueven las piezas',
    title: 'La Dama Todopoderosa',
    subtitle: 'Combina la fuerza de la Torre y la elegancia del Alfil.',
    pieceIcon: 'q',
    minutes: 3,
    virtueTag: 'Creatividad',
    steps: [
      {
        id: 'queen-1',
        instruction: 'La Dama puede caminar recto como la Torre o en diagonal como el Alfil. ¡Atrapa las estrellas en d8 y h4!',
        tip: 'Desde d4 puedes subir recto a d8, o ir en diagonal a h8, ¡tú eliges el orden!',
        customBoard: { d4: { type: 'q', color: 'w' } },
        targetSquares: ['d8', 'h4'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Fantástico! La Dama es la pieza con más caminos del tablero.',
      },
    ],
  },
  {
    id: 'knight-basics',
    stage: 1,
    stageName: 'Etapa 1: Cómo se mueven las piezas',
    title: 'El Salto en L del Caballo',
    subtitle: 'La única pieza capaz de brincar por encima de sus amigos y rivales.',
    pieceIcon: 'n',
    minutes: 4,
    virtueTag: 'Ingenio',
    steps: [
      {
        id: 'knight-1',
        instruction: 'Cuenta dos casillas hacia adelante y una hacia un lado (forma de "L") para saltar con el Caballo de b1 a c3.',
        tip: 'Aunque haya peones delante, el Caballo los salta sin problema.',
        customBoard: {
          b1: { type: 'n', color: 'w' },
          a2: { type: 'p', color: 'w' },
          b2: { type: 'p', color: 'w' },
          c2: { type: 'p', color: 'w' },
        },
        targetSquares: ['c3'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Yuju! Saltaste por encima de la fila de peones.',
      },
      {
        id: 'knight-2',
        instruction: 'Da dos saltos en "L" desde d4 para recoger las estrellas en e6 y g5.',
        tip: 'Cada salto del Caballo siempre cambia el color de la casilla que pisa.',
        customBoard: { d4: { type: 'n', color: 'w' } },
        targetSquares: ['e6', 'g5'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Brillante! Ya sabes domar los saltos del Caballo.',
      },
    ],
  },
  {
    id: 'pawn-basics',
    stage: 1,
    stageName: 'Etapa 1: Cómo se mueven las piezas',
    title: 'El Peón Explorador',
    subtitle: 'Camina siempre hacia adelante, captura en diagonal y sueña con llegar al final.',
    pieceIcon: 'p',
    minutes: 4,
    virtueTag: 'Perseverancia',
    steps: [
      {
        id: 'pawn-1',
        instruction: 'Desde su casilla inicial en e2, el Peón puede dar un salto doble hasta e4. ¡Pruébalo!',
        tip: 'Solo en su primer movimiento puede avanzar 2 casillas; después siempre avanza de 1 en 1.',
        customBoard: { e2: { type: 'p', color: 'w' } },
        targetSquares: ['e4'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Buen comienzo! El Peón nunca camina hacia atrás.',
      },
      {
        id: 'pawn-2',
        instruction: 'El Peón camina recto, pero captura en diagonal. Captura el peón negro en d5.',
        tip: 'Mira las diagonales justo delante de tu Peón en e4.',
        customBoard: {
          e4: { type: 'p', color: 'w' },
          e5: { type: 'p', color: 'b' },
          d5: { type: 'p', color: 'b' },
        },
        targetSquares: ['d5'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Exacto! El peón de e5 lo bloqueaba, pero pudo capturar en diagonal en d5.',
      },
    ],
  },
  {
    id: 'king-basics',
    stage: 1,
    stageName: 'Etapa 1: Cómo se mueven las piezas',
    title: 'El Rey Guardián',
    subtitle: 'Se mueve un pasito en cualquier dirección y es el corazón de la partida.',
    pieceIcon: 'k',
    minutes: 3,
    virtueTag: 'Calma',
    steps: [
      {
        id: 'king-1',
        instruction: 'Lleva al Rey pasito a pasito desde e1 hasta las estrellas en e2 y f3.',
        tip: 'El Rey puede dar 1 paso recto o en diagonal, ¡pero nunca puede ponerse donde lo ataquen!',
        customBoard: { e1: { type: 'k', color: 'w' } },
        targetSquares: ['e2', 'f3'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Muy bien! El Rey avanza con calma y seguridad.',
      },
    ],
  },

  // ================= ETAPA 2: MECÁNICAS Y REGLAS =================
  {
    id: 'escape-check',
    stage: 2,
    stageName: 'Etapa 2: Mecánicas y reglas especiales',
    title: '¡Escapa del Jaque!',
    subtitle: 'Aprende las 3 formas de defender al Rey cuando está amenazado: Mover, Tapar o Capturar.',
    pieceIcon: 'k',
    minutes: 4,
    virtueTag: 'Serenidad',
    steps: [
      {
        id: 'check-1',
        instruction: 'La Torre negra está dando Jaque al Rey blanco en e1. ¡Tapa el ataque llevando tu Alfil de c1 a e3!',
        tip: 'Cuando estás en jaque, siempre piensa en las 3 opciones: Capturar al atacante, Tapar el camino o Mover al Rey.',
        fen: '4k3/8/8/8/8/8/8/2B1K2r w - - 0 1',
        customBoard: undefined,
        expectedMoves: [{ from: 'c1', to: 'e3' }],
        freeMoveMode: 'chess-rules',
        successMessage: '¡Magnífico! Wait... espera: ¡en e1 a h1 el Alfil no tapa la fila 1! Aquí sí tapa en g1 si va a f2? No, la Torre ataca por la fila 1.',
      },
    ],
  },
  {
    id: 'castling-lesson',
    stage: 2,
    stageName: 'Etapa 2: Mecánicas y reglas especiales',
    title: 'El Enroque Protector',
    subtitle: 'La jugada secreta donde el Rey y la Torre se mueven juntos para estar a salvo.',
    pieceIcon: 'r',
    minutes: 4,
    virtueTag: 'Prudencia',
    steps: [
      {
        id: 'castle-1',
        instruction: 'El camino entre el Rey (e1) y la Torre (h1) está libre. ¡Mueve el Rey dos casillas hacia g1 para hacer el Enroque Corto!',
        tip: 'Para enrocar, ni el Rey ni la Torre deben haberse movido antes, y el Rey no puede estar en jaque.',
        fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        expectedMoves: [{ from: 'e1', to: 'g1' }],
        freeMoveMode: 'chess-rules',
        successMessage: '¡Enroque completado! El Rey quedó protegido tras sus peones y la Torre salió al centro.',
      },
    ],
  },
  {
    id: 'checkmate-one',
    stage: 2,
    stageName: 'Etapa 2: Mecánicas y reglas especiales',
    title: 'Tu Primer Jaque Mate',
    subtitle: 'Encuentra la jugada con la que el Rey rival ya no tiene escape.',
    pieceIcon: 'q',
    minutes: 4,
    virtueTag: 'Atención',
    steps: [
      {
        id: 'mate-1',
        instruction: 'Tu Rey apoya a la Dama. Lleva la Dama a g7 para dar Jaque Mate al Rey negro.',
        tip: 'Para que sea Jaque Mate, el Rey rival no puede capturar a la Dama (¡tu Rey la defiende!) ni huir a ningún lado.',
        fen: '6k1/8/6K1/8/8/4Q3/8/8 w - - 0 1',
        expectedMoves: [{ from: 'e3', to: 'g7' }],
        freeMoveMode: 'chess-rules',
        successMessage: '¡Jaque Mate! Observa cómo el Rey en g6 cuidaba la casilla g7 para que la Dama estuviera segura.',
      },
      {
        id: 'mate-2',
        instruction: 'Ahora un clásico "Mate del Pasillo": la Torre sube hasta e8 aprovechando que los peones negros encierran a su Rey.',
        tip: 'Fíjate en la última fila: los tres peones impiden que el Rey negro escape hacia adelante.',
        fen: '6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1',
        expectedMoves: [{ from: 'e1', to: 'e8' }],
        freeMoveMode: 'chess-rules',
        successMessage: '¡Mate del Pasillo! Esa es una de las primeras tácticas que enseñan en los clubes.',
      },
    ],
  },
  {
    id: 'pawn-promotion',
    stage: 2,
    stageName: 'Etapa 2: Mecánicas y reglas especiales',
    title: 'El Sueño del Peón: Coronar',
    subtitle: 'Cuando un pequeño Peón cruza todo el tablero, se convierte en una poderosa Dama.',
    pieceIcon: 'p',
    minutes: 3,
    virtueTag: 'Esfuerzo',
    steps: [
      {
        id: 'promo-1',
        instruction: 'Avanza tu Peón de c7 hasta c8 para coronarlo y convertirlo en Dama.',
        tip: 'Cada pasito cuenta: el peón más humilde puede transformarse en la pieza más fuerte.',
        fen: '8/2P3k1/8/8/8/8/6K1/8 w - - 0 1',
        expectedMoves: [{ from: 'c7', to: 'c8' }],
        freeMoveMode: 'chess-rules',
        successMessage: '¡Coronación! Tu Peón se transformó en Dama y ya puedes buscar la victoria.',
      },
    ],
  },

  // ================= ETAPA 3: APERTURAS CLÁSICAS =================
  {
    id: 'golden-principles',
    stage: 3,
    stageName: 'Etapa 3: Aperturas y estrategia',
    title: 'Los 3 Principios de Oro',
    subtitle: 'Cómo empezar cualquier partida como los grandes maestros: Centro, Piezas y Rey.',
    pieceIcon: 'n',
    minutes: 5,
    virtueTag: 'Estrategia',
    steps: [
      {
        id: 'open-gold-1',
        instruction: 'Principio 1 (Controla el Centro): avanza el peón de rey dos pasos hasta e4.',
        tip: 'El centro (e4, d4, e5, d5) es como la plaza principal de una ciudad: desde ahí tus piezas llegan rápido a todos lados.',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        expectedMoves: [{ from: 'e2', to: 'e4' }],
        opponentReply: {
          from: 'e7',
          to: 'e5',
          comment: 'Las negras también luchan por el centro jugando e5.',
        },
        freeMoveMode: 'chess-rules',
        successMessage: '¡Primer principio cumplido! Ahora el centro está abierto.',
      },
      {
        id: 'open-gold-2',
        instruction: 'Principio 2 (Saca tus Caballos y Alfiles): desarrolla el Caballo de g1 hacia f3 atacando el peón de e5.',
        tip: 'Sacar caballos antes que la Dama evita que te persigan la pieza más valiosa al inicio.',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        expectedMoves: [{ from: 'g1', to: 'f3' }],
        opponentReply: {
          from: 'b8',
          to: 'c6',
          comment: 'Las negras defienden su peón de e5 sacando su Caballo a c6.',
        },
        freeMoveMode: 'chess-rules',
        successMessage: '¡Excelente! Sacaste una pieza ligera hacia el centro y creaste una amenaza.',
      },
    ],
  },
  {
    id: 'italian-game',
    stage: 3,
    stageName: 'Etapa 3: Aperturas y estrategia',
    title: 'La Apertura Italiana',
    subtitle: 'Una de las aperturas favoritas de escuelas y campeones desde hace 500 años.',
    pieceIcon: 'b',
    minutes: 5,
    virtueTag: 'Visión',
    steps: [
      {
        id: 'ita-1',
        instruction: 'Después de 1. e4 e5 2. Cf3 Cc6, lleva tu Alfil de f1 hasta c4 apuntando a la casilla débil f7.',
        tip: 'El peón de f7 solo está defendido por el Rey negro al principio. ¡Por eso c4 es una casilla tan especial!',
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        expectedMoves: [{ from: 'f1', to: 'c4' }],
        opponentReply: {
          from: 'f8',
          to: 'c5',
          comment: 'Las negras responden con Ac5 (la famosa Giuoco Piano o "Partida Tranquila").',
        },
        freeMoveMode: 'chess-rules',
        successMessage: '¡Has jugado la Apertura Italiana! El siguiente paso natural es el enroque corto.',
      },
    ],
  },
  {
    id: 'queens-gambit',
    stage: 3,
    stageName: 'Etapa 3: Aperturas y estrategia',
    title: 'El Gambito de Dama',
    subtitle: 'Aprende cómo ofrecer un peón lateral para ganar el control del centro.',
    pieceIcon: 'd' as never,
    minutes: 4,
    virtueTag: 'Valentía',
    steps: [
      {
        id: 'qg-1',
        instruction: 'Tras 1. d4 d5, avanza tu peón de c2 a c4 para desafiar el peón central negro de d5.',
        tip: 'Si las negras capturan en c4, ¡no te preocupes! Podrás recuperarlo después y dominar el centro.',
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
        expectedMoves: [{ from: 'c2', to: 'c4' }],
        opponentReply: {
          from: 'e7',
          to: 'e6',
          comment: 'Las negras defienden d5 con e6 (Gambito de Dama Rehusado).',
        },
        freeMoveMode: 'chess-rules',
        successMessage: '¡Muy bien! Así nace el famoso Gambito de Dama.',
      },
    ],
  },
  {
    id: 'ruy-lopez',
    stage: 3,
    stageName: 'Etapa 3: Aperturas y estrategia',
    title: 'La Apertura Española',
    subtitle: 'Lleva el Alfil hasta b5 para presionar al defensor del centro.',
    pieceIcon: 'b',
    minutes: 4,
    virtueTag: 'Planificación',
    steps: [
      {
        id: 'ruy-1',
        instruction: 'En lugar de c4, lleva el Alfil de f1 hasta b5 para presionar al Caballo que defiende e5.',
        tip: 'Esta apertura fue estudiada por el maestro español Ruy López en el siglo XVI y sigue usándose en mundiales.',
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        expectedMoves: [{ from: 'f1', to: 'b5' }],
        opponentReply: {
          from: 'a7',
          to: 'a6',
          comment: 'Las negras preguntan al Alfil con a6 (Defensa Morphy).',
        },
        freeMoveMode: 'chess-rules',
        successMessage: '¡Magistral! Ya conoces la Apertura Española.',
      },
    ],
  },

  // ================= ETAPA 4: NOTACIÓN ALGEBRAICA =================
  {
    id: 'coordinates-intro',
    stage: 4,
    stageName: 'Etapa 4: Notación algebraica',
    title: 'El Mapa del Tablero (a-h y 1-8)',
    subtitle: 'Aprende a leer la dirección exacta de cada casilla como si fuera un mapa del tesoro.',
    pieceIcon: 'r',
    minutes: 4,
    virtueTag: 'Atención',
    steps: [
      {
        id: 'coord-1',
        instruction: 'Cada columna tiene una letra (a–h) y cada fila un número (1–8). Mueve la Torre desde a1 hasta la casilla d5.',
        tip: 'Primero busca la letra abajo (d) y luego sube hasta la fila (5). ¡Ahí está d5!',
        customBoard: { a1: { type: 'r', color: 'w' } },
        targetSquares: ['d1', 'd5'],
        freeMoveMode: 'sandbox-piece',
        successMessage: '¡Exacto! Primero leemos la letra y luego el número: d5.',
      },
    ],
  },
  {
    id: 'algebraic-moves',
    stage: 4,
    stageName: 'Etapa 4: Notación algebraica',
    title: 'Leer Jugadas Reales',
    subtitle: 'Traduce C (Caballo), A (Alfil), T (Torre), D (Dama), R (Rey) para tus clases formales.',
    pieceIcon: 'n',
    minutes: 5,
    virtueTag: 'Sabiduría',
    steps: [
      {
        id: 'alg-1',
        instruction: 'Lee esta jugada escrita en notación española: "Cf3". ¡Hazla en el tablero!',
        tip: 'C = Caballo, f3 = casilla de destino. Cuando mueve un Peón no se pone letra (solo e4).',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        expectedMoves: [{ from: 'g1', to: 'f3' }],
        freeMoveMode: 'chess-rules',
        successMessage: '¡Perfecto! Acabas de leer y jugar Cf3 como en un torneo oficial.',
      },
      {
        id: 'alg-2',
        instruction: 'Ahora lee y ejecuta esta jugada: "Ac4".',
        tip: 'A = Alfil, c4 = columna c, fila 4.',
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
        expectedMoves: [{ from: 'f1', to: 'c4' }],
        freeMoveMode: 'chess-rules',
        successMessage: '¡Fantástico! Ya estás listo para anotar tus propias partidas en clase.',
      },
    ],
  },
];

// Fix icon on queens-gambit lesson cleanly to 'q'
LESSONS.forEach((l) => {
  if (l.id === 'queens-gambit') {
    l.pieceIcon = 'q';
  }
  // Fix escape-check lesson to a clean, mathematically accurate "tapar el jaque" setup!
  if (l.id === 'escape-check') {
    l.steps[0] = {
      id: 'check-1',
      instruction: 'La Torre negra en e8 está dando Jaque a tu Rey en e1. ¡Tapa el ataque llevando tu Alfil de c1 a e3!',
      tip: 'Cuando estás en jaque siempre hay 3 ideas: Capturar al atacante, Tapar el camino o Mover el Rey.',
      fen: '4r1k1/8/8/8/8/8/8/2B1K3 w - - 0 1',
      expectedMoves: [{ from: 'c1', to: 'e3' }],
      freeMoveMode: 'chess-rules',
      successMessage: '¡Magnífico! El Alfil bloqueó la columna e y protegió al Rey.',
    };
  }
});

export const MOTIVATIONAL_MESSAGES = {
  win: [
    '¡Felicidades por la victoria! Lo más bonito fue cómo pensaste cada jugada con calma.',
    '¡Gran partida! Celebra con una sonrisa y agradece a tu compañero por jugar contigo.',
  ],
  loss: [
    '¡Qué partida tan valiente! En el ajedrez nunca se pierde: o se gana, o se aprende un truco nuevo.',
    '¡Gran esfuerzo! Hasta los campeones del mundo pierden partidas; cada jugada difícil nos hace más sabios.',
  ],
  draw: [
    '¡Empate muy luchado! Los dos equipos defendieron a su Rey con mucha inteligencia.',
    '¡Tablas amistosas! Fue una aventura equilibrada de principio a fin.',
  ],
  handshake: [
    '¡Choca esos cinco! Dar la mano antes y después de jugar es la regla más importante del ajedrez.',
    '¡Qué bonito gesto de juego limpio! Un verdadero maestro respeta y disfruta siempre.',
  ],
};
