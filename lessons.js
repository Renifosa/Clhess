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
{id:'r1',name:'Villaggio dei Pedoni',sub:'Le regole, da zero',elo:[0,600],band:[0,850],icon:'village',boss:'gelso',L:[
 {id:'torre',n:'La Torre',i:'chess-rook',k:'tat',s:[
  say('Ciao, sono **Rocco**. Ti accompagno io. La scacchiera ha 64 case: le **colonne** hanno una lettera (a-h), le **traverse** un numero (1-8). Ogni casa ha un nome, come **e4**.','8/8/8/8/8/8/8/8 w - - 0 1','','e4:g'),
  say('Questa è la **Torre**. Va dritta quanto vuole: su, giù, destra, sinistra. Non salta i pezzi.','8/8/8/8/3R4/8/8/8 w - - 0 1','d4d8 d4d1 d4a4 d4h4'),
  stars('Raccogli tutte le stelle con la Torre. Tocca il pezzo, poi la casa.','8/8/8/8/8/8/8/R7 w - - 0 1','a6 f6 f2'),
  stars('I tuoi pedoni bloccano la strada: girateci attorno, tu e la Torre.','8/8/8/8/P2P4/8/8/R7 w - - 0 1','d3 h3 h8'),
  quiz('La Torre può saltare sopra un altro pezzo?',['No, si ferma prima','Sì, sempre','Solo se è un pedone'],'Giusto. L\'unico che salta è il Cavallo.')]},
 {id:'alfiere',n:'L\'Alfiere',i:'chess-bishop',k:'tat',s:[
  say('L\'**Alfiere** si muove solo in diagonale. Quindi resta per sempre sulle case dello stesso colore: ne hai due, uno per colore.','8/8/8/8/3B4/8/8/8 w - - 0 1','d4h8 d4a7 d4g1 d4a1'),
  stars('Raccogli le stelle con l\'Alfiere.','8/8/8/8/8/8/8/2B5 w - - 0 1','g5 d8 a5'),
  stars('Qui serve una deviazione: pensa due mosse avanti.','8/8/8/8/3P4/8/8/2B5 w - - 0 1','a3 f8 h6'),
  quiz('Un Alfiere parte da una casa chiara. Può arrivare su una casa scura?',['No, mai','Sì, in due mosse','Solo catturando'],'Esatto: ecco perché avere entrambi gli Alfieri è un piccolo tesoro.')]},
 {id:'donna-re',n:'La Donna e il Re',i:'chess-queen',k:'tat',s:[
  say('La **Donna** è il pezzo più forte: si muove come Torre e Alfiere insieme.','8/8/8/8/3Q4/8/8/8 w - - 0 1','d4d8 d4h4 d4h8 d4a7 d4d1 d4a4 d4g1 d4a1'),
  stars('Con la Donna bastano poche mosse.','8/8/8/8/8/8/8/3Q4 w - - 0 1','d7 h3 a3'),
  say('Il **Re** fa un solo passo, in ogni direzione. È lento ma è il più importante: se lo perdi, perdi la partita. Non può mai andare su una casa attaccata.','8/8/8/8/3K4/8/8/8 w - - 0 1','d4d5 d4e5 d4e4 d4e3 d4d3 d4c3 d4c4 d4c5'),
  stars('Accompagna il Re, un passo alla volta.','8/8/8/8/8/8/8/4K3 w - - 0 1','e2 f3 g4')]},
 {id:'cavallo',n:'Il Cavallo',i:'chess-knight',k:'tat',s:[
  say('Il **Cavallo** si muove a **L**: due case dritte e una di lato. È l\'unico che salta gli altri pezzi. Trucco: a ogni mossa cambia colore di casa.','8/8/8/8/3N4/8/8/8 w - - 0 1','d4e6 d4f5 d4f3 d4e2 d4c2 d4b3 d4b5 d4c6'),
  stars('Segui la pista di stelle.','8/8/8/8/8/8/8/1N6 w - - 0 1','c3 d5 f6 e8'),
  stars('Due case vicine possono essere lontane per un Cavallo!','8/8/8/8/3N4/8/8/8 w - - 0 1','d5'),
  quiz('Dove vale di più un Cavallo?',['Al centro: controlla fino a 8 case','Nell\'angolo: è più protetto','È uguale ovunque'],'Esatto. Nell\'angolo ne controlla solo 2. Si dice: «Cavallo sul bordo, Cavallo balordo».')]},
 {id:'pedone',n:'Il Pedone',i:'chess-pawn',k:'fin',s:[
  say('Il **Pedone** avanza di una casa. Dalla posizione di partenza può farne due. Non torna mai indietro.','4k3/8/8/8/8/8/4P3/4K3 w - - 0 1','e2e3 e2e4'),
  go('Il Pedone però **cattura in diagonale**. Cattura il Cavallo.','4k3/8/8/3np3/4P3/8/8/4K3 w - - 0 1','exd5','Il pedone in e4 mangia in avanti di lato, non dritto.','Perfetto: un pedone per un Cavallo è un affare.'),
  go('Se arriva in fondo, il Pedone **promuove**: diventa il pezzo che vuoi. Di solito una Donna.','8/P7/8/8/8/2k5/8/6K1 w - - 0 1','a8=Q','Porta il pedone sull\'ultima traversa e scegli la Donna.','Un umile pedone è diventato Regina. È la magia dei finali.'),
  quiz('Un pedone ha un pezzo nemico proprio davanti. Che cosa può fare?',['È bloccato','Lo cattura','Lo salta'],'Giusto: dritto si cammina, in diagonale si cattura.')]},
 {id:'matto',n:'Scacco, matto, stallo',i:'crown',k:'tat',s:[
  say('**Scacco** vuol dire: il Re è attaccato. Bisogna rimediare subito in uno di tre modi: **scappare**, **parare** mettendo un pezzo in mezzo, **catturare** chi attacca.','4k3/8/8/8/8/8/8/4R1K1 b - - 0 1','e1e8:r','e8:r'),
  say('**Scacco matto**: il Re è attaccato e non c\'è rimedio. Partita finita.','R5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1','a8g8:r','g8:r f8:r h8:r'),
  go('Ora tocca a te: dai scacco matto in una mossa.','6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1','Ra8#','Il Re nero è chiuso dai suoi stessi pedoni. Chi può arrivare in ottava traversa?','Matto! Si chiama «matto del corridoio».'),
  quiz('Tocca al Nero. Il Re non è sotto scacco, ma non ha mosse. Che cosa succede?',['Stallo: è patta','Scacco matto','Il Nero salta il turno'],'Esatto: **stallo**, patta. Attenzione quando stai stravincendo!','7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'),
  drill('mateIn1',4)]},
 {id:'speciali',n:'Arrocco ed en passant',i:'castle',k:'ape',s:[
  say('L\'**arrocco** è l\'unica mossa in cui si muovono due pezzi: il Re fa due passi verso la Torre, che gli salta accanto. Porta il Re al sicuro.','r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4','e1g1 h1f1:b'),
  go('Arrocca: muovi il Re di due case verso la Torre.','r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4','O-O','Tocca il Re in e1, poi g1.','Re al sicuro e Torre in gioco: due lavori in una mossa.',{strict:1}),
  quiz('Quando NON puoi arroccare?',['Se il Re è sotto scacco o attraversa una casa attaccata','Se hai perso un pedone','Dopo la decima mossa'],'Giusto. E nemmeno se Re o quella Torre si sono già mossi.'),
  go('**En passant**: se un pedone nemico fa due passi e si affianca al tuo, puoi catturarlo come se ne avesse fatto uno. Solo subito! Il Nero ha appena giocato d7-d5.','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','exd6','Cattura in diagonale sulla casa d6, anche se è vuota.','È la mossa più strana degli scacchi, e ora la conosci.',{strict:1})]},
 {id:'valore',n:'Quanto valgono i pezzi',i:'coins',k:'str',s:[
  say('Un metro per i cambi: Pedone **1**, Cavallo **3**, Alfiere **3**, Torre **5**, Donna **9**. Il Re non ha prezzo.',S),
  quiz('Puoi dare un Alfiere per prendere una Torre. Conviene?',['Sì: dai 3 e prendi 5','No, è uguale','No, l\'Alfiere vale di più'],'Esatto. Si chiama «guadagnare la qualità».'),
  go('Che cosa conviene catturare?','4k3/8/8/1p5r/8/3B4/8/3QK3 w - - 0 1','Qxh5+','La Donna vede lontano in diagonale.','La Torre, gratis. Prima di muovere chiediti sempre: **c\'è qualcosa in presa?**'),
  drill('hangingPiece',4)]}
]},
{id:'r2',name:'Bosco delle Forchette',sub:'Le prime tattiche',elo:[600,900],band:[600,1050],icon:'forest',boss:'volpe',L:[
 {id:'presa',n:'Pezzi in presa',i:'eye-target',k:'tat',s:[
  say('Sotto i 1000 punti quasi tutte le partite si decidono così: qualcuno lascia un pezzo **indifeso**. Prima di ogni mossa fai due domande: **che cosa minaccia l\'avversario? Che cosa è indifeso?**','r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3','f3e5:r c6e5:b','e5:g'),
  quiz('Se il Cavallo bianco cattura il pedone e5, guadagna?',['No: il Cavallo c6 lo difende','Sì, è un pedone gratis'],'Giusto: daresti 3 per 1.','r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3','f3e5:r'),
  drill('hangingPiece',6)]},
 {id:'conta',n:'Contare attacchi e difese',i:'abacus',k:'cal',s:[
  say('Una casa è contesa? **Conta**: quanti pezzi attaccano, quanti difendono. Per guadagnare servono più attaccanti che difensori, e conviene catturare con il pezzo **meno prezioso**.','3r2k1/5ppp/2p5/3p4/8/8/3R1PPP/3R2K1 w - - 0 1','d2d5 c6d5:r d8d5:r','d5:g'),
  quiz('Due Torri attaccano d5. La difendono un pedone e una Torre. Catturare conviene?',['No: perdo una Torre per un pedone','Sì: siamo due contro due'],'Esatto. Il pedone riprende per primo e la Torre bianca vale 5.','3r2k1/5ppp/2p5/3p4/8/8/3R1PPP/3R2K1 w - - 0 1','d2d5'),
  go('Qui invece il conto torna. Guadagna un pedone.','3r2k1/5ppp/8/3p4/8/2N5/3R1PPP/6K1 w - - 0 1','Nxd5','Attaccano in due, difende uno. Con chi catturi?','Si comincia dal pezzo più leggero. Ora d5 è tua.',{alt:['Rxd5']}),
  drill('capturingDefender',3)]},
 {id:'apertura1',n:'Tre regole d\'apertura',i:'open-gate',k:'ape',s:[
  say('In apertura non servono mosse a memoria. Bastano tre regole: **1. occupa il centro**, **2. sviluppa Cavalli e Alfieri**, **3. arrocca presto**.',S,'','e4:g d4:g e5:g d5:g'),
  go('Prima mossa: un pedone al centro.',S,'e4','Il pedone di Re, due passi.','Centro occupato, e si aprono Donna e Alfiere.',{alt:['d4']}),
  go('Il Nero risponde e5. Sviluppa un Cavallo attaccando qualcosa.','rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Nf3','Cavallo verso il centro, con attacco a e5.','Sviluppo con minaccia: guadagni tempo.',{strict:1}),
  quiz('Quale di queste è un errore tipico in apertura?',['Portare fuori la Donna alla seconda mossa','Arroccare alla quinta mossa','Sviluppare un Cavallo in f3'],'Giusto: la Donna fuori troppo presto viene inseguita dai pezzi piccoli, che intanto si sviluppano.'),
  drill('opening',3)]},
 {id:'forchetta',n:'La forchetta',i:'crossed-swords',k:'tat',s:[
  say('**Forchetta**: un pezzo ne attacca due insieme. L\'avversario ne salva uno solo. Il Cavallo è il campione della specialità.','r3k3/2N2ppp/8/8/8/8/5PPP/6K1 b - - 0 1','c7e8:r c7a8:r'),
  go('Trova la forchetta di Cavallo e raccogli il premio.','r3k3/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1','Nc7+ Kd7 Nxa8','Cerca una casa da cui il Cavallo colpisce Re e Torre.','Scacco e Torre. Il Re deve muoversi, la Torre cade.'),
  go('Anche un pedone sa farla.','4k3/8/2r1n3/8/3P4/6P1/5P1K/8 w - - 0 1','d5','Spingi in mezzo ai due pezzi.','Un pedone che ne attacca due: chiunque scappi, ci guadagni.'),
  drill('fork',6)]},
 {id:'inchiodatura',n:'L\'inchiodatura',i:'nails',k:'tat',s:[
  say('**Inchiodatura**: un pezzo non può muoversi perché dietro ce n\'è uno più importante. Se dietro c\'è il Re, muoversi è proprio vietato.','4k3/8/8/4n3/8/8/8/4R1K1 b - - 0 1','e1e8:r','e5:r'),
  go('Inchioda il Cavallo, poi attaccalo di nuovo.','4k3/3p4/8/4n3/8/8/5P2/R5K1 w - - 0 1','Re1 d6 f4','Metti la Torre sulla stessa colonna di Cavallo e Re. Poi usa il pedone.','Regola d\'oro: **attacca ancora** il pezzo inchiodato.'),
  drill('pin',6)]},
 {id:'infilata',n:'L\'infilata',i:'spears',k:'tat',s:[
  say('L\'**infilata** è l\'inchiodatura al contrario: davanti c\'è il pezzo più prezioso. Quando si sposta, prendi quello dietro.','4q3/8/8/4k3/8/8/8/4R1K1 b - - 0 1','e1e5:r e5e8:r'),
  go('Infila Re e Donna.','4q3/8/8/4k3/8/8/8/R5K1 w - - 0 1','Re1+ Kd6 Rxe8','Re e Donna sono sulla stessa colonna.','Il Re si sposta e la Donna resta scoperta.'),
  drill('skewer',5)]},
 {id:'barbiere',n:'Il matto del barbiere',i:'razor',k:'ape',s:[
  say('La trappola più famosa: Donna e Alfiere puntano su **f7**, il punto più debole, perché lo difende solo il Re.','r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3','h5f7:r c4f7:r','f7:r'),
  go('Il Nero ha sbagliato. Puniscilo.','r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4','Qxf7#','Chi può catturare in f7 con protezione?','Matto in 4 mosse. Ora impariamo a non subirlo.'),
  go('Tu sei il Nero: difenditi.','r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3','g6','Scaccia la Donna, oppure proteggi f7 (e guarda anche e5).','Bene. La Donna bianca ora perde tempo e tu ti sviluppi.',{alt:['Qe7','Qf6']}),
  drill('attackingF2F7',4)]},
 {id:'duetorri',n:'Matto con due Torri',i:'ladder',k:'fin',s:[
  say('La **scala**: una Torre chiude una traversa, l\'altra dà scacco su quella dopo. Si alternano fino al bordo. Se il Re si avvicina a una Torre, portala lontano sulla stessa traversa.','8/8/8/4k3/R7/1R6/8/6K1 b - - 0 1','a4h4 b3h3','e5:r'),
  play('Dai matto in meno di 20 mosse.','8/8/8/4k3/8/8/R7/1R4K1 w - - 0 1','mate',20)]},
 {id:'mattodonna',n:'Matto con la Donna',i:'queen-crown',k:'fin',s:[
  say('Donna e Re contro Re. Metodo: metti la Donna a **distanza di Cavallo** dal Re nemico e copia i suoi passi. Finirà sul bordo. Poi avvicina il tuo Re e dai matto.','8/8/8/4k3/2Q5/8/8/4K3 b - - 0 1','','c4:g e5:r'),
  say('Attenzione allo **stallo**: quando il Re è nell\'angolo, lasciagli sempre una casa finché non sei pronto.','k7/2Q5/8/8/8/8/8/4K3 b - - 0 1','','a8:r'),
  play('Dai matto in meno di 30 mosse. Occhio allo stallo.','8/8/8/4k3/8/8/8/3QK3 w - - 0 1','mate',30)]}
]},
{id:'r3',name:'Passo del Corridoio',sub:'Combinare le idee',elo:[900,1200],band:[950,1300],icon:'mountain-road',boss:'capra',L:[
 {id:'scoperta',n:'L\'attacco di scoperta',i:'unlocking',k:'tat',s:[
  say('Muovi un pezzo e **dietro si apre** la linea di un altro. Due minacce con una mossa.','q3k3/8/8/8/4B3/8/8/4R1K1 w - - 0 1','e4a8 e1e8:r'),
  go('La Torre guarda il Re, ma l\'Alfiere è in mezzo. Dove lo mandi?','q3k3/8/8/8/4B3/8/8/4R1K1 w - - 0 1','Bxa8+','L\'Alfiere si sposta con scacco di scoperta: può prendersi qualunque cosa.','Il Nero deve parare lo scacco e la Donna è già tua.'),
  drill('discoveredAttack',6)]},
 {id:'doppio',n:'Lo scacco doppio',i:'double-shot',k:'tat',s:[
  say('Nello **scacco doppio** due pezzi danno scacco insieme. Non si può parare né catturare entrambi: **il Re deve muoversi**. È la mossa più forzante che esista.','rnbk1b1r/pp3ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR b - - 1 10','g5d8:r d1d8:r','d8:r'),
  go('Réti contro Tartakower, Vienna 1910. Matto in 3 con un sacrificio memorabile.','rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Qd8+ Kxd8 Bg5+ Kc7 Bd8#','Attira il Re in d8, poi scacco doppio.','Una delle miniature più belle della storia.'),
  drill('doubleCheck',4)]},
 {id:'corridoio',n:'Il matto del corridoio',i:'dungeon-gate',k:'tat',s:[
  say('Dopo l\'arrocco i tre pedoni proteggono il Re ma possono anche **murarlo**. Se nessuno difende l\'ultima traversa, una Torre basta.','3R2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1','d8g8:r','f7:r g7:r h7:r'),
  quiz('Come ci si difende in anticipo?',['Aprendo una casa al Re, per esempio con h3','Avanzando tutti i pedoni','Togliendo la Torre dall\'ultima traversa'],'Si chiama «dare aria» al Re. Una mossa che salva partite.'),
  drill('backRankMate',6)]},
 {id:'difensore',n:'Eliminare il difensore',i:'broken-shield',k:'tat',s:[
  say('Un pezzo è difeso? Chiediti **da chi**. Poi cattura, scaccia o distrai quel difensore.','6k1/5ppp/5n2/3n2B1/8/8/5PPP/3R2K1 w - - 0 1','f6d5:b g5f6','f6:r d5:g'),
  go('Il Cavallo f6 regge il Cavallo d5. Togli il sostegno.','6k1/5ppp/5n2/3n2B1/8/8/5PPP/3R2K1 w - - 0 1','Bxf6 gxf6 Rxd5','Cattura il difensore, poi il pezzo rimasto solo.','Hai guadagnato un pezzo intero.'),
  drill('capturingDefender',6)]},
 {id:'matto2',n:'Matto in due',i:'brain',k:'cal',s:[
  say('Per calcolare parti dalle mosse **forzanti**, in quest\'ordine: **scacchi, catture, minacce**. L\'avversario ha poche risposte, quindi vedi più lontano.','6k1/8/8/8/8/8/R7/1R4K1 w - - 0 1','a2a7'),
  go('Matto in due: la prima mossa non è uno scacco.','6k1/8/8/8/8/8/R7/1R4K1 w - - 0 1','Ra7 Kf8 Rb8#','Prima chiudi la settima traversa.','Una mossa silenziosa, e il Re non ha più scampo.',{alt:['Rb7']}),
  drill('mateIn2',7)]},
 {id:'opposizione',n:'L\'opposizione',i:'crossed-air-flows',k:'fin',s:[
  say('Finale di Re e pedone. Quando i Re si guardano con una casa in mezzo, **chi deve muovere** cede il passo. L\'altro «ha l\'opposizione».','8/8/4k3/8/4K3/8/4P3/8 w - - 0 1','','e4:g e6:r e5:b'),
  go('Vinci solo se prendi tu l\'opposizione. Hai una mossa di riserva.','8/8/4k3/8/4K3/8/4P3/8 w - - 0 1','e3','Muovi il pedone, non il Re: passerai il turno al Nero.','Ora è il Nero a dover cedere il passo.',{strict:1}),
  go('Ora difendi tu, col Nero. Una sola mossa pareggia.','8/4k3/4P3/4K3/8/8/8/8 b - - 0 1','Ke8','Indietreggia **dritto**, così potrai opporti da entrambi i lati.','Se il Re bianco va in d6, tu giochi Rd8. Se va in f6, Rf8. Patta!',{strict:1}),
  play('Metti in pratica: promuovi il pedone.','8/8/4k3/8/4K3/8/4P3/8 w - - 0 1','promote',30),
  drill('pawnEndgame',3)]},
 {id:'quadrato',n:'La regola del quadrato',i:'square',k:'fin',s:[
  say('Il Re raggiunge il pedone? Disegna un **quadrato** dal pedone alla casa di promozione. Se il Re nemico entra nel quadrato, lo prende. Se no, corri!','8/8/8/P6k/8/8/8/K7 w - - 0 1','a5d5:b d5d8:b d8a8:b a8a5:b'),
  go('Il Re nero è fuori dal quadrato. Che cosa fai?','8/8/8/P6k/8/8/8/K7 w - - 0 1','a6','Non serve il tuo Re.','Nessuno lo ferma più: contare è più veloce che calcolare.'),
  drill('advancedPawn',4)]},
 {id:'italiana',n:'La Partita Italiana',i:'pisa-tower',k:'ape',s:[
  say('Un\'apertura antica e naturale, perfetta per imparare: **1.e4 e5 2.Cf3 Cc6 3.Ac4**. L\'Alfiere guarda f7 e sei pronto ad arroccare.','r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3','c4f7'),
  go('Gioca le prime mosse dell\'Italiana.',S,'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3','Centro, Cavallo, Alfiere. Poi c3 prepara la spinta in d4 e d3 regge e4.','Questa è l\'impostazione «Giuoco Piano». Ora arrocca e gioca con calma.',{book:1}),
  quiz('A che cosa serve il pedone in c3?',['A preparare la spinta d4','A difendere b4','A liberare la Donna in c2 e basta'],'Sì: conquistare il centro con due pedoni.','r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5','c3d4'),
  drill('opening',4)]},
 {id:'mattotorre',n:'Matto con una Torre',i:'chess-rook',k:'fin',s:[
  say('Torre e Re contro Re. La Torre costruisce un **recinto**, il Re aiuta a stringerlo. Quando i Re sono faccia a faccia, lo scacco di Torre spinge indietro il nemico.','8/8/4k3/8/4K3/8/8/R7 w - - 0 1','a1a5'),
  play('Dai matto in meno di 35 mosse. Con calma: il recinto non deve mai aprirsi.','8/8/8/3k4/8/8/8/R3K3 w - - 0 1','mate',35)]}
]},
{id:'r4',name:'Città delle Torri',sub:'Piani e finali',elo:[1200,1500],band:[1250,1600],icon:'medieval-gate',boss:'torrione',L:[
 {id:'deviazione',n:'La deviazione',i:'divert',k:'tat',s:[
  say('Un difensore ha un compito vitale? **Costringilo ad andarsene**. Il sacrificio conta poco se dopo c\'è il matto.','3q2k1/5ppp/8/8/Q7/8/5PPP/4R1K1 w - - 0 1','e1e8 a4e8'),
  go('Solo la Donna nera difende l\'ultima traversa.','3q2k1/5ppp/8/8/Q7/8/5PPP/4R1K1 w - - 0 1','Re8+ Qxe8 Qxe8#','Offri la Torre su una casa controllata anche dalla Donna.','La Donna deve catturare, e tu dai matto.',{alt:['Qe8+']}),
  drill('deflection',6)]},
 {id:'attrazione',n:'L\'attrazione e il matto affogato',i:'magnet',k:'tat',s:[
  say('L\'**attrazione** trascina un pezzo su una casa sbagliata. Il caso più bello è il **matto affogato**: il Re soffocato dai propri pezzi e un Cavallo che dà matto.','6rk/5Npp/8/8/8/8/5PPP/6K1 b - - 0 1','f7h8:r','g8:b g7:b h7:b'),
  go('Matto in due, con sacrificio di Donna.','5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Qg8+ Rxg8 Nf7#','Obbliga la Torre a murare il suo Re.','Un classico descritto già nel Quattrocento.'),
  drill('smotheredMate',3),drill('attraction',4)]},
 {id:'lucena',n:'Il ponte di Lucena',i:'stone-bridge',k:'fin',s:[
  say('Il finale di Torre più importante. Il tuo Re è davanti al pedone, in settima, ma non può uscire senza prendere scacchi. Soluzione: **costruire un ponte** con la Torre in quarta traversa.','3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1','e1e4'),
  go('Prepara il ponte.','3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1','Re4','La Torre va in quarta traversa, per poi parare gli scacchi.','Quando il Re esce e arrivano gli scacchi, la Torre si mette in mezzo.'),
  play('Ora concludi: promuovi il pedone.','3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1','promote',25),
  drill('rookEndgame',3)]},
 {id:'philidor',n:'La difesa di Philidor',i:'checked-shield',k:'dif',s:[
  say('Hai un pedone in meno in un finale di Torre? Spesso è patta. **Philidor**: Re davanti al pedone e Torre in **sesta traversa**, a sbarrare il passo al Re nemico.','4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1','h6a6:b','e8:g'),
  go('Il Bianco ha spinto il pedone: il suo Re non ha più riparo. Dove va la Torre?','4k3/R7/4P1r1/3K4/8/8/8/8 b - - 0 1','Rg1','Lontano, dietro: servono scacchi alle spalle.','Scacchi da dietro all\'infinito: patta.',{alt:['Rg2','Rg3']}),
  drill('defensiveMove',5)]},
 {id:'pedoni',n:'Struttura pedonale',i:'brick-wall',k:'str',s:[
  say('I pedoni non tornano indietro, quindi le debolezze restano. **Isolato**: nessun pedone amico accanto. **Doppiato**: due sulla stessa colonna. **Passato**: nessun nemico può fermarlo.','4k3/pp3ppp/8/3P4/8/8/PP3PPP/4K3 w - - 0 1','d5d8','d5:g'),
  quiz('Come si gioca contro un pedone isolato?',['Bloccandolo con un pezzo davanti, poi attaccandolo','Cambiando i pedoni vicini','Ignorandolo'],'Esatto. Il blocco ideale è un Cavallo proprio davanti.','4k3/pp3ppp/4p3/3n4/3P4/8/PP3PPP/4K3 b - - 0 1'),
  quiz('Hai un pedone passato. Nei finali, dove va la tua Torre?',['Dietro al pedone','Davanti al pedone','Di fianco'],'La regola di Tarrasch: dietro. Più il pedone avanza, più la Torre ha spazio.','6k1/5ppp/8/P7/8/8/5PPP/R5K1 w - - 0 1'),
  drill('advancedPawn',5)]},
 {id:'colonne',n:'Colonne aperte e settima',i:'greek-temple',k:'str',s:[
  say('Le Torri vivono sulle **colonne aperte**, senza pedoni. L\'obiettivo è entrare in **settima traversa**, dove mangiano i pedoni dal lato e imprigionano il Re.','2r3k1/pR3ppp/8/8/8/8/P4PPP/6K1 w - - 0 1','b7a7 b7f7','b7:g'),
  quiz('Due Torri sulla stessa colonna aperta: perché?',['Per dominare la colonna ed entrare in settima','Per proteggersi a vicenda e basta','Per arroccare'],'Si chiama «raddoppiare le Torri».'),
  drill('rookEndgame',5)]},
 {id:'gambetto',n:'Il Gambetto di Donna',i:'chess-queen',k:'ape',s:[
  say('**1.d4 d5 2.c4**: offri un pedone laterale per indebolire il centro nero. Non è un vero sacrificio: il pedone si riprende quasi sempre.','rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2','c4d5'),
  go('Gioca la variante principale contro il Gambetto rifiutato.',S,'d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3','Centro, pressione, Cavallo in c3, inchiodatura in g5, poi e3.','Un\'impostazione solida che ti servirà per anni.',{book:1}),
  quiz('Il Nero cattura in c4 e cerca di tenere il pedone con b5. Come reagisci?',['Lo attacco subito con a4','Lascio perdere','Gioco h4'],'Giusto: a4 sgretola la catena.','rnbqkbnr/p1p1pppp/8/1p6/2pP4/4P3/PP3PPP/RNBQKBNR w KQkq - 0 4','a2a4'),
  drill('opening',4)]},
 {id:'attacco',n:'Attaccare il Re',i:'siege-tower',k:'cal',s:[
  say('Un attacco riesce se porti **più pezzi di quanti ne abbia il difensore**. Tre passi: apri linee, porta gli attaccanti, elimina il difensore chiave.','r1bq1rk1/ppp2ppp/2n1pn2/3p4/1b1P4/2NBPN2/PPP2PPP/R1BQK2R w KQ - 0 7','d3h7'),
  quiz('I Re sono arroccati su lati opposti. Che cosa fai di solito?',['Lancio i pedoni contro il suo Re','Sposto il mio Re al centro','Cambio subito le Donne'],'Esatto, ed è una corsa: conta chi arriva primo.'),
  drill('kingsideAttack',6)]},
 {id:'intrappolato',n:'Pezzi in trappola',i:'wolf-trap',k:'tat',s:[
  say('Un pezzo senza case di fuga si vince anche senza forchette. Guarda soprattutto gli Alfieri golosi e le Donne avventuriere.','2k5/Bpp2ppp/8/8/8/8/5PPP/6K1 b - - 0 1','b7b6','a7:r'),
  go('L\'Alfiere bianco ha mangiato in a7. Chiudi la porta.','2k5/Bpp2ppp/8/8/8/8/5PPP/6K1 b - - 0 1','b6','Una spinta di pedone gli toglie la via d\'uscita.','Ora il Re va in b7 e l\'Alfiere è perso.'),
  drill('trappedPiece',6)]}
]},
{id:'r5',name:'Cittadella degli Alfieri',sub:'Il gioco posizionale',elo:[1500,1800],band:[1550,1900],icon:'elven-castle',boss:'badessa',L:[
 {id:'greco',n:'Il sacrificio greco',i:'greek-temple',k:'cal',s:[
  say('**Axh7+** è lo schema d\'attacco più famoso. Servono: Alfiere in d3, Cavallo pronto per g5, Donna pronta per h5, e nessun difensore nero in f6.','r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 8','d3h7 f3g5 d1h5'),
  go('Esegui la combinazione.','r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 8','Bxh7+ Kxh7 Ng5+ Kg8 Qh5','Alfiere, Cavallo, Donna: in quest\'ordine.','La minaccia in h7 decide.'),
  drill('sacrifice',6)]},
 {id:'intermezzo',n:'La mossa intermedia',i:'hourglass',k:'cal',s:[
  say('**Zwischenzug**: invece di riprendere subito, infili una minaccia più grande. Prima di ricatturare per riflesso chiediti: **ho di meglio?**','r3k2r/pp3ppp/2p5/8/8/2P5/PP3PPP/R3K2R w KQkq - 0 1'),
  quiz('Quali mosse funzionano meglio come intermezzo?',['Scacchi e minacce alla Donna','Spinte di pedone laterali','Mosse di Re'],'Giusto: devono obbligare a rispondere.'),
  drill('intermezzo',7)]},
 {id:'interferenza',n:'Interferenza e sgombero',i:'breaking-chain',k:'cal',s:[
  say('**Interferenza**: metti un pezzo in mezzo a una linea di difesa. **Sgombero**: togli un tuo pezzo che occupa la casa o la linea che serve a un altro.','3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1','d1d8'),
  drill('interference',4),drill('clearance',4)]},
 {id:'avamposto',n:'Case deboli e avamposti',i:'watchtower',k:'str',s:[
  say('Una casa che i pedoni nemici non possono più controllare è un **avamposto**. Un Cavallo lì, sostenuto da un pedone, vale quasi una Torre.','r4rk1/pp3p1p/3p2p1/3N4/4P3/8/PP3PPP/R4RK1 w - - 0 1','','d5:g'),
  quiz('Il Nero ha giocato c5 ed e5. Quale casa ha indebolito per sempre?',['d5','e6','b6'],'Sì: nessun pedone nero può più difenderla.','r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 4'),
  quiz('Il tuo Alfiere è chiuso dietro ai tuoi pedoni dello stesso colore. Come lo chiamiamo?',['Alfiere cattivo','Alfiere passato','Alfiere inchiodato'],'Rimedio: cambialo, oppure portalo fuori dalla catena.'),
  drill('quietMove',5)]},
 {id:'coloriopposti',n:'Alfieri di colore contrario',i:'yin-yang',k:'fin',s:[
  say('Se ognuno ha un solo Alfiere e viaggiano su **colori diversi**, i finali tendono alla patta, anche con uno o due pedoni in più. In attacco invece favoriscono chi attacca: il difensore non può contrastare quel colore.','8/8/4k3/3b4/3P4/4K3/3B4/8 w - - 0 1','','d5:b d2:g'),
  quiz('Hai un pedone in meno. Quale cambio cerchi?',['Quello che lascia Alfieri di colore contrario','Quello di tutti gli Alfieri','Quello dei tuoi pedoni sani'],'Esatto: è una scialuppa di salvataggio.'),
  drill('bishopEndgame',6)]},
 {id:'siciliana',n:'La Difesa Siciliana',i:'smoking-volcano',k:'ape',s:[
  say('**1.e4 c5**: la risposta più combattiva a e4. Il Nero lotta per d4 senza simmetria. Il Bianco ha più sviluppo, il Nero un pedone centrale in più.','rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','c5d4'),
  go('Gioca la Siciliana aperta col Bianco.',S,'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3','Cavallo, poi rompi il centro con d4 e riprendi.','Da qui nascono Najdorf, Dragone e Classica.',{book:1}),
  quiz('Su quale colonna preme di solito il Nero nella Siciliana?',['La colonna c, semiaperta','La colonna h','La colonna e'],'Sì: Torre in c8 e pressione su c2 e c3.','rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5'),
  drill('opening',5)]},
 {id:'profilassi',n:'La profilassi',i:'crystal-ball',k:'dif',s:[
  say('Nimzowitsch la mise al centro del gioco: prima di seguire il tuo piano, chiediti **che cosa vuole l\'avversario** e impediscilo. Spesso una mossa modesta vale più di un attacco.','r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 b - - 0 7','','h3:g'),
  quiz('Perché in molte aperture si gioca h3?',['Per impedire l\'inchiodatura in g4','Per attaccare il Re','Per liberare la Torre'],'Profilassi pura. Ma solo se la minaccia è reale: non sprecare tempi.'),
  drill('defensiveMove',6)]},
 {id:'cavallofin',n:'Finali di Cavallo',i:'horse-head',k:'fin',s:[
  say('Botvinnik diceva che i finali di Cavallo sono simili a quelli di pedoni: un pedone passato **lontano** è fortissimo, perché il Cavallo è lento da un lato all\'altro.','8/5k2/8/P5n1/8/3N4/5K2/8 w - - 0 1','a5a8'),
  drill('knightEndgame',7)]}
]},
{id:'r6',name:'Torre della Regina',sub:'Calcolo e precisione',elo:[1800,2200],band:[1850,2250],icon:'white-tower',boss:'regina',L:[
 {id:'zugzwang',n:'Lo zugzwang',i:'locked-chest',k:'fin',s:[
  say('**Zugzwang**: qualsiasi mossa peggiora la posizione. Se solo si potesse passare il turno!','8/8/8/3pK3/2kP4/8/8/8 w - - 0 1','','d4:g d5:r'),
  quiz('Posizione detta «trébuchet». Chi vince?',['Chi NON deve muovere','Sempre il Bianco','È sempre patta'],'Zugzwang reciproco: chi muove abbandona il proprio pedone.','8/8/8/3pK3/2kP4/8/8/8 w - - 0 1'),
  drill('zugzwang',7)]},
 {id:'quieta',n:'La mossa quieta',i:'feather',k:'cal',s:[
  say('La mossa più difficile da vedere non è uno scacco né una cattura. È quella **tranquilla** che crea una minaccia imparabile. Quando gli scacchi finiscono, chiediti: posso togliere una casa di fuga?','6k1/8/8/8/8/8/R7/1R4K1 w - - 0 1','a2a7'),
  drill('quietMove',8)]},
 {id:'candidate',n:'Le mosse candidate',i:'choice',k:'cal',s:[
  say('Metodo reso celebre da Kotov: **1.** elenca 2-4 mosse candidate, **2.** analizzale una alla volta, **3.** cerca la risposta migliore dell\'avversario, non quella che speri, **4.** decidi. Se una linea è lunga, alla fine valuta: materiale, Re, attività.',S),
  quiz('Hai trovato una buona mossa. Che cosa fai?',['Ne cerco una migliore','La gioco subito','Offro patta'],'Consiglio attribuito a molti maestri, e sempre valido.'),
  drill('mateIn3',5),drill('sacrifice',4)]},
 {id:'qualita',n:'Il sacrificio di qualità',i:'scales',k:'str',s:[
  say('Dare Torre per Alfiere o Cavallo può valere oro se ottieni: una casa dominante, il Re nemico esposto o pedoni rovinati. Petrosian ne fece un\'arte.','2r3k1/pp3ppp/3p4/8/8/2N5/PPP2PPP/2KR4 b - - 0 1','c8c3','c3:r'),
  quiz('Nella Siciliana, il tipico Txc3 mira a...',['Rovinare i pedoni davanti al Re e indebolire e4','Promuovere un pedone','Arroccare'],'Sì: struttura distrutta in cambio di 2 punti di materiale.'),
  drill('exposedKing',7)]},
 {id:'minoranza',n:'L\'attacco di minoranza',i:'three-friends',k:'str',s:[
  say('Con **due pedoni contro tre** puoi attaccare lo stesso. Avanzi b4-b5, cambi in c6 e lasci al Nero un pedone debole da assediare. Nasce dalla variante di cambio del Gambetto di Donna.','r4rk1/pp3ppp/2p2n2/3p4/1P1P4/2N1P3/P4PPP/1R3RK1 w - - 0 1','b4b5 b5c6'),
  go('Inizia la rottura.','r4rk1/pp3ppp/2p2n2/3p4/1P1P4/2N1P3/P4PPP/1R3RK1 w - - 0 1','b5','Il pedone b è l\'ariete.','Il pedone c6 diventerà un bersaglio per tutta la partita.'),
  quiz('Qual è l\'obiettivo vero?',['Creare una debolezza fissa in c6','Dare matto','Promuovere il pedone b'],'Esatto. Poi Torri sulla colonna c.'),
  drill('queenEndgame',4)]},
 {id:'raggix',n:'Raggi X',i:'laser-warning',k:'cal',s:[
  say('Un pezzo di linea agisce anche **attraverso** un altro pezzo. Una Torre dietro la Donna nemica, o due pezzi in batteria, difendono e attaccano da lontano.','3r2k1/5ppp/8/8/3q4/8/3R1PPP/3R2K1 w - - 0 1','d1d8 d2d4'),
  drill('xRayAttack',7)]},
 {id:'difesa',n:'Difendersi quando si sta male',i:'bordered-shield',k:'dif',s:[
  say('I forti giocatori salvano posizioni brutte. Regole: **cambia i pezzi** se sei attaccato, e i pedoni se hai meno materiale, **attiva il Re** in finale, cerca **fortezze** e **scacchi perpetui**, e poni un problema a ogni mossa.','8/8/8/8/8/8/8/8 w - - 0 1'),
  quiz('Il Bianco ha Alfiere e pedone h. L\'Alfiere non controlla h8. Chi vince?',['È patta','Vince il Bianco','Vince il Nero'],'«Alfiere sbagliato»: il Re nero resta nell\'angolo e non si può scacciare. Mezzo punto salvato!','7k/8/6KP/8/8/3B4/8/8 b - - 0 1'),
  drill('defensiveMove',7)]},
 {id:'opera',n:'Partita: l\'Opera',i:'theater-curtains',k:'str',s:[
  say('Parigi, 1858. **Paul Morphy** gioca in un palco dell\'Opera contro il duca di Brunswick e il conte Isouard. Ogni mossa sviluppa un pezzo con minaccia. Indovina le mosse chiave.',S),
  {t:'game',pgn:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',side:'w',g:[7,10,12,13,16,17],c:{7:'Doppio attacco su f7 e b7. Tutto con sviluppo.',10:'Morphy sacrifica: il Re nero è ancora al centro.',12:'Arrocco lungo: la Torre entra con pressione su d7.',13:'Elimina il difensore.',16:'Il sacrificio di Donna che ha fatto storia.',17:'Matto, con tutti i pezzi rimasti in gioco.'}}]}
]},
{id:'r7',name:'Sala dei Maestri',sub:'Oltre i 2200',elo:[2200,3000],band:[2150,3000],icon:'throne-king',boss:'imperatore',L:[
 {id:'triangolo',n:'La triangolazione',i:'triangle-target',k:'fin',s:[
  say('A volte vuoi la stessa posizione, ma con la mossa all\'avversario. Il tuo Re fa un **triangolo** in tre mosse mentre l\'altro può solo farne due.','8/2k5/p1P5/P1K5/8/8/8/8 w - - 0 1','c5d5 d5d4:b d4c4:b c4d5:b'),
  go('Perdi un tempo e vinci.','8/2k5/p1P5/P1K5/8/8/8/8 w - - 0 1','Kd5 Kc8 Kd4 Kd8 Kc4 Kc8 Kd5','Rd5, poi indietro in quarta traversa, e di nuovo in d5.','Stessa posizione, ma ora tocca al Nero.',{eq:1}),
  play('Concludi: promuovi.','2k5/8/p1P5/P2K4/8/8/8/8 b - - 0 1','promote',30,'w'),
  drill('pawnEndgame',5)]},
 {id:'fortezza',n:'Le fortezze',i:'stone-tower',k:'dif',s:[
  say('Una **fortezza** è una posizione inferiore ma impenetrabile. Se il nemico non ha modo di progredire, il materiale non conta. Attenzione: i motori spesso danno un vantaggio che in realtà non esiste.','7k/8/6KP/8/8/3B4/8/8 b - - 0 1'),
  drill('defensiveMove',5),drill('queenEndgame',5)]},
 {id:'iniziativa',n:'L\'iniziativa',i:'running-ninja',k:'str',s:[
  say('Ha l\'**iniziativa** chi pone le domande. È un vantaggio che evapora: va trasformato in qualcosa di stabile (materiale, struttura, un finale migliore) prima che l\'avversario si organizzi.',S),
  quiz('Hai iniziativa ma un pedone in meno. Quale cambio eviti?',['Quello delle Donne','Quello di un pedone laterale','Nessuno'],'Di solito sì: senza Donne l\'attacco si spegne e il pedone resta.'),
  drill('exposedKing',5),drill('clearance',4)]},
 {id:'immortale',n:'Partita: l\'Immortale',i:'laurel-crown',k:'cal',s:[
  say('Londra, 1851. **Anderssen** contro **Kieseritzky**. Il Bianco dà due Torri, un Alfiere e la Donna, e vince con tre pezzi leggeri.',S),
  {t:'game',pgn:'e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#',side:'w',g:[11,14,17,19,21,22,23],c:{11:'Lascia l\'Alfiere: la Donna nera sta per restare senza case.',14:'Minaccia Axf4 e la Donna è in trappola.',17:'Tutti i pezzi verso il Re.',19:'Taglia la Donna nera dalla difesa. Le Torri non servono.',21:'Comincia la caccia.',22:'La Donna, per deviare l\'ultimo difensore.',23:'Matto con Alfiere e due Cavalli.'}}]},
 {id:'sempreverde',n:'Partita: la Sempreverde',i:'pine-tree',k:'cal',s:[
  say('Berlino, 1852. **Anderssen** contro **Dufresne**, Gambetto Evans. Alla 19ª una mossa di Torre discussa da oltre un secolo e mezzo.',S),
  {t:'game',pgn:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#',side:'w',g:[4,17,19,20,21,22,24],c:{4:'Il Gambetto Evans: un pedone per il tempo.',17:'Apre le linee sul Re rimasto al centro.',19:'La mossa quieta che prepara tutto.',20:'Via al fuoco d\'artificio.',21:'La Donna attira il Re.',22:'Scacco doppio.',24:'Un finale da museo.'}}]},
 {id:'rubinstein',n:'Partita: l\'Immortale di Rubinstein',i:'polar-star',k:'str',s:[
  say('Łódź, 1907. **Rotlewi** contro **Rubinstein**. Gioca col Nero: sviluppo armonioso, poi una delle combinazioni più profonde di sempre.',S),
  {t:'game',pgn:'d4 d5 Nf3 e6 e3 c5 c4 Nc6 Nc3 Nf6 dxc5 Bxc5 a3 a6 b4 Bd6 Bb2 O-O Qd2 Qe7 Bd3 dxc4 Bxc4 b5 Bd3 Rd8 Qe2 Bb7 O-O Ne5 Nxe5 Bxe5 f4 Bc7 e4 Rac8 e5 Bb6+ Kh1 Ng4 Be4 Qh4 g3 Rxc3 gxh4 Rd2 Qxd2 Bxe4+ Qg2 Rh3',side:'b',g:[15,18,20,22,23,25],c:{15:'Semplifica e apre la diagonale.',18:'Tutti i pezzi neri sono attivi. I bianchi no.',20:'Minaccia in e3 e h2.',22:'Lascia la Donna in presa!',23:'E ora anche la Torre.',25:'Il matto in h2 è inevitabile. Il Bianco abbandonò.'}}]},
 {id:'convertire',n:'Vincere le posizioni vinte',i:'trophy-cup',k:'fin',s:[
  say('La differenza tra un forte dilettante e un maestro: **la tecnica**. Regole: elimina il controgioco prima di tutto, non avere fretta (ripetere una volta la posizione stanca chi difende), crea una **seconda debolezza** sull\'altro lato.','8/8/8/8/8/8/8/8 w - - 0 1'),
  quiz('Hai un vantaggio, ma il nemico difende bene l\'unica debolezza. Che fai?',['Ne creo una seconda, lontana dalla prima','Attacco la stessa con più pezzi','Offro patta'],'Il principio delle due debolezze: nessuno difende due lati insieme.'),
  drill('rookEndgame',5),drill('queenEndgame',4)]}
]}];
export const BOTS=[
 {id:'gelso',n:'Gelso',elo:400,i:'chicken',d:'Oste del villaggio. Muove d\'istinto e lascia pezzi in giro.'},
 {id:'spiga',n:'Spiga',elo:550,i:'sheep',d:'Pastore distratto. Vede gli scacchi, non le minacce.'},
 {id:'volpe',n:'Lucilla',elo:750,i:'fox',d:'Volpe del bosco. Adora le forchette.'},
 {id:'orso',n:'Bruno',elo:950,i:'bear-face',d:'Orso paziente. Difende bene, attacca piano.'},
 {id:'capra',n:'Stambecca',elo:1100,i:'goat',d:'Guardia del passo. Occhio all\'ultima traversa.'},
 {id:'gufo',n:'Allocco',elo:1250,i:'owl',d:'Studioso di finali. Sbaglia poco.'},
 {id:'torrione',n:'Torrione',elo:1400,i:'guarded-tower',d:'Custode della città. Solido come le sue mura.'},
 {id:'lince',n:'Lince',elo:1550,i:'lion',d:'Vede le tattiche prima di te.'},
 {id:'badessa',n:'La Badessa',elo:1700,i:'hood',d:'Gioca in silenzio e stringe la morsa.'},
 {id:'astro',n:'Astrologo',elo:1900,i:'crystal-ball',d:'Calcola come se leggesse le stelle.'},
 {id:'regina',n:'La Regina',elo:2100,i:'queen-crown',d:'Non perdona una sola imprecisione.'},
 {id:'imperatore',n:'L\'Imperatore',elo:2400,i:'throne-king',d:'L\'ultima porta. Oltre, solo i maestri.'},
 {id:'drago',n:'Il Drago',elo:2850,i:'dragon-head',d:'Livello campione del mondo.'}];
