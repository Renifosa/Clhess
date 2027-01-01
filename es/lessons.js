// Lezioni di Regno 64. Notazione nelle mosse: SAN inglese (convertita in italiano a schermo).
// say: spiegazione · do: trova la mossa · quiz · stars: raccogli le stelle · play: gioca contro il motore · drill: enigmi reali · game: partita storica
const say=(x,f,a='',m='')=>({t:'say',x,f,a,m});
const go=(x,f,l,h,y,o={})=>({t:'do',x,f,l,h,y,...o});
const quiz=(x,o,y,f,a='')=>({t:'quiz',x,o,y,f,a});
const stars=(x,f,s)=>({t:'stars',x,f,s});
const play=(x,f,goal,n,me)=>({t:'play',x,f,goal,n,me});
const drill=(theme,n=5)=>({t:'drill',theme,n});
const S='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
export const REGIONS=[
{id:'r1',name:'Aldea de los Peones',sub:'Las reglas, desde cero',elo:[0,600],band:[0,850],icon:'village',boss:'gelso',L:[
 {id:'torre',n:'La Torre',i:'chess-rook',k:'tat',s:[
  say('Hola, soy **Rocco**. Yo te acompaño. El tablero tiene 64 casillas: las **columnas** llevan una letra (a-h), las **filas** un número (1-8). Cada casilla tiene un nombre, como **e4**.','8/8/8/8/8/8/8/8 w - - 0 1','','e4:g'),
  say('Esta es la **torre**. Va recta cuanto quiera: arriba, abajo, derecha, izquierda. No salta las piezas.','8/8/8/8/3R4/8/8/8 w - - 0 1','d4d8 d4d1 d4a4 d4h4'),
  stars('Recoge todas las estrellas con la torre. Toca la pieza y luego la casilla.','8/8/8/8/8/8/8/R7 w - - 0 1','a6 f6 f2'),
  stars('Tus peones cierran el camino: rodéalos con la torre.','8/8/8/8/P2P4/8/8/R7 w - - 0 1','d3 h3 h8'),
  quiz('¿Puede la torre saltar por encima de otra pieza?',['No, se detiene antes','Sí, siempre','Solo si es un peón'],'Correcto. El único que salta es el caballo.')]},
 {id:'alfiere',n:'El Alfil',i:'chess-bishop',k:'tat',s:[
  say('El **alfil** se mueve solo en diagonal. Por eso se queda para siempre en casillas del mismo color: tienes dos, uno por color.','8/8/8/8/3B4/8/8/8 w - - 0 1','d4h8 d4a7 d4g1 d4a1'),
  stars('Recoge las estrellas con el alfil.','8/8/8/8/8/8/8/2B5 w - - 0 1','g5 d8 a5'),
  stars('Aquí hace falta un rodeo: piensa dos jugadas por delante.','8/8/8/8/3P4/8/8/2B5 w - - 0 1','a3 f8 h6'),
  quiz('Un alfil parte de una casilla clara. ¿Puede llegar a una oscura?',['No, nunca','Sí, en dos jugadas','Solo capturando'],'Exacto: por eso tener los dos alfiles es un pequeño tesoro.')]},
 {id:'donna-re',n:'La Dama y el Rey',i:'chess-queen',k:'tat',s:[
  say('La **dama** es la pieza más fuerte: se mueve como torre y alfil a la vez.','8/8/8/8/3Q4/8/8/8 w - - 0 1','d4d8 d4h4 d4h8 d4a7 d4d1 d4a4 d4g1 d4a1'),
  stars('Con la dama bastan pocas jugadas.','8/8/8/8/8/8/8/3Q4 w - - 0 1','d7 h3 a3'),
  say('El **rey** da un solo paso, en cualquier dirección. Es lento pero el más importante: si lo pierdes, pierdes la partida. Nunca puede ir a una casilla atacada.','8/8/8/8/3K4/8/8/8 w - - 0 1','d4d5 d4e5 d4e4 d4e3 d4d3 d4c3 d4c4 d4c5'),
  stars('Acompaña al rey, paso a paso.','8/8/8/8/8/8/8/4K3 w - - 0 1','e2 f3 g4')]},
 {id:'cavallo',n:'El Caballo',i:'chess-knight',k:'tat',s:[
  say('El **caballo** se mueve en **L**: dos casillas rectas y una al lado. Es el único que salta las demás piezas. Truco: en cada jugada cambia de color de casilla.','8/8/8/8/3N4/8/8/8 w - - 0 1','d4e6 d4f5 d4f3 d4e2 d4c2 d4b3 d4b5 d4c6'),
  stars('Sigue la pista de estrellas.','8/8/8/8/8/8/8/1N6 w - - 0 1','c3 d5 f6 e8'),
  stars('¡Dos casillas vecinas pueden estar lejos para un caballo!','8/8/8/8/3N4/8/8/8 w - - 0 1','d5'),
  quiz('¿Dónde vale más un caballo?',['En el centro: controla hasta 8 casillas','En la esquina: está más protegido','Es igual en todas partes'],'Exacto. En la esquina controla solo 2. Se dice que un caballo en el borde es un mal caballo.')]},
 {id:'pedone',n:'El Peón',i:'chess-pawn',k:'fin',s:[
  say('El **peón** avanza una casilla. Desde la posición inicial puede avanzar dos. Nunca vuelve atrás.','4k3/8/8/8/8/8/4P3/4K3 w - - 0 1','e2e3 e2e4'),
  go('Pero el peón **captura en diagonal**. Captura el caballo.','4k3/8/8/3np3/4P3/8/8/4K3 w - - 0 1','exd5','El peón de e4 come hacia delante de lado, no recto.','Perfecto: un peón por un caballo es un buen negocio.'),
  go('Si llega al fondo, el peón **corona**: se convierte en la pieza que quieras, menos el rey. Normalmente una dama.','8/P7/8/8/8/2k5/8/6K1 w - - 0 1','a8=Q','Lleva el peón a la última fila y elige la dama.','Un humilde peón se ha convertido en reina. Es la magia de los finales.'),
  quiz('Un peón tiene una pieza enemiga justo delante. ¿Qué puede hacer?',['Está bloqueado','La captura','La salta'],'Correcto: recto se camina, en diagonal se captura.')]},
 {id:'matto',n:'Jaque, mate, ahogado',i:'crown',k:'tat',s:[
  say('**Jaque** quiere decir: el rey está atacado. Hay que remediarlo enseguida de una de tres maneras: **escapar**, **tapar** poniendo una pieza en medio, **capturar** a quien ataca.','4k3/8/8/8/8/8/8/4R1K1 b - - 0 1','e1e8:r','e8:r'),
  say('**Jaque mate**: el rey está atacado y no hay remedio. Fin de la partida.','R5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1','a8g8:r','g8:r f8:r h8:r'),
  go('Ahora te toca a ti: da jaque mate en una jugada.','6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1','Ra8#','El rey negro está encerrado por sus propios peones. ¿Quién puede llegar a la octava fila?','¡Mate! Se llama «mate del pasillo».'),
  quiz('Juegan negras. El rey no está en jaque, pero no hay jugadas. ¿Qué pasa?',['Ahogado: son tablas','Jaque mate','Las negras pasan el turno'],'Exacto: **ahogado**, tablas. ¡Cuidado cuando vas ganando de sobra!','7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'),
  drill('mateIn1',4)]},
 {id:'speciali',n:'Enroque y al paso',i:'castle',k:'ape',s:[
  say('El **enroque** es la única jugada en la que se mueven dos piezas: el rey da dos pasos hacia la torre, que salta al otro lado. Pone al rey a salvo.','r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4','e1g1 h1f1:b'),
  go('Enroca: mueve el rey dos casillas hacia la torre.','r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4','O-O','Toca el rey en e1 y luego g1.','Rey a salvo y torre en juego: dos tareas en una jugada.',{strict:1}),
  quiz('¿Cuándo NO puedes enrocar?',['Si el rey está en jaque o cruza una casilla atacada','Si has perdido un peón','Después de la décima jugada'],'Correcto. Y tampoco si el rey o esa torre ya se han movido.'),
  go('**Al paso**: si un peón enemigo da dos pasos y queda al lado del tuyo, puedes capturarlo como si hubiera dado uno. ¡Solo enseguida! Las negras acaban de jugar d7-d5.','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','exd6','Captura en diagonal en la casilla d6, aunque esté vacía.','Es la jugada más rara del ajedrez, y ahora la conoces.',{strict:1})]},
 {id:'valore',n:'Cuánto valen las piezas',i:'coins',k:'str',s:[
  say('Una medida para los cambios: peón **1**, caballo **3**, alfil **3**, torre **5**, dama **9**. El rey no tiene precio.',S),
  quiz('Puedes dar un alfil para tomar una torre. ¿Conviene?',['Sí: das 3 y tomas 5','No, es igual','No, el alfil vale más'],'Exacto. Se llama «ganar la calidad».'),
  go('¿Qué conviene capturar?','4k3/8/8/1p5r/8/3B4/8/3QK3 w - - 0 1','Qxh5+','La dama ve lejos en diagonal.','La torre, gratis. Antes de mover pregúntate siempre: **¿hay algo sin defensa?**'),
  drill('hangingPiece',4)]}
]},
{id:'r2',name:'Bosque de las Horquillas',sub:'Las primeras tácticas',elo:[600,900],band:[600,1050],icon:'forest',boss:'volpe',L:[
 {id:'presa',n:'Piezas indefensas',i:'eye-target',k:'tat',s:[
  say('Por debajo de 1000 puntos casi todas las partidas se deciden así: alguien deja una pieza **indefensa**. Antes de cada jugada haz dos preguntas: **¿qué amenaza el rival? ¿Qué está indefenso?**','r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3','f3e5:r c6e5:b','e5:g'),
  quiz('Si el caballo blanco captura el peón de e5, ¿gana algo?',['No: el caballo de c6 lo defiende','Sí, es un peón gratis'],'Correcto: darías 3 por 1.','r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3','f3e5:r'),
  drill('hangingPiece',6)]},
 {id:'conta',n:'Contar ataques y defensas',i:'abacus',k:'cal',s:[
  say('¿Una casilla está disputada? **Cuenta**: cuántas piezas atacan, cuántas defienden. Para ganar hacen falta más atacantes que defensores, y conviene capturar con la pieza **menos valiosa**.','3r2k1/5ppp/2p5/3p4/8/8/3R1PPP/3R2K1 w - - 0 1','d2d5 c6d5:r d8d5:r','d5:g'),
  quiz('Dos torres atacan d5. La defienden un peón y una torre. ¿Conviene capturar?',['No: pierdo una torre por un peón','Sí: somos dos contra dos'],'Exacto. El peón recaptura primero y la torre blanca vale 5.','3r2k1/5ppp/2p5/3p4/8/8/3R1PPP/3R2K1 w - - 0 1','d2d5'),
  go('Aquí, en cambio, la cuenta sale. Gana un peón.','3r2k1/5ppp/8/3p4/8/2N5/3R1PPP/6K1 w - - 0 1','Nxd5','Atacan dos, defiende una. ¿Con quién capturas?','Se empieza por la pieza más ligera. Ahora d5 es tuya.',{alt:['Rxd5']}),
  drill('capturingDefender',3)]},
 {id:'apertura1',n:'Tres reglas de apertura',i:'open-gate',k:'ape',s:[
  say('En la apertura no hacen falta jugadas de memoria. Bastan tres reglas: **1. ocupa el centro**, **2. desarrolla caballos y alfiles**, **3. enroca pronto**.',S,'','e4:g d4:g e5:g d5:g'),
  go('Primera jugada: un peón al centro.',S,'e4','El peón de rey, dos pasos.','Centro ocupado, y se abren la dama y el alfil.',{alt:['d4']}),
  go('Las negras responden e5. Desarrolla un caballo atacando algo.','rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Nf3','Caballo hacia el centro, con ataque a e5.','Desarrollo con amenaza: ganas tiempo.',{strict:1}),
  quiz('¿Cuál de estas es un error típico de apertura?',['Sacar la dama en la segunda jugada','Enrocar en la quinta jugada','Desarrollar un caballo a f3'],'Correcto: a la dama que sale demasiado pronto la persiguen las piezas menores, que mientras tanto se desarrollan.'),
  drill('opening',3)]},
 {id:'forchetta',n:'La horquilla',i:'crossed-swords',k:'tat',s:[
  say('**Horquilla**: una pieza ataca a dos a la vez. El rival solo salva una. El caballo es el campeón de la especialidad.','r3k3/2N2ppp/8/8/8/8/5PPP/6K1 b - - 0 1','c7e8:r c7a8:r'),
  go('Encuentra la horquilla de caballo y recoge el premio.','r3k3/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1','Nc7+ Kd7 Nxa8','Busca una casilla desde la que el caballo golpee rey y torre.','Jaque y torre. El rey debe moverse, la torre cae.'),
  go('También un peón sabe hacerla.','4k3/8/2r1n3/8/3P4/6P1/5P1K/8 w - - 0 1','d5','Avanza entre las dos piezas.','Un peón que ataca a dos: escape quien escape, sales ganando.'),
  drill('fork',6)]},
 {id:'inchiodatura',n:'La clavada',i:'nails',k:'tat',s:[
  say('**Clavada**: una pieza no puede moverse porque detrás hay otra más importante. Si detrás está el rey, salir de la línea está directamente prohibido.','4k3/8/8/4n3/8/8/8/4R1K1 b - - 0 1','e1e8:r','e5:r'),
  go('Clava el caballo y luego atácalo otra vez.','4k3/3p4/8/4n3/8/8/5P2/R5K1 w - - 0 1','Re1 d6 f4','Pon la torre en la misma columna que el caballo y el rey. Luego usa el peón.','Regla de oro: **ataca otra vez** la pieza clavada.'),
  drill('pin',6)]},
 {id:'infilata',n:'La enfilada',i:'spears',k:'tat',s:[
  say('La **enfilada** es la clavada al revés: delante está la pieza más valiosa. Cuando se aparta, tomas la de detrás.','4q3/8/8/4k3/8/8/8/4R1K1 b - - 0 1','e1e5:r e5e8:r'),
  go('Enfila rey y dama.','4q3/8/8/4k3/8/8/8/R5K1 w - - 0 1','Re1+ Kd6 Rxe8','Rey y dama están en la misma columna.','El rey se aparta y la dama queda al descubierto.'),
  drill('skewer',5)]},
 {id:'barbiere',n:'El mate del pastor',i:'razor',k:'ape',s:[
  say('La trampa más famosa: dama y alfil apuntan a **f7**, el punto más débil, porque solo lo defiende el rey.','r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3','h5f7:r c4f7:r','f7:r'),
  go('Las negras se han equivocado. Castígalas.','r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4','Qxf7#','¿Quién puede capturar en f7 con protección?','Mate en 4 jugadas. Ahora aprendamos a no sufrirlo.'),
  go('Llevas negras: defiéndete.','r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3','g6','Echa a la dama, o protege f7 (y vigila también e5).','Bien. La dama blanca pierde ahora tiempo y tú te desarrollas.',{alt:['Qe7','Qf6']}),
  drill('attackingF2F7',4)]},
 {id:'duetorri',n:'Mate con dos torres',i:'ladder',k:'fin',s:[
  say('La **escalera**: una torre cierra una fila, la otra da jaque en la siguiente. Se alternan hasta el borde. Si el rey se acerca a una torre, llévala lejos por la misma fila.','8/8/8/4k3/R7/1R6/8/6K1 b - - 0 1','a4h4 b3h3','e5:r'),
  play('Da mate en menos de 20 jugadas.','8/8/8/4k3/8/8/R7/1R4K1 w - - 0 1','mate',20)]},
 {id:'mattodonna',n:'Mate con la dama',i:'queen-crown',k:'fin',s:[
  say('Dama y rey contra rey. Método: pon la dama a **distancia de caballo** del rey enemigo y copia sus pasos. Acabará en el borde. Luego acerca tu rey y da mate.','8/8/8/4k3/2Q5/8/8/4K3 b - - 0 1','','c4:g e5:r'),
  say('Cuidado con el **ahogado**: cuando el rey está en la esquina, déjale siempre una casilla hasta que estés listo.','k7/2Q5/8/8/8/8/8/4K3 b - - 0 1','','a8:r'),
  play('Da mate en menos de 30 jugadas. Ojo con el ahogado.','8/8/8/4k3/8/8/8/3QK3 w - - 0 1','mate',30)]}
]},
{id:'r3',name:'Paso del Pasillo',sub:'Combinar las ideas',elo:[900,1200],band:[950,1300],icon:'mountain-road',boss:'capra',L:[
 {id:'scoperta',n:'El ataque a la descubierta',i:'unlocking',k:'tat',s:[
  say('Mueves una pieza y **detrás se abre** la línea de otra. Dos amenazas con una jugada.','q3k3/8/8/8/4B3/8/8/4R1K1 w - - 0 1','e4a8 e1e8:r'),
  go('La torre mira al rey, pero el alfil está en medio. ¿Adónde lo mandas?','q3k3/8/8/8/4B3/8/8/4R1K1 w - - 0 1','Bxa8+','El alfil se mueve con jaque a la descubierta: puede llevarse lo que quiera.','Las negras deben parar el jaque y la dama ya es tuya.'),
  drill('discoveredAttack',6)]},
 {id:'doppio',n:'El jaque doble',i:'double-shot',k:'tat',s:[
  say('En el **jaque doble** dos piezas dan jaque a la vez. No se pueden tapar ni capturar ambas: **el rey debe moverse**. Es la jugada más forzada que existe.','rnbk1b1r/pp3ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR b - - 1 10','g5d8:r d1d8:r','d8:r'),
  go('Réti contra Tartakower, Viena 1910. Mate en 3 con un sacrificio memorable.','rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Qd8+ Kxd8 Bg5+ Kc7 Bd8#','Atrae al rey a d8 y luego jaque doble.','Una de las miniaturas más bellas de la historia.'),
  drill('doubleCheck',4)]},
 {id:'corridoio',n:'El mate del pasillo',i:'dungeon-gate',k:'tat',s:[
  say('Tras el enroque los tres peones protegen al rey pero también pueden **emparedarlo**. Si nadie defiende la última fila, basta una torre.','3R2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1','d8g8:r','f7:r g7:r h7:r'),
  quiz('¿Cómo se defiende uno por adelantado?',['Abriendo una casilla al rey, por ejemplo con h3','Avanzando todos los peones','Quitando la torre de la última fila'],'Se llama «dar aire» al rey. Una jugada que salva partidas.'),
  drill('backRankMate',6)]},
 {id:'difensore',n:'Eliminar al defensor',i:'broken-shield',k:'tat',s:[
  say('¿Una pieza está defendida? Pregúntate **por quién**. Luego captura, echa o distrae a ese defensor.','6k1/5ppp/5n2/3n2B1/8/8/5PPP/3R2K1 w - - 0 1','f6d5:b g5f6','f6:r d5:g'),
  go('El caballo de f6 sostiene al de d5. Quita el apoyo.','6k1/5ppp/5n2/3n2B1/8/8/5PPP/3R2K1 w - - 0 1','Bxf6 gxf6 Rxd5','Captura al defensor y luego la pieza que se queda sola.','Has ganado una pieza entera.'),
  drill('capturingDefender',6)]},
 {id:'matto2',n:'Mate en dos',i:'brain',k:'cal',s:[
  say('Para calcular empieza por las jugadas **forzadas**, en este orden: **jaques, capturas, amenazas**. El rival tiene pocas respuestas, así que ves más lejos.','6k1/8/8/8/8/8/R7/1R4K1 w - - 0 1','a2a7'),
  go('Mate en dos: la primera jugada no es un jaque.','6k1/8/8/8/8/8/R7/1R4K1 w - - 0 1','Ra7 Kf8 Rb8#','Primero cierra la séptima fila.','Una jugada silenciosa, y el rey ya no tiene escapatoria.',{alt:['Rb7']}),
  drill('mateIn2',7)]},
 {id:'opposizione',n:'La oposición',i:'crossed-air-flows',k:'fin',s:[
  say('Final de rey y peón. Cuando los reyes se miran con una casilla en medio, **quien debe mover** cede el paso. El otro «tiene la oposición».','8/8/4k3/8/4K3/8/4P3/8 w - - 0 1','','e4:g e6:r e5:b'),
  go('Ganas solo si tomas tú la oposición. Tienes una jugada de reserva.','8/8/4k3/8/4K3/8/4P3/8 w - - 0 1','e3','Mueve el peón, no el rey: pasarás el turno a las negras.','Ahora son las negras quienes deben ceder el paso.',{strict:1}),
  go('Ahora defiendes tú, con negras. Solo una jugada hace tablas.','8/4k3/4P3/4K3/8/8/8/8 b - - 0 1','Ke8','Retrocede **recto**, así podrás oponerte por ambos lados.','Si el rey blanco va a d6, tú juegas Rd8. Si va a f6, Rf8. ¡Tablas!',{strict:1}),
  play('Ponlo en práctica: corona el peón.','8/8/4k3/8/4K3/8/4P3/8 w - - 0 1','promote',30),
  drill('pawnEndgame',3)]},
 {id:'quadrato',n:'La regla del cuadrado',i:'square',k:'fin',s:[
  say('¿El rey alcanza al peón? Dibuja un **cuadrado** desde el peón hasta la casilla de coronación. Si el rey enemigo entra en el cuadrado, lo atrapa. Si no, ¡corre!','8/8/8/P6k/8/8/8/K7 w - - 0 1','a5d5:b d5d8:b d8a8:b a8a5:b'),
  go('El rey negro está fuera del cuadrado. ¿Qué haces?','8/8/8/P6k/8/8/8/K7 w - - 0 1','a6','No hace falta tu rey.','Ya nadie lo detiene: contar es más rápido que calcular.'),
  drill('advancedPawn',4)]},
 {id:'italiana',n:'La Apertura Italiana',i:'pisa-tower',k:'ape',s:[
  say('Una apertura antigua y natural, perfecta para aprender: **1.e4 e5 2.Cf3 Cc6 3.Ac4**. El alfil mira a f7 y estás listo para enrocar.','r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3','c4f7'),
  go('Juega las primeras jugadas de la Italiana.',S,'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3','Centro, caballo, alfil. Luego c3 prepara el avance a d4 y d3 sostiene e4.','Esta es la formación del «Giuoco Piano», el juego tranquilo. Ahora enroca y juega con calma.',{book:1}),
  quiz('¿Para qué sirve el peón en c3?',['Para preparar el avance d4','Para defender b4','Solo para liberar c2 para la dama'],'Sí: conquistar el centro con dos peones.','r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5','c3d4'),
  drill('opening',4)]},
 {id:'mattotorre',n:'Mate con una torre',i:'chess-rook',k:'fin',s:[
  say('Torre y rey contra rey. La torre construye un **cercado**, el rey ayuda a estrecharlo. Cuando los reyes están cara a cara, el jaque de torre empuja atrás al enemigo.','8/8/4k3/8/4K3/8/8/R7 w - - 0 1','a1a5'),
  play('Da mate en menos de 35 jugadas. Con calma: el cercado no debe abrirse nunca.','8/8/8/3k4/8/8/8/R3K3 w - - 0 1','mate',35)]}
]},
{id:'r4',name:'Ciudad de las Torres',sub:'Planes y finales',elo:[1200,1500],band:[1250,1600],icon:'medieval-gate',boss:'torrione',L:[
 {id:'deviazione',n:'La desviación',i:'divert',k:'tat',s:[
  say('¿Un defensor tiene una tarea vital? **Oblígalo a irse**. El sacrificio importa poco si después hay mate.','3q2k1/5ppp/8/8/Q7/8/5PPP/4R1K1 w - - 0 1','e1e8 a4e8'),
  go('Solo la dama negra defiende la última fila.','3q2k1/5ppp/8/8/Q7/8/5PPP/4R1K1 w - - 0 1','Re8+ Qxe8 Qxe8#','Ofrece la torre en una casilla que también controla la dama.','La dama debe capturar, y tú das mate.',{alt:['Qe8+']}),
  drill('deflection',6)]},
 {id:'attrazione',n:'La atracción y el mate de la coz',i:'magnet',k:'tat',s:[
  say('La **atracción** arrastra una pieza a una casilla mala. El caso más bello es el **mate de la coz**: el rey asfixiado por sus propias piezas y un caballo que da mate.','6rk/5Npp/8/8/8/8/5PPP/6K1 b - - 0 1','f7h8:r','g8:b g7:b h7:b'),
  go('Mate en dos, con sacrificio de dama.','5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Qg8+ Rxg8 Nf7#','Obliga a la torre a emparedar a su rey.','Un clásico descrito ya en el siglo XV.'),
  drill('smotheredMate',3),drill('attraction',4)]},
 {id:'lucena',n:'El puente de Lucena',i:'stone-bridge',k:'fin',s:[
  say('El final de torre más importante. Tu rey está delante del peón, que está en séptima, pero no puede salir sin recibir jaques. Solución: **construir un puente** con la torre en la cuarta fila.','3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1','e1e4'),
  go('Prepara el puente.','3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1','Re4','La torre va a la cuarta fila, para tapar luego los jaques.','Cuando el rey sale y llegan los jaques, la torre se pone en medio.'),
  play('Ahora remata: corona el peón.','3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1','promote',25),
  drill('rookEndgame',3)]},
 {id:'philidor',n:'La defensa de Philidor',i:'checked-shield',k:'dif',s:[
  say('¿Un peón menos en un final de torre? A menudo son tablas. **Philidor**: rey delante del peón y torre en la **sexta fila**, cerrando el paso al rey enemigo.','4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1','h6a6:b','e8:g'),
  go('Las blancas han avanzado el peón: su rey ya no tiene refugio. ¿Adónde va la torre?','4k3/R7/4P1r1/3K4/8/8/8/8 b - - 0 1','Rg1','Lejos, detrás: hacen falta jaques por la espalda.','Jaques por detrás sin fin: tablas.',{alt:['Rg2','Rg3']}),
  drill('defensiveMove',5)]},
 {id:'pedoni',n:'Estructura de peones',i:'brick-wall',k:'str',s:[
  say('Los peones no vuelven atrás, así que las debilidades quedan. **Aislado**: sin peones amigos en las columnas de al lado. **Doblado**: dos en la misma columna. **Pasado**: ningún peón enemigo puede frenarlo.','4k3/pp3ppp/8/3P4/8/8/PP3PPP/4K3 w - - 0 1','d5d8','d5:g'),
  quiz('¿Cómo se juega contra un peón aislado?',['Bloqueándolo con una pieza delante y luego atacándolo','Cambiando los peones vecinos','Ignorándolo'],'Exacto. El bloqueo ideal es un caballo justo delante.','4k3/pp3ppp/4p3/3n4/3P4/8/PP3PPP/4K3 b - - 0 1'),
  quiz('Tienes un peón pasado. En los finales, ¿adónde va tu torre?',['Detrás del peón','Delante del peón','Al lado'],'La regla de Tarrasch: detrás. Cuanto más avanza el peón, más espacio tiene la torre.','6k1/5ppp/8/P7/8/8/5PPP/R5K1 w - - 0 1'),
  drill('advancedPawn',5)]},
 {id:'colonne',n:'Columnas abiertas y séptima fila',i:'greek-temple',k:'str',s:[
  say('Las torres viven en las **columnas abiertas**, sin peones. El objetivo es entrar en la **séptima fila**, donde comen peones de lado y encierran al rey.','2r3k1/pR3ppp/8/8/8/8/P4PPP/6K1 w - - 0 1','b7a7 b7f7','b7:g'),
  quiz('Dos torres en la misma columna abierta: ¿por qué?',['Para dominar la columna y entrar en séptima','Solo para protegerse entre sí','Para enrocar'],'Se llama «doblar las torres».'),
  drill('rookEndgame',5)]},
 {id:'gambetto',n:'El Gambito de Dama',i:'chess-queen',k:'ape',s:[
  say('**1.d4 d5 2.c4**: ofreces un peón lateral para debilitar el centro negro. No es un verdadero sacrificio: el peón se recupera casi siempre.','rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2','c4d5'),
  go('Juega la línea principal contra el Gambito rehusado.',S,'d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3','Centro, presión, caballo a c3, clavada desde g5, luego e3.','Una formación sólida que te servirá durante años.',{book:1}),
  quiz('Las negras capturan en c4 e intentan conservar el peón con b5. ¿Cómo reaccionas?',['Lo ataco enseguida con a4','Lo dejo estar','Juego h4'],'Correcto: a4 desmorona la cadena.','rnbqkbnr/p1p1pppp/8/1p6/2pP4/4P3/PP3PPP/RNBQKBNR w KQkq - 0 4','a2a4'),
  drill('opening',4)]},
 {id:'attacco',n:'Atacar al rey',i:'siege-tower',k:'cal',s:[
  say('Un ataque funciona si llevas **más piezas de las que tiene el defensor**. Tres pasos: abre líneas, trae a los atacantes, elimina al defensor clave.','r1bq1rk1/ppp2ppp/2n1pn2/3p4/1b1P4/2NBPN2/PPP2PPP/R1BQK2R w KQ - 0 7','d3h7'),
  quiz('Los reyes han enrocado en lados opuestos. ¿Qué haces normalmente?',['Lanzo los peones contra su rey','Llevo mi rey al centro','Cambio damas enseguida'],'Exacto, y es una carrera: cuenta quién llega primero.'),
  drill('kingsideAttack',6)]},
 {id:'intrappolato',n:'Piezas atrapadas',i:'wolf-trap',k:'tat',s:[
  say('Una pieza sin casillas de escape se gana incluso sin horquillas. Fíjate sobre todo en los alfiles golosos y las damas aventureras.','2k5/Bpp2ppp/8/8/8/8/5PPP/6K1 b - - 0 1','b7b6','a7:r'),
  go('El alfil blanco ha comido en a7. Cierra la puerta.','2k5/Bpp2ppp/8/8/8/8/5PPP/6K1 b - - 0 1','b6','Un avance de peón le quita la salida.','Ahora el rey va a b7 y el alfil está perdido.'),
  drill('trappedPiece',6)]}
]},
{id:'r5',name:'Ciudadela de los Alfiles',sub:'El juego posicional',elo:[1500,1800],band:[1550,1900],icon:'elven-castle',boss:'badessa',L:[
 {id:'greco',n:'El regalo griego',i:'greek-temple',k:'cal',s:[
  say('**Axh7+** es el esquema de ataque más famoso. Hacen falta: alfil en d3, caballo listo para g5, dama lista para h5 y ningún defensor negro en f6.','r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 8','d3h7 f3g5 d1h5'),
  go('Ejecuta la combinación.','r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 8','Bxh7+ Kxh7 Ng5+ Kg8 Qh5','Alfil, caballo, dama: en este orden.','La amenaza en h7 decide.'),
  drill('sacrifice',6)]},
 {id:'intermezzo',n:'La jugada intermedia',i:'hourglass',k:'cal',s:[
  say('**Zwischenzug**: en vez de recapturar enseguida, intercalas una amenaza mayor. Antes de recapturar por reflejo pregúntate: **¿tengo algo mejor?**','r3k2r/pp3ppp/2p5/8/8/2P5/PP3PPP/R3K2R w KQkq - 0 1'),
  quiz('¿Qué jugadas funcionan mejor como intermedias?',['Jaques y amenazas a la dama','Avances de peones laterales','Jugadas de rey'],'Correcto: deben obligar a responder.'),
  drill('intermezzo',7)]},
 {id:'interferenza',n:'Interferencia y despeje',i:'breaking-chain',k:'cal',s:[
  say('**Interferencia**: pon una pieza en medio de una línea de defensa. **Despeje**: quita una pieza tuya que ocupa la casilla o la línea que necesita otra.','3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1','d1d8'),
  drill('interference',4),drill('clearance',4)]},
 {id:'avamposto',n:'Casillas débiles y puestos avanzados',i:'watchtower',k:'str',s:[
  say('Una casilla que los peones enemigos ya no pueden controlar es un **puesto avanzado**. Un caballo allí, apoyado por un peón, vale casi una torre.','r4rk1/pp3p1p/3p2p1/3N4/4P3/8/PP3PPP/R4RK1 w - - 0 1','','d5:g'),
  quiz('Las negras han jugado c5 y e5. ¿Qué casilla han debilitado para siempre?',['d5','e6','b6'],'Sí: ningún peón negro puede ya defenderla.','r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 4'),
  quiz('Tu alfil está encerrado tras tus peones de su mismo color. ¿Cómo lo llamamos?',['Alfil malo','Alfil pasado','Alfil clavado'],'Remedio: cámbialo, o sácalo fuera de la cadena.'),
  drill('quietMove',5)]},
 {id:'coloriopposti',n:'Alfiles de distinto color',i:'yin-yang',k:'fin',s:[
  say('Si cada uno tiene un solo alfil y van por **colores distintos**, los finales tienden a tablas, incluso con uno o dos peones de más. En el ataque, en cambio, favorecen a quien ataca: el defensor no puede disputar ese color.','8/8/4k3/3b4/3P4/4K3/3B4/8 w - - 0 1','','d5:b d2:g'),
  quiz('Tienes un peón menos. ¿Qué cambio buscas?',['El que deja alfiles de distinto color','El de todos los alfiles','El de tus peones sanos'],'Exacto: es un bote salvavidas.'),
  drill('bishopEndgame',6)]},
 {id:'siciliana',n:'La Defensa Siciliana',i:'smoking-volcano',k:'ape',s:[
  say('**1.e4 c5**: la respuesta más combativa a e4. Las negras luchan por d4 sin simetría. Las blancas tienen más desarrollo, las negras un peón central de más.','rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','c5d4'),
  go('Juega la Siciliana abierta con blancas.',S,'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3','Caballo, luego rompe el centro con d4 y recaptura.','De aquí nacen la Najdorf, el Dragón y la Clásica.',{book:1}),
  quiz('¿En qué columna suelen presionar las negras en la Siciliana?',['La columna c, semiabierta','La columna h','La columna e'],'Sí: torre en c8 y presión sobre c2 y c3.','rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5'),
  drill('opening',5)]},
 {id:'profilassi',n:'La profilaxis',i:'crystal-ball',k:'dif',s:[
  say('Nimzowitsch la puso en el centro del juego: antes de seguir tu plan, pregúntate **qué quiere el rival** e impídelo. A menudo una jugada modesta vale más que un ataque.','r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 b - - 0 7','','h3:g'),
  quiz('¿Por qué se juega h3 en muchas aperturas?',['Para impedir la clavada desde g4','Para atacar al rey','Para liberar la torre'],'Profilaxis pura. Pero solo si la amenaza es real: no malgastes tiempos.'),
  drill('defensiveMove',6)]},
 {id:'cavallofin',n:'Finales de caballo',i:'horse-head',k:'fin',s:[
  say('Botvínnik decía que los finales de caballo se parecen a los de peones: un peón pasado **alejado** es fortísimo, porque el caballo es lento de un lado a otro.','8/5k2/8/P5n1/8/3N4/5K2/8 w - - 0 1','a5a8'),
  drill('knightEndgame',7)]}
]},
{id:'r6',name:'Torre de la Reina',sub:'Cálculo y precisión',elo:[1800,2200],band:[1850,2250],icon:'white-tower',boss:'regina',L:[
 {id:'zugzwang',n:'El zugzwang',i:'locked-chest',k:'fin',s:[
  say('**Zugzwang**: cualquier jugada empeora la posición. ¡Ojalá se pudiera pasar el turno!','8/8/8/3pK3/2kP4/8/8/8 w - - 0 1','','d4:g d5:r'),
  quiz('Posición llamada «trébuchet». ¿Quién gana?',['Quien NO debe mover','Siempre las blancas','Siempre son tablas'],'Zugzwang recíproco: quien mueve abandona su propio peón.','8/8/8/3pK3/2kP4/8/8/8 w - - 0 1'),
  drill('zugzwang',7)]},
 {id:'quieta',n:'La jugada tranquila',i:'feather',k:'cal',s:[
  say('La jugada más difícil de ver no es un jaque ni una captura. Es la **tranquila** que crea una amenaza imparable. Cuando se acaban los jaques, pregúntate: ¿puedo quitar una casilla de escape?','6k1/8/8/8/8/8/R7/1R4K1 w - - 0 1','a2a7'),
  drill('quietMove',8)]},
 {id:'candidate',n:'Las jugadas candidatas',i:'choice',k:'cal',s:[
  say('Método que hizo célebre Kótov: **1.** enumera 2-4 jugadas candidatas, **2.** analízalas una a una, **3.** busca la mejor respuesta del rival, no la que esperas, **4.** decide. Si una línea es larga, al final evalúa: material, reyes, actividad.',S),
  quiz('Has encontrado una buena jugada. ¿Qué haces?',['Busco una mejor','La juego enseguida','Ofrezco tablas'],'Consejo atribuido a muchos maestros, y siempre válido.'),
  drill('mateIn3',5),drill('sacrifice',4)]},
 {id:'qualita',n:'El sacrificio de calidad',i:'scales',k:'str',s:[
  say('Dar torre por alfil o caballo puede valer oro si obtienes: una casilla dominante, el rey enemigo expuesto o peones arruinados. Petrosián hizo de ello un arte.','2r3k1/pp3ppp/3p4/8/8/2N5/PPP2PPP/2KR4 b - - 0 1','c8c3','c3:r'),
  quiz('En la Siciliana, el típico Txc3 busca...',['Arruinar los peones delante del rey y debilitar e4','Coronar un peón','Enrocar'],'Sí: estructura destruida a cambio de 2 puntos de material.'),
  drill('exposedKing',7)]},
 {id:'minoranza',n:'El ataque de minorías',i:'three-friends',k:'str',s:[
  say('Con **dos peones contra tres** puedes atacar igualmente. Avanzas b4-b5, cambias en c6 y dejas a las negras un peón débil que asediar. Nace de la variante del cambio del Gambito de Dama.','r4rk1/pp3ppp/2p2n2/3p4/1P1P4/2N1P3/P4PPP/1R3RK1 w - - 0 1','b4b5 b5c6'),
  go('Empieza la ruptura.','r4rk1/pp3ppp/2p2n2/3p4/1P1P4/2N1P3/P4PPP/1R3RK1 w - - 0 1','b5','El peón b es el ariete.','El peón de c6 será un blanco durante toda la partida.'),
  quiz('¿Cuál es el objetivo real?',['Crear una debilidad fija en c6','Dar mate','Coronar el peón b'],'Exacto. Luego torres en la columna c.'),
  drill('queenEndgame',4)]},
 {id:'raggix',n:'Rayos X',i:'laser-warning',k:'cal',s:[
  say('Una pieza de línea actúa también **a través** de otra pieza. Una torre tras la dama enemiga, o dos piezas en batería, defienden y atacan de lejos.','3r2k1/5ppp/8/8/3q4/8/3R1PPP/3R2K1 w - - 0 1','d1d8 d2d4'),
  drill('xRayAttack',7)]},
 {id:'difesa',n:'Defenderse cuando se está mal',i:'bordered-shield',k:'dif',s:[
  say('Los jugadores fuertes salvan posiciones feas. Reglas: **cambia piezas** si te atacan, y peones si tienes menos material; **activa el rey** en el final; busca **fortalezas** y **jaques perpetuos**; y plantea un problema en cada jugada.','8/8/8/8/8/8/8/8 w - - 0 1'),
  quiz('Las blancas tienen alfil y peón h. El alfil no controla h8. ¿Quién gana?',['Son tablas','Ganan las blancas','Ganan las negras'],'«Alfil equivocado»: el rey negro se queda en la esquina y no se le puede echar. ¡Medio punto salvado!','7k/8/6KP/8/8/3B4/8/8 b - - 0 1'),
  drill('defensiveMove',7)]},
 {id:'opera',n:'Partida: la Ópera',i:'theater-curtains',k:'str',s:[
  say('París, 1858. **Paul Morphy** juega en un palco de la Ópera contra el duque de Brunswick y el conde Isouard. Jugada tras jugada desarrolla con amenaza. Adivina las jugadas clave.',S),
  {t:'game',pgn:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',side:'w',g:[7,10,12,13,16,17],c:{7:'Doble ataque a f7 y b7. Todo con desarrollo.',10:'Morphy sacrifica: el rey negro sigue en el centro.',12:'Enroque largo: la torre entra con presión sobre d7.',13:'Elimina al defensor.',16:'El sacrificio de dama que hizo historia.',17:'Mate, con todas las piezas restantes en juego.'}}]}
]},
{id:'r7',name:'Sala de los Maestros',sub:'Más allá de 2200',elo:[2200,3000],band:[2150,3000],icon:'throne-king',boss:'imperatore',L:[
 {id:'triangolo',n:'La triangulación',i:'triangle-target',k:'fin',s:[
  say('A veces quieres la misma posición, pero con el turno para el rival. Tu rey hace un **triángulo** en tres jugadas mientras el otro solo puede ir y volver en dos.','8/2k5/p1P5/P1K5/8/8/8/8 w - - 0 1','c5d5 d5d4:b d4c4:b c4d5:b'),
  go('Pierde un tiempo y gana.','8/2k5/p1P5/P1K5/8/8/8/8 w - - 0 1','Kd5 Kc8 Kd4 Kd8 Kc4 Kc8 Kd5','Rd5, luego atrás a la cuarta fila, y de nuevo a d5.','La misma posición, pero ahora juegan negras.',{eq:1}),
  play('Remata: corona.','2k5/8/p1P5/P2K4/8/8/8/8 b - - 0 1','promote',30,'w'),
  drill('pawnEndgame',5)]},
 {id:'fortezza',n:'Las fortalezas',i:'stone-tower',k:'dif',s:[
  say('Una **fortaleza** es una posición inferior pero impenetrable. Si el enemigo no tiene cómo progresar, el material no cuenta. Cuidado: los motores a menudo dan una ventaja que en realidad no existe.','7k/8/6KP/8/8/3B4/8/8 b - - 0 1'),
  drill('defensiveMove',5),drill('queenEndgame',5)]},
 {id:'iniziativa',n:'La iniciativa',i:'running-ninja',k:'str',s:[
  say('Tiene la **iniciativa** quien hace las preguntas. Es una ventaja que se evapora: hay que convertirla en algo estable (material, estructura, un final mejor) antes de que el rival se organice.',S),
  quiz('Tienes la iniciativa pero un peón menos. ¿Qué cambio evitas?',['El de damas','El de un peón lateral','Ninguno'],'Normalmente sí: sin damas el ataque se apaga y el peón de menos queda.'),
  drill('exposedKing',5),drill('clearance',4)]},
 {id:'immortale',n:'Partida: la Inmortal',i:'laurel-crown',k:'cal',s:[
  say('Londres, 1851. **Anderssen** contra **Kieseritzky**. Las blancas entregan dos torres, un alfil y la dama, y ganan con tres piezas menores.',S),
  {t:'game',pgn:'e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#',side:'w',g:[11,14,17,19,21,22,23],c:{11:'Deja el alfil: la dama negra está a punto de quedarse sin casillas.',14:'Amenaza Axf4 y la dama está en apuros.',17:'Todas las piezas hacia el rey.',19:'Aísla a la dama negra de la defensa. Las torres no hacen falta.',21:'Empieza la caza.',22:'La dama, para desviar al último defensor.',23:'Mate con alfil y dos caballos.'}}]},
 {id:'sempreverde',n:'Partida: la Siempreviva',i:'pine-tree',k:'cal',s:[
  say('Berlín, 1852. **Anderssen** contra **Dufresne**, Gambito Evans. En la 19 llega una jugada de torre discutida desde hace más de siglo y medio.',S),
  {t:'game',pgn:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#',side:'w',g:[4,17,19,20,21,22,24],c:{4:'El Gambito Evans: un peón por tiempo.',17:'Abre líneas sobre el rey que se quedó en el centro.',19:'La jugada tranquila que lo prepara todo.',20:'Que empiecen los fuegos artificiales.',21:'La dama atrae al rey.',22:'Jaque doble.',24:'Un final de museo.'}}]},
 {id:'rubinstein',n:'Partida: la Inmortal de Rubinstein',i:'polar-star',k:'str',s:[
  say('Łódź, 1907. **Rotlewi** contra **Rubinstein**. Juega con negras: desarrollo armonioso y luego una de las combinaciones más profundas de siempre.',S),
  {t:'game',pgn:'d4 d5 Nf3 e6 e3 c5 c4 Nc6 Nc3 Nf6 dxc5 Bxc5 a3 a6 b4 Bd6 Bb2 O-O Qd2 Qe7 Bd3 dxc4 Bxc4 b5 Bd3 Rd8 Qe2 Bb7 O-O Ne5 Nxe5 Bxe5 f4 Bc7 e4 Rac8 e5 Bb6+ Kh1 Ng4 Be4 Qh4 g3 Rxc3 gxh4 Rd2 Qxd2 Bxe4+ Qg2 Rh3',side:'b',g:[15,18,20,22,23,25],c:{15:'Simplifica y abre la diagonal.',18:'Todas las piezas negras están activas. Las blancas no.',20:'Amenaza en e3 y h2.',22:'¡Deja la dama en el aire!',23:'Y ahora también la torre.',25:'El mate en h2 es inevitable. Las blancas abandonaron.'}}]},
 {id:'convertire',n:'Ganar las posiciones ganadas',i:'trophy-cup',k:'fin',s:[
  say('La diferencia entre un buen aficionado y un maestro: **la técnica**. Reglas: elimina el contrajuego antes que nada, no tengas prisa (repetir una vez la posición cansa a quien defiende), crea una **segunda debilidad** en el otro lado.','8/8/8/8/8/8/8/8 w - - 0 1'),
  quiz('Tienes ventaja, pero el enemigo defiende bien su única debilidad. ¿Qué haces?',['Creo una segunda, lejos de la primera','Ataco la misma con más piezas','Ofrezco tablas'],'El principio de las dos debilidades: nadie defiende dos lados a la vez.'),
  drill('rookEndgame',5),drill('queenEndgame',4)]}
]}];
export const BOTS=[
 {id:'gelso',n:'Moral',elo:400,i:'chicken',d:'El posadero de la aldea. Mueve por instinto y deja piezas por ahí.'},
 {id:'spiga',n:'Espiga',elo:550,i:'sheep',d:'Pastor distraído. Ve los jaques, no las amenazas.'},
 {id:'volpe',n:'Lucila',elo:750,i:'fox',d:'Zorra del bosque. Adora las horquillas.'},
 {id:'orso',n:'Bruno',elo:950,i:'bear-face',d:'Oso paciente. Defiende bien, ataca despacio.'},
 {id:'capra',n:'Íbice',elo:1100,i:'goat',d:'Guardia del paso. Ojo con la última fila.'},
 {id:'gufo',n:'Autillo',elo:1250,i:'owl',d:'Estudioso de los finales. Falla poco.'},
 {id:'torrione',n:'Torreón',elo:1400,i:'guarded-tower',d:'Guardián de la ciudad. Sólido como sus murallas.'},
 {id:'lince',n:'Lince',elo:1550,i:'lion',d:'Ve las tácticas antes que tú.'},
 {id:'badessa',n:'La Abadesa',elo:1700,i:'hood',d:'Juega en silencio y aprieta el cerco.'},
 {id:'astro',n:'Astrólogo',elo:1900,i:'crystal-ball',d:'Calcula como si leyera las estrellas.'},
 {id:'regina',n:'La Reina',elo:2100,i:'queen-crown',d:'No perdona ni una imprecisión.'},
 {id:'imperatore',n:'El Emperador',elo:2400,i:'throne-king',d:'La última puerta. Más allá, solo los maestros.'},
 {id:'drago',n:'El Dragón',elo:2850,i:'dragon-head',d:'Nivel de campeón del mundo.'}];
