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
{id:'r1',name:'Pawn Village',sub:'The rules, from scratch',elo:[0,600],band:[0,850],icon:'village',boss:'gelso',L:[
 {id:'torre',n:'The Rook',i:'chess-rook',k:'tat',s:[
  say('Hi, I’m **Rocco**. I’ll be your guide. The board has 64 squares: the **files** have a letter (a-h), the **ranks** a number (1-8). Every square has a name, like **e4**.','8/8/8/8/8/8/8/8 w - - 0 1','','e4:g'),
  say('This is the **rook**. It goes straight as far as it likes: up, down, right, left. It doesn’t jump over pieces.','8/8/8/8/3R4/8/8/8 w - - 0 1','d4d8 d4d1 d4a4 d4h4'),
  stars('Collect all the stars with the rook. Tap the piece, then the square.','8/8/8/8/8/8/8/R7 w - - 0 1','a6 f6 f2'),
  stars('Your own pawns block the way: take the rook around them.','8/8/8/8/P2P4/8/8/R7 w - - 0 1','d3 h3 h8'),
  quiz('Can the rook jump over another piece?',['No, it stops before it','Yes, always','Only if it’s a pawn'],'Right. The only one that jumps is the knight.')]},
 {id:'alfiere',n:'The Bishop',i:'chess-bishop',k:'tat',s:[
  say('The **bishop** moves only diagonally. So it stays on squares of the same color forever: you have two, one for each color.','8/8/8/8/3B4/8/8/8 w - - 0 1','d4h8 d4a7 d4g1 d4a1'),
  stars('Collect the stars with the bishop.','8/8/8/8/8/8/8/2B5 w - - 0 1','g5 d8 a5'),
  stars('You need a detour here: think two moves ahead.','8/8/8/8/3P4/8/8/2B5 w - - 0 1','a3 f8 h6'),
  quiz('A bishop starts on a light square. Can it reach a dark one?',['No, never','Yes, in two moves','Only by capturing'],'Exactly: that’s why having both bishops is a small treasure.')]},
 {id:'donna-re',n:'The Queen and the King',i:'chess-queen',k:'tat',s:[
  say('The **queen** is the strongest piece: she moves like a rook and a bishop combined.','8/8/8/8/3Q4/8/8/8 w - - 0 1','d4d8 d4h4 d4h8 d4a7 d4d1 d4a4 d4g1 d4a1'),
  stars('With the queen a few moves are enough.','8/8/8/8/8/8/8/3Q4 w - - 0 1','d7 h3 a3'),
  say('The **king** takes a single step, in any direction. He’s slow but the most important: lose him and you lose the game. He can never go to an attacked square.','8/8/8/8/3K4/8/8/8 w - - 0 1','d4d5 d4e5 d4e4 d4e3 d4d3 d4c3 d4c4 d4c5'),
  stars('Walk the king along, one step at a time.','8/8/8/8/8/8/8/4K3 w - - 0 1','e2 f3 g4')]},
 {id:'cavallo',n:'The Knight',i:'chess-knight',k:'tat',s:[
  say('The **knight** moves in an **L**: two squares straight and one to the side. It’s the only one that jumps over other pieces. Trick: with every move it changes square color.','8/8/8/8/3N4/8/8/8 w - - 0 1','d4e6 d4f5 d4f3 d4e2 d4c2 d4b3 d4b5 d4c6'),
  stars('Follow the trail of stars.','8/8/8/8/8/8/8/1N6 w - - 0 1','c3 d5 f6 e8'),
  stars('Two neighboring squares can be far apart for a knight!','8/8/8/8/3N4/8/8/8 w - - 0 1','d5'),
  quiz('Where is a knight worth most?',['In the center: it controls up to 8 squares','In the corner: it’s safer','It’s the same everywhere'],'Exactly. In the corner it controls only 2. As the saying goes: “A knight on the rim is dim.”')]},
 {id:'pedone',n:'The Pawn',i:'chess-pawn',k:'fin',s:[
  say('The **pawn** moves forward one square. From its starting position it can move two. It never goes back.','4k3/8/8/8/8/8/4P3/4K3 w - - 0 1','e2e3 e2e4'),
  go('But the pawn **captures diagonally**. Capture the knight.','4k3/8/8/3np3/4P3/8/8/4K3 w - - 0 1','exd5','The pawn on e4 captures forward and to the side, not straight ahead.','Perfect: a pawn for a knight is a bargain.'),
  go('If it gets to the far end, the pawn **promotes**: it becomes any piece you like except a king. Usually a queen.','8/P7/8/8/8/2k5/8/6K1 w - - 0 1','a8=Q','Take the pawn to the last rank and choose the queen.','A humble pawn has become a queen. That’s the magic of endgames.'),
  quiz('A pawn has an enemy piece right in front of it. What can it do?',['It’s blocked','Capture it','Jump over it'],'Right: walk straight, capture diagonally.')]},
 {id:'matto',n:'Check, mate, stalemate',i:'crown',k:'tat',s:[
  say('**Check** means the king is under attack. You must fix it at once in one of three ways: **run away**, **block** by putting a piece in between, **capture** the attacker.','4k3/8/8/8/8/8/8/4R1K1 b - - 0 1','e1e8:r','e8:r'),
  say('**Checkmate**: the king is attacked and there’s no way out. Game over.','R5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1','a8g8:r','g8:r f8:r h8:r'),
  go('Now it’s your turn: give checkmate in one move.','6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1','Ra8#','The black king is shut in by his own pawns. Who can reach the eighth rank?','Mate! It’s called a “back-rank mate”.'),
  quiz('Black to move. The king isn’t in check, but Black has no moves. What happens?',['Stalemate: it’s a draw','Checkmate','Black skips a turn'],'Exactly: **stalemate**, a draw. Watch out when you’re winning easily!','7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'),
  drill('mateIn1',4)]},
 {id:'speciali',n:'Castling and en passant',i:'castle',k:'ape',s:[
  say('**Castling** is the only move in which two pieces move: the king takes two steps toward the rook, which jumps to his other side. It brings the king to safety.','r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4','e1g1 h1f1:b'),
  go('Castle: move the king two squares toward the rook.','r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4','O-O','Tap the king on e1, then g1.','King safe and rook in play: two jobs in one move.',{strict:1}),
  quiz('When can you NOT castle?',['If the king is in check or crosses an attacked square','If you’ve lost a pawn','After move ten'],'Right. And not if the king or that rook has already moved either.'),
  go('**En passant**: if an enemy pawn takes two steps and lands beside yours, you can capture it as if it had taken one. Only right away! Black has just played d7-d5.','4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1','exd6','Capture diagonally on d6, even though it’s empty.','It’s the strangest move in chess, and now you know it.',{strict:1})]},
 {id:'valore',n:'What the pieces are worth',i:'coins',k:'str',s:[
  say('A yardstick for trades: pawn **1**, knight **3**, bishop **3**, rook **5**, queen **9**. The king is priceless.',S),
  quiz('You can give a bishop to take a rook. Is it worth it?',['Yes: you give 3 and take 5','No, it’s the same','No, the bishop is worth more'],'Exactly. It’s called “winning the exchange”.'),
  go('What’s best to capture?','4k3/8/8/1p5r/8/3B4/8/3QK3 w - - 0 1','Qxh5+','The queen sees far along the diagonal.','The rook, for free. Before moving always ask yourself: **is anything hanging?**'),
  drill('hangingPiece',4)]}
]},
{id:'r2',name:'Fork Forest',sub:'First tactics',elo:[600,900],band:[600,1050],icon:'forest',boss:'volpe',L:[
 {id:'presa',n:'Hanging pieces',i:'eye-target',k:'tat',s:[
  say('Below 1000 almost every game is decided like this: someone leaves a piece **undefended**. Before each move ask two questions: **what is my opponent threatening? What is undefended?**','r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3','f3e5:r c6e5:b','e5:g'),
  quiz('If the white knight captures the e5 pawn, does it gain?',['No: the knight on c6 defends it','Yes, it’s a free pawn'],'Right: you’d give 3 for 1.','r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3','f3e5:r'),
  drill('hangingPiece',6)]},
 {id:'conta',n:'Counting attackers and defenders',i:'abacus',k:'cal',s:[
  say('Is a square contested? **Count**: how many pieces attack, how many defend. To gain you need more attackers than defenders, and it’s best to capture with the **least valuable** piece.','3r2k1/5ppp/2p5/3p4/8/8/3R1PPP/3R2K1 w - - 0 1','d2d5 c6d5:r d8d5:r','d5:g'),
  quiz('Two rooks attack d5. A pawn and a rook defend it. Should you capture?',['No: I lose a rook for a pawn','Yes: it’s two against two'],'Exactly. The pawn recaptures first, and the white rook is worth 5.','3r2k1/5ppp/2p5/3p4/8/8/3R1PPP/3R2K1 w - - 0 1','d2d5'),
  go('Here the numbers work. Win a pawn.','3r2k1/5ppp/8/3p4/8/2N5/3R1PPP/6K1 w - - 0 1','Nxd5','Two attack, one defends. Which piece captures?','Start with the lightest piece. Now d5 is yours.',{alt:['Rxd5']}),
  drill('capturingDefender',3)]},
 {id:'apertura1',n:'Three opening rules',i:'open-gate',k:'ape',s:[
  say('You don’t need to memorize opening moves. Three rules are enough: **1. take the center**, **2. develop knights and bishops**, **3. castle early**.',S,'','e4:g d4:g e5:g d5:g'),
  go('First move: a pawn in the center.',S,'e4','The king’s pawn, two steps.','Center taken, and the queen and bishop open up.',{alt:['d4']}),
  go('Black replies e5. Develop a knight while attacking something.','rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','Nf3','Knight toward the center, attacking e5.','Development with a threat: you gain time.',{strict:1}),
  quiz('Which of these is a typical opening mistake?',['Bringing the queen out on move two','Castling on move five','Developing a knight to f3'],'Right: a queen out too early gets chased by the minor pieces, which develop in the meantime.'),
  drill('opening',3)]},
 {id:'forchetta',n:'The fork',i:'crossed-swords',k:'tat',s:[
  say('**Fork**: one piece attacks two at once. The opponent can save only one. The knight is the champion of the specialty.','r3k3/2N2ppp/8/8/8/8/5PPP/6K1 b - - 0 1','c7e8:r c7a8:r'),
  go('Find the knight fork and collect the prize.','r3k3/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1','Nc7+ Kd7 Nxa8','Look for a square from which the knight hits king and rook.','Check, and the rook too. The king must move, the rook falls.'),
  go('A pawn can do it too.','4k3/8/2r1n3/8/3P4/6P1/5P1K/8 w - - 0 1','d5','Push in between the two pieces.','One pawn attacking two: whichever runs, you gain.'),
  drill('fork',6)]},
 {id:'inchiodatura',n:'The pin',i:'nails',k:'tat',s:[
  say('**Pin**: a piece can’t move because there’s a more important one behind it. If it’s the king behind, moving off the line is simply forbidden.','4k3/8/8/4n3/8/8/8/4R1K1 b - - 0 1','e1e8:r','e5:r'),
  go('Pin the knight, then attack it again.','4k3/3p4/8/4n3/8/8/5P2/R5K1 w - - 0 1','Re1 d6 f4','Put the rook on the same file as the knight and king. Then use the pawn.','Golden rule: **attack the pinned piece again**.'),
  drill('pin',6)]},
 {id:'infilata',n:'The skewer',i:'spears',k:'tat',s:[
  say('The **skewer** is a pin in reverse: the more valuable piece is in front. When it moves away, you take the one behind.','4q3/8/8/4k3/8/8/8/4R1K1 b - - 0 1','e1e5:r e5e8:r'),
  go('Skewer king and queen.','4q3/8/8/4k3/8/8/8/R5K1 w - - 0 1','Re1+ Kd6 Rxe8','King and queen are on the same file.','The king moves and the queen is left exposed.'),
  drill('skewer',5)]},
 {id:'barbiere',n:'Scholar’s mate',i:'razor',k:'ape',s:[
  say('The most famous trap: queen and bishop aim at **f7**, the weakest point, because only the king defends it.','r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3','h5f7:r c4f7:r','f7:r'),
  go('Black has blundered. Punish it.','r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4','Qxf7#','Who can capture on f7 with protection?','Mate in 4 moves. Now let’s learn not to fall for it.'),
  go('You’re Black: defend yourself.','r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3','g6','Chase the queen away, or protect f7 (and keep an eye on e5 too).','Good. The white queen now loses time while you develop.',{alt:['Qe7','Qf6']}),
  drill('attackingF2F7',4)]},
 {id:'duetorri',n:'Mate with two rooks',i:'ladder',k:'fin',s:[
  say('The **ladder**: one rook closes a rank, the other gives check on the next. They take turns up to the edge. If the king comes near a rook, move it far away along the same rank.','8/8/8/4k3/R7/1R6/8/6K1 b - - 0 1','a4h4 b3h3','e5:r'),
  play('Give mate in under 20 moves.','8/8/8/4k3/8/8/R7/1R4K1 w - - 0 1','mate',20)]},
 {id:'mattodonna',n:'Mate with the queen',i:'queen-crown',k:'fin',s:[
  say('Queen and king against king. Method: put the queen a **knight’s move away** from the enemy king and copy his steps. He’ll end up on the edge. Then bring your king closer and give mate.','8/8/8/4k3/2Q5/8/8/4K3 b - - 0 1','','c4:g e5:r'),
  say('Beware of **stalemate**: when the king is in the corner, always leave him a square until you’re ready.','k7/2Q5/8/8/8/8/8/4K3 b - - 0 1','','a8:r'),
  play('Give mate in under 30 moves. Watch out for stalemate.','8/8/8/4k3/8/8/8/3QK3 w - - 0 1','mate',30)]}
]},
{id:'r3',name:'Back Rank Pass',sub:'Combining ideas',elo:[900,1200],band:[950,1300],icon:'mountain-road',boss:'capra',L:[
 {id:'scoperta',n:'The discovered attack',i:'unlocking',k:'tat',s:[
  say('Move a piece and **behind it opens** the line of another. Two threats with one move.','q3k3/8/8/8/4B3/8/8/4R1K1 w - - 0 1','e4a8 e1e8:r'),
  go('The rook looks at the king, but the bishop is in between. Where do you send it?','q3k3/8/8/8/4B3/8/8/4R1K1 w - - 0 1','Bxa8+','The bishop moves with discovered check: it can take whatever it likes.','Black has to deal with the check, and the queen is already yours.'),
  drill('discoveredAttack',6)]},
 {id:'doppio',n:'Double check',i:'double-shot',k:'tat',s:[
  say('In a **double check** two pieces give check together. You can’t block or capture both: **the king must move**. It’s the most forcing move there is.','rnbk1b1r/pp3ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR b - - 1 10','g5d8:r d1d8:r','d8:r'),
  go('Réti against Tartakower, Vienna 1910. Mate in 3 with a memorable sacrifice.','rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9','Qd8+ Kxd8 Bg5+ Kc7 Bd8#','Lure the king to d8, then double check.','One of the most beautiful miniatures in history.'),
  drill('doubleCheck',4)]},
 {id:'corridoio',n:'The back-rank mate',i:'dungeon-gate',k:'tat',s:[
  say('After castling the three pawns protect the king but can also **wall him in**. If nobody defends the last rank, one rook is enough.','3R2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1','d8g8:r','f7:r g7:r h7:r'),
  quiz('How do you defend in advance?',['By opening a square for the king, for example with h3','By advancing all the pawns','By taking the rook off the last rank'],'It’s called giving the king “luft”, some air. A move that saves games.'),
  drill('backRankMate',6)]},
 {id:'difensore',n:'Removing the defender',i:'broken-shield',k:'tat',s:[
  say('Is a piece defended? Ask yourself **by whom**. Then capture, chase away or distract that defender.','6k1/5ppp/5n2/3n2B1/8/8/5PPP/3R2K1 w - - 0 1','f6d5:b g5f6','f6:r d5:g'),
  go('The knight on f6 holds up the knight on d5. Remove the support.','6k1/5ppp/5n2/3n2B1/8/8/5PPP/3R2K1 w - - 0 1','Bxf6 gxf6 Rxd5','Capture the defender, then the piece left alone.','You’ve won a whole piece.'),
  drill('capturingDefender',6)]},
 {id:'matto2',n:'Mate in two',i:'brain',k:'cal',s:[
  say('To calculate, start with **forcing** moves, in this order: **checks, captures, threats**. The opponent has few replies, so you see further.','6k1/8/8/8/8/8/R7/1R4K1 w - - 0 1','a2a7'),
  go('Mate in two: the first move isn’t a check.','6k1/8/8/8/8/8/R7/1R4K1 w - - 0 1','Ra7 Kf8 Rb8#','First close the seventh rank.','A quiet move, and the king has no escape.',{alt:['Rb7']}),
  drill('mateIn2',7)]},
 {id:'opposizione',n:'The opposition',i:'crossed-air-flows',k:'fin',s:[
  say('King and pawn endgame. When the kings face each other with one square between them, **whoever has to move** gives way. The other “has the opposition”.','8/8/4k3/8/4K3/8/4P3/8 w - - 0 1','','e4:g e6:r e5:b'),
  go('You win only if you take the opposition. You have a spare move.','8/8/4k3/8/4K3/8/4P3/8 w - - 0 1','e3','Move the pawn, not the king: you’ll pass the turn to Black.','Now it’s Black who has to give way.',{strict:1}),
  go('Now you defend, with Black. Only one move draws.','8/4k3/4P3/4K3/8/8/8/8 b - - 0 1','Ke8','Step **straight** back, so you can take the opposition on either side.','If the white king goes to d6, you play Kd8. If he goes to f6, Kf8. Draw!',{strict:1}),
  play('Put it into practice: promote the pawn.','8/8/4k3/8/4K3/8/4P3/8 w - - 0 1','promote',30),
  drill('pawnEndgame',3)]},
 {id:'quadrato',n:'The rule of the square',i:'square',k:'fin',s:[
  say('Does the king catch the pawn? Draw a **square** from the pawn to the promotion square. If the enemy king steps into the square, he catches it. If not, run!','8/8/8/P6k/8/8/8/K7 w - - 0 1','a5d5:b d5d8:b d8a8:b a8a5:b'),
  go('The black king is outside the square. What do you do?','8/8/8/P6k/8/8/8/K7 w - - 0 1','a6','You don’t need your king.','Nobody can stop it now: counting is faster than calculating.'),
  drill('advancedPawn',4)]},
 {id:'italiana',n:'The Italian Game',i:'pisa-tower',k:'ape',s:[
  say('An old and natural opening, perfect for learning: **1.e4 e5 2.Nf3 Nc6 3.Bc4**. The bishop looks at f7 and you’re ready to castle.','r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3','c4f7'),
  go('Play the first moves of the Italian.',S,'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3','Center, knight, bishop. Then c3 prepares the push to d4 and d3 supports e4.','This is the “Giuoco Piano” setup, the quiet game. Now castle and play calmly.',{book:1}),
  quiz('What is the pawn on c3 for?',['To prepare the d4 push','To defend b4','Just to free c2 for the queen'],'Yes: to take the center with two pawns.','r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5','c3d4'),
  drill('opening',4)]},
 {id:'mattotorre',n:'Mate with one rook',i:'chess-rook',k:'fin',s:[
  say('Rook and king against king. The rook builds a **fence**, the king helps tighten it. When the kings are face to face, a rook check pushes the enemy back.','8/8/4k3/8/4K3/8/8/R7 w - - 0 1','a1a5'),
  play('Give mate in under 35 moves. Take your time: the fence must never open.','8/8/8/3k4/8/8/8/R3K3 w - - 0 1','mate',35)]}
]},
{id:'r4',name:'City of Rooks',sub:'Plans and endgames',elo:[1200,1500],band:[1250,1600],icon:'medieval-gate',boss:'torrione',L:[
 {id:'deviazione',n:'Deflection',i:'divert',k:'tat',s:[
  say('Does a defender have a vital job? **Force it to leave**. The sacrifice matters little if mate follows.','3q2k1/5ppp/8/8/Q7/8/5PPP/4R1K1 w - - 0 1','e1e8 a4e8'),
  go('Only the black queen defends the last rank.','3q2k1/5ppp/8/8/Q7/8/5PPP/4R1K1 w - - 0 1','Re8+ Qxe8 Qxe8#','Offer the rook on a square the queen also controls.','The queen has to capture, and you give mate.',{alt:['Qe8+']}),
  drill('deflection',6)]},
 {id:'attrazione',n:'Attraction and the smothered mate',i:'magnet',k:'tat',s:[
  say('**Attraction** drags a piece to a bad square. The most beautiful case is the **smothered mate**: the king suffocated by his own pieces and a knight giving mate.','6rk/5Npp/8/8/8/8/5PPP/6K1 b - - 0 1','f7h8:r','g8:b g7:b h7:b'),
  go('Mate in two, with a queen sacrifice.','5r1k/6pp/7N/8/2Q5/8/5PPP/6K1 w - - 0 1','Qg8+ Rxg8 Nf7#','Force the rook to wall in its king.','A classic already described in the 1400s.'),
  drill('smotheredMate',3),drill('attraction',4)]},
 {id:'lucena',n:'The Lucena bridge',i:'stone-bridge',k:'fin',s:[
  say('The most important rook endgame. Your king is in front of the pawn, which is on the seventh, but he can’t come out without being checked. Solution: **build a bridge** with the rook on the fourth rank.','3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1','e1e4'),
  go('Prepare the bridge.','3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1','Re4','The rook goes to the fourth rank, to block the checks later.','When the king comes out and the checks arrive, the rook steps in between.'),
  play('Now finish it: promote the pawn.','3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1','promote',25),
  drill('rookEndgame',3)]},
 {id:'philidor',n:'The Philidor defense',i:'checked-shield',k:'dif',s:[
  say('A pawn down in a rook endgame? Often it’s a draw. **Philidor**: king in front of the pawn and rook on the **sixth rank**, barring the enemy king’s way.','4k3/R7/7r/3KP3/8/8/8/8 b - - 0 1','h6a6:b','e8:g'),
  go('White has pushed the pawn: his king has no shelter now. Where does the rook go?','4k3/R7/4P1r1/3K4/8/8/8/8 b - - 0 1','Rg1','Far away, behind: you need checks from the rear.','Endless checks from behind: a draw.',{alt:['Rg2','Rg3']}),
  drill('defensiveMove',5)]},
 {id:'pedoni',n:'Pawn structure',i:'brick-wall',k:'str',s:[
  say('Pawns don’t go back, so weaknesses remain. **Isolated**: no friendly pawn on the files beside it. **Doubled**: two on the same file. **Passed**: no enemy pawn can stop it.','4k3/pp3ppp/8/3P4/8/8/PP3PPP/4K3 w - - 0 1','d5d8','d5:g'),
  quiz('How do you play against an isolated pawn?',['Block it with a piece in front, then attack it','Trade the neighboring pawns','Ignore it'],'Exactly. The ideal blockader is a knight right in front.','4k3/pp3ppp/4p3/3n4/3P4/8/PP3PPP/4K3 b - - 0 1'),
  quiz('You have a passed pawn. In endgames, where does your rook go?',['Behind the pawn','In front of the pawn','Beside it'],'Tarrasch’s rule: behind. The further the pawn goes, the more room the rook has.','6k1/5ppp/8/P7/8/8/5PPP/R5K1 w - - 0 1'),
  drill('advancedPawn',5)]},
 {id:'colonne',n:'Open files and the seventh rank',i:'greek-temple',k:'str',s:[
  say('Rooks live on **open files**, without pawns. The goal is to enter the **seventh rank**, where they eat pawns from the side and lock in the king.','2r3k1/pR3ppp/8/8/8/8/P4PPP/6K1 w - - 0 1','b7a7 b7f7','b7:g'),
  quiz('Two rooks on the same open file: why?',['To control the file and enter the seventh','Only to protect each other','To castle'],'It’s called “doubling the rooks”.'),
  drill('rookEndgame',5)]},
 {id:'gambetto',n:'The Queen’s Gambit',i:'chess-queen',k:'ape',s:[
  say('**1.d4 d5 2.c4**: you offer a side pawn to weaken Black’s center. It isn’t a true sacrifice: you almost always get the pawn back.','rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2','c4d5'),
  go('Play the main line against the Declined.',S,'d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3','Center, pressure, knight to c3, pin from g5, then e3.','A solid setup that will serve you for years.',{book:1}),
  quiz('Black captures on c4 and tries to keep the pawn with b5. How do you react?',['I attack it at once with a4','I let it go','I play h4'],'Right: a4 crumbles the chain.','rnbqkbnr/p1p1pppp/8/1p6/2pP4/4P3/PP3PPP/RNBQKBNR w KQkq - 0 4','a2a4'),
  drill('opening',4)]},
 {id:'attacco',n:'Attacking the king',i:'siege-tower',k:'cal',s:[
  say('An attack works if you bring **more pieces than the defender has**. Three steps: open lines, bring attackers, remove the key defender.','r1bq1rk1/ppp2ppp/2n1pn2/3p4/1b1P4/2NBPN2/PPP2PPP/R1BQK2R w KQ - 0 7','d3h7'),
  quiz('The kings have castled on opposite sides. What do you usually do?',['I throw my pawns at his king','I move my king to the center','I trade queens at once'],'Exactly, and it’s a race: what counts is who gets there first.'),
  drill('kingsideAttack',6)]},
 {id:'intrappolato',n:'Trapped pieces',i:'wolf-trap',k:'tat',s:[
  say('A piece with no escape squares can be won even without forks. Watch above all for greedy bishops and adventurous queens.','2k5/Bpp2ppp/8/8/8/8/5PPP/6K1 b - - 0 1','b7b6','a7:r'),
  go('The white bishop has captured on a7. Shut the door.','2k5/Bpp2ppp/8/8/8/8/5PPP/6K1 b - - 0 1','b6','A pawn push takes away its way out.','Now the king goes to b7 and the bishop is lost.'),
  drill('trappedPiece',6)]}
]},
{id:'r5',name:'Bishops’ Citadel',sub:'Positional play',elo:[1500,1800],band:[1550,1900],icon:'elven-castle',boss:'badessa',L:[
 {id:'greco',n:'The Greek gift',i:'greek-temple',k:'cal',s:[
  say('**Bxh7+** is the most famous attacking pattern. You need: a bishop on d3, a knight ready for g5, a queen ready for h5, and no black defender on f6.','r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 8','d3h7 f3g5 d1h5'),
  go('Carry out the combination.','r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 8','Bxh7+ Kxh7 Ng5+ Kg8 Qh5','Bishop, knight, queen: in this order.','The threat on h7 decides.'),
  drill('sacrifice',6)]},
 {id:'intermezzo',n:'The in-between move',i:'hourglass',k:'cal',s:[
  say('**Zwischenzug**: instead of recapturing at once, you slip in a bigger threat. Before recapturing by reflex ask yourself: **do I have something better?**','r3k2r/pp3ppp/2p5/8/8/2P5/PP3PPP/R3K2R w KQkq - 0 1'),
  quiz('Which moves work best in between?',['Checks and threats to the queen','Side pawn pushes','King moves'],'Right: they must force a reply.'),
  drill('intermezzo',7)]},
 {id:'interferenza',n:'Interference and clearance',i:'breaking-chain',k:'cal',s:[
  say('**Interference**: put a piece in the middle of a line of defense. **Clearance**: move away a piece of yours that occupies the square or line another one needs.','3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1','d1d8'),
  drill('interference',4),drill('clearance',4)]},
 {id:'avamposto',n:'Weak squares and outposts',i:'watchtower',k:'str',s:[
  say('A square enemy pawns can no longer control is an **outpost**. A knight there, supported by a pawn, is worth almost a rook.','r4rk1/pp3p1p/3p2p1/3N4/4P3/8/PP3PPP/R4RK1 w - - 0 1','','d5:g'),
  quiz('Black has played c5 and e5. Which square is weakened forever?',['d5','e6','b6'],'Yes: no black pawn can defend it anymore.','r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 4'),
  quiz('Your bishop is shut in behind your own pawns on its color. What do we call it?',['Bad bishop','Passed bishop','Pinned bishop'],'Remedy: trade it, or bring it outside the chain.'),
  drill('quietMove',5)]},
 {id:'coloriopposti',n:'Opposite-colored bishops',i:'yin-yang',k:'fin',s:[
  say('If each side has a single bishop and they travel on **different colors**, endgames tend toward a draw, even with an extra pawn or two. In an attack, though, they favor the attacker: the defender can’t challenge that color.','8/8/4k3/3b4/3P4/4K3/3B4/8 w - - 0 1','','d5:b d2:g'),
  quiz('You’re a pawn down. Which trade do you look for?',['The one that leaves opposite-colored bishops','All the bishops','Your healthy pawns'],'Exactly: it’s a lifeboat.'),
  drill('bishopEndgame',6)]},
 {id:'siciliana',n:'The Sicilian Defense',i:'smoking-volcano',k:'ape',s:[
  say('**1.e4 c5**: the most combative reply to e4. Black fights for d4 without symmetry. White gets faster development, Black an extra central pawn.','rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2','c5d4'),
  go('Play the Open Sicilian as White.',S,'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3','Knight, then break the center with d4 and recapture.','From here come the Najdorf, the Dragon and the Classical.',{book:1}),
  quiz('On which file does Black usually press in the Sicilian?',['The half-open c-file','The h-file','The e-file'],'Yes: rook to c8 and pressure on c2 and c3.','rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5'),
  drill('opening',5)]},
 {id:'profilassi',n:'Prophylaxis',i:'crystal-ball',k:'dif',s:[
  say('Nimzowitsch put it at the center of the game: before following your plan, ask yourself **what your opponent wants** and prevent it. Often a modest move is worth more than an attack.','r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N1P/PP3PP1/RNBQ1RK1 b - - 0 7','','h3:g'),
  quiz('Why is h3 played in many openings?',['To prevent the pin from g4','To attack the king','To free the rook'],'Pure prophylaxis. But only if the threat is real: don’t waste moves.'),
  drill('defensiveMove',6)]},
 {id:'cavallofin',n:'Knight endgames',i:'horse-head',k:'fin',s:[
  say('Botvinnik said knight endgames are like pawn endgames: an **outside** passed pawn is extremely strong, because the knight is slow to get from one side to the other.','8/5k2/8/P5n1/8/3N4/5K2/8 w - - 0 1','a5a8'),
  drill('knightEndgame',7)]}
]},
{id:'r6',name:'The Queen’s Tower',sub:'Calculation and precision',elo:[1800,2200],band:[1850,2250],icon:'white-tower',boss:'regina',L:[
 {id:'zugzwang',n:'Zugzwang',i:'locked-chest',k:'fin',s:[
  say('**Zugzwang**: any move makes the position worse. If only you could pass!','8/8/8/3pK3/2kP4/8/8/8 w - - 0 1','','d4:g d5:r'),
  quiz('A position called the “trébuchet”. Who wins?',['Whoever does NOT have to move','Always White','It’s always a draw'],'Mutual zugzwang: whoever moves abandons their own pawn.','8/8/8/3pK3/2kP4/8/8/8 w - - 0 1'),
  drill('zugzwang',7)]},
 {id:'quieta',n:'The quiet move',i:'feather',k:'cal',s:[
  say('The hardest move to see isn’t a check or a capture. It’s the **quiet** one that creates an unstoppable threat. When the checks run out, ask yourself: can I take away an escape square?','6k1/8/8/8/8/8/R7/1R4K1 w - - 0 1','a2a7'),
  drill('quietMove',8)]},
 {id:'candidate',n:'Candidate moves',i:'choice',k:'cal',s:[
  say('A method made famous by Kotov: **1.** list 2-4 candidate moves, **2.** analyze them one at a time, **3.** look for your opponent’s best reply, not the one you hope for, **4.** decide. If a line is long, evaluate at the end: material, kings, activity.',S),
  quiz('You’ve found a good move. What do you do?',['I look for a better one','I play it at once','I offer a draw'],'Advice attributed to many masters, and always sound.'),
  drill('mateIn3',5),drill('sacrifice',4)]},
 {id:'qualita',n:'The exchange sacrifice',i:'scales',k:'str',s:[
  say('Giving a rook for a bishop or knight can be worth gold if you get: a dominant square, an exposed enemy king or ruined pawns. Petrosian made an art of it.','2r3k1/pp3ppp/3p4/8/8/2N5/PPP2PPP/2KR4 b - - 0 1','c8c3','c3:r'),
  quiz('In the Sicilian, the typical ...Rxc3 aims to...',['Ruin the pawns in front of the king and weaken e4','Promote a pawn','Castle'],'Yes: a wrecked structure in return for 2 points of material.'),
  drill('exposedKing',7)]},
 {id:'minoranza',n:'The minority attack',i:'three-friends',k:'str',s:[
  say('With **two pawns against three** you can still attack. You advance b4-b5, trade on c6 and leave Black with a weak pawn to besiege. It comes from the Exchange Variation of the Queen’s Gambit.','r4rk1/pp3ppp/2p2n2/3p4/1P1P4/2N1P3/P4PPP/1R3RK1 w - - 0 1','b4b5 b5c6'),
  go('Start the break.','r4rk1/pp3ppp/2p2n2/3p4/1P1P4/2N1P3/P4PPP/1R3RK1 w - - 0 1','b5','The b-pawn is the battering ram.','The c6 pawn will be a target for the whole game.'),
  quiz('What’s the real goal?',['Create a fixed weakness on c6','Give mate','Promote the b-pawn'],'Exactly. Then rooks on the c-file.'),
  drill('queenEndgame',4)]},
 {id:'raggix',n:'X-rays',i:'laser-warning',k:'cal',s:[
  say('A line piece acts even **through** another piece. A rook behind the enemy queen, or two pieces in a battery, defend and attack from afar.','3r2k1/5ppp/8/8/3q4/8/3R1PPP/3R2K1 w - - 0 1','d1d8 d2d4'),
  drill('xRayAttack',7)]},
 {id:'difesa',n:'Defending when you’re worse',i:'bordered-shield',k:'dif',s:[
  say('Strong players save ugly positions. Rules: **trade pieces** when you’re under attack, and pawns when you’re behind in material; **activate the king** in the endgame; look for **fortresses** and **perpetual checks**; and set a problem with every move.','8/8/8/8/8/8/8/8 w - - 0 1'),
  quiz('White has a bishop and an h-pawn. The bishop doesn’t control h8. Who wins?',['It’s a draw','White wins','Black wins'],'“Wrong bishop”: the black king stays in the corner and can’t be driven out. Half a point saved!','7k/8/6KP/8/8/3B4/8/8 b - - 0 1'),
  drill('defensiveMove',7)]},
 {id:'opera',n:'Game: the Opera',i:'theater-curtains',k:'str',s:[
  say('Paris, 1858. **Paul Morphy** plays in a box at the Opera against the Duke of Brunswick and Count Isouard. Move after move he develops with a threat. Guess the key moves.',S),
  {t:'game',pgn:'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',side:'w',g:[7,10,12,13,16,17],c:{7:'Double attack on f7 and b7. All while developing.',10:'Morphy sacrifices: the black king is still in the center.',12:'Queenside castling: the rook comes in with pressure on d7.',13:'Remove the defender.',16:'The queen sacrifice that made history.',17:'Mate, with every remaining piece in play.'}}]}
]},
{id:'r7',name:'Hall of Masters',sub:'Beyond 2200',elo:[2200,3000],band:[2150,3000],icon:'throne-king',boss:'imperatore',L:[
 {id:'triangolo',n:'Triangulation',i:'triangle-target',k:'fin',s:[
  say('Sometimes you want the same position, but with your opponent to move. Your king makes a **triangle** in three moves while the other can only shuffle in two.','8/2k5/p1P5/P1K5/8/8/8/8 w - - 0 1','c5d5 d5d4:b d4c4:b c4d5:b'),
  go('Lose a move and win.','8/2k5/p1P5/P1K5/8/8/8/8 w - - 0 1','Kd5 Kc8 Kd4 Kd8 Kc4 Kc8 Kd5','Kd5, then back to the fourth rank, and to d5 again.','Same position, but now it’s Black’s turn.',{eq:1}),
  play('Finish it: promote.','2k5/8/p1P5/P2K4/8/8/8/8 b - - 0 1','promote',30,'w'),
  drill('pawnEndgame',5)]},
 {id:'fortezza',n:'Fortresses',i:'stone-tower',k:'dif',s:[
  say('A **fortress** is an inferior but impenetrable position. If the enemy has no way to make progress, material doesn’t count. Beware: engines often show an advantage that doesn’t really exist.','7k/8/6KP/8/8/3B4/8/8 b - - 0 1'),
  drill('defensiveMove',5),drill('queenEndgame',5)]},
 {id:'iniziativa',n:'The initiative',i:'running-ninja',k:'str',s:[
  say('Whoever asks the questions has the **initiative**. It’s an advantage that evaporates: turn it into something lasting (material, structure, a better endgame) before your opponent gets organized.',S),
  quiz('You have the initiative but a pawn less. Which trade do you avoid?',['Queens','A side pawn','None'],'Usually yes: without queens the attack dies out and the missing pawn remains.'),
  drill('exposedKing',5),drill('clearance',4)]},
 {id:'immortale',n:'Game: the Immortal',i:'laurel-crown',k:'cal',s:[
  say('London, 1851. **Anderssen** against **Kieseritzky**. White gives up two rooks, a bishop and the queen, and wins with three minor pieces.',S),
  {t:'game',pgn:'e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#',side:'w',g:[11,14,17,19,21,22,23],c:{11:'He leaves the bishop: the black queen is about to run out of squares.',14:'He threatens Bxf4 and the queen is in trouble.',17:'All the pieces toward the king.',19:'It cuts the black queen off from the defense. The rooks aren’t needed.',21:'The hunt begins.',22:'The queen, to deflect the last defender.',23:'Mate with a bishop and two knights.'}}]},
 {id:'sempreverde',n:'Game: the Evergreen',i:'pine-tree',k:'cal',s:[
  say('Berlin, 1852. **Anderssen** against **Dufresne**, Evans Gambit. On move 19 comes a rook move debated for over a century and a half.',S),
  {t:'game',pgn:'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#',side:'w',g:[4,17,19,20,21,22,24],c:{4:'The Evans Gambit: a pawn for time.',17:'It opens lines on the king left in the center.',19:'The quiet move that prepares everything.',20:'Let the fireworks begin.',21:'The queen lures the king.',22:'Double check.',24:'A finish for a museum.'}}]},
 {id:'rubinstein',n:'Game: Rubinstein’s Immortal',i:'polar-star',k:'str',s:[
  say('Łódź, 1907. **Rotlewi** against **Rubinstein**. Play as Black: harmonious development, then one of the deepest combinations ever.',S),
  {t:'game',pgn:'d4 d5 Nf3 e6 e3 c5 c4 Nc6 Nc3 Nf6 dxc5 Bxc5 a3 a6 b4 Bd6 Bb2 O-O Qd2 Qe7 Bd3 dxc4 Bxc4 b5 Bd3 Rd8 Qe2 Bb7 O-O Ne5 Nxe5 Bxe5 f4 Bc7 e4 Rac8 e5 Bb6+ Kh1 Ng4 Be4 Qh4 g3 Rxc3 gxh4 Rd2 Qxd2 Bxe4+ Qg2 Rh3',side:'b',g:[15,18,20,22,23,25],c:{15:'It simplifies and opens the diagonal.',18:'All the black pieces are active. White’s aren’t.',20:'Threats on e3 and h2.',22:'He leaves the queen hanging!',23:'And now the rook too.',25:'Mate on h2 can’t be avoided. White resigned.'}}]},
 {id:'convertire',n:'Winning won positions',i:'trophy-cup',k:'fin',s:[
  say('The difference between a strong amateur and a master: **technique**. Rules: remove counterplay first of all, don’t hurry (repeating the position once wears the defender down), create a **second weakness** on the other side.','8/8/8/8/8/8/8/8 w - - 0 1'),
  quiz('You have an advantage, but the enemy defends his only weakness well. What do you do?',['I create a second one, far from the first','I attack the same one with more pieces','I offer a draw'],'The principle of two weaknesses: nobody can defend two sides at once.'),
  drill('rookEndgame',5),drill('queenEndgame',4)]}
]}];
export const BOTS=[
 {id:'gelso',n:'Mulberry',elo:400,i:'chicken',d:'The village innkeeper. Moves by instinct and leaves pieces lying around.'},
 {id:'spiga',n:'Barley',elo:550,i:'sheep',d:'An absent-minded shepherd. Sees checks, not threats.'},
 {id:'volpe',n:'Lucilla',elo:750,i:'fox',d:'Fox of the forest. Loves forks.'},
 {id:'orso',n:'Bruno',elo:950,i:'bear-face',d:'A patient bear. Defends well, attacks slowly.'},
 {id:'capra',n:'Ibex',elo:1100,i:'goat',d:'Guard of the pass. Mind the last rank.'},
 {id:'gufo',n:'Tawny',elo:1250,i:'owl',d:'A student of endgames. Rarely goes wrong.'},
 {id:'torrione',n:'Bastion',elo:1400,i:'guarded-tower',d:'Keeper of the city. As solid as its walls.'},
 {id:'lince',n:'Lynx',elo:1550,i:'lion',d:'Sees tactics before you do.'},
 {id:'badessa',n:'The Abbess',elo:1700,i:'hood',d:'Plays in silence and tightens the grip.'},
 {id:'astro',n:'Astrologer',elo:1900,i:'crystal-ball',d:'Calculates as if reading the stars.'},
 {id:'regina',n:'The Queen',elo:2100,i:'queen-crown',d:'Doesn’t forgive a single inaccuracy.'},
 {id:'imperatore',n:'The Emperor',elo:2400,i:'throne-king',d:'The last gate. Beyond it, only masters.'},
 {id:'drago',n:'The Dragon',elo:2850,i:'dragon-head',d:'World champion level.'}];
