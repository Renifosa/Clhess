# Regno 64

App per iPhone, iPad, PC, Mac e Android per imparare gli scacchi, da zero al livello maestro, in italiano, inglese e spagnolo. Funziona offline, senza account né pubblicità. La rete serve soltanto per giocare contro altre persone.

**iPhone, iPad, PC e Mac:** <https://renifosa.github.io/Clhess/>. l'app si apre dal browser all'indirizzo del server e si installa da lì (su iPhone: Safari, Condividi, Aggiungi alla schermata Home). Dopo la prima apertura funziona senza rete. L'indirizzo esiste solo dopo la pubblicazione: vedi [`server/`](server/README.md).

**In casa, senza pubblicare nulla:** apri `gioca-in-casa.cmd` sul PC (serve [Node](https://nodejs.org)) e vai con gli altri dispositivi all'indirizzo che compare.

**Android:** scarica [`apk/Regno64.apk`](apk/Regno64.apk) sul telefono (Android 8 o successivo), aprilo e consenti l'installazione da questa origine quando Android lo chiede.

## Cosa contiene

- **Viaggio:** 7 regioni, 58 lezioni interattive e 194 passi. Il coach Rocco spiega l'idea e risponde alle mosse sbagliate.
- **Spiegazioni con calma:** una frase alla volta, con frecce e mosse mostrate sulla scacchiera; si va avanti quando si vuole e si può rivedere. Dopo un errore la mossa resta lì, con la risposta dell'avversario e il perché. Il ritmo (Calmo, Normale, Rapido) è in Eroe.
- **Enigmi:** 8.549 posizioni di Lichess con punteggio adattivo, scelta per tema, Assalto da 3 minuti e quaderno degli errori con ripasso distanziato.
- **Aperture:** 12 aperture e 30 varianti, con il perché di ogni mossa. Prima si seguono le frecce, poi si ripete a memoria, infine si ripassa dopo 1, 3, 7, 21 e 60 giorni. `node tools/aperture.mjs` le ricontrolla con Stockfish.
- **Punti deboli:** l'app segna i temi che riescono meno e li propone in un allenamento su misura.
- **Voce di Rocco:** lezioni, enigmi e aperture letti ad alta voce, con la sintesi vocale del telefono. Si accende dall'altoparlante in alto.
- **Ripresa:** una lezione lasciata a metà riparte dal passo in cui era. Le partite si condividono in PGN.
- **Svago:** 9 minigiochi, ognuno su un'abilità sola: coordinate, giro del Cavallo, catture a catena, otto Donne, guerra dei pedoni, campo minato, memoria, matto lampo e bilancia.
- **Partita:** 13 avversari da 400 a 2850. Il coach può avvisare quando stai per sbagliare; a fine partita c'è l'analisi mossa per mossa.
- **Dove giochi:** cinque scene 3D (soggiorno, pirati, castello dello stregone, piramide, satellite), la taverna con i pezzi della Bottega e una scacchiera classica senza suoni né effetti. L'audio si spegne o si regola, ambiente e pezzi separati.
- **Contro una persona:** allenamento (l'Elo non cambia) o competitiva con orologio, contro chi capita o con un link da mandare a un amico. iPhone, PC e Android giocano tra loro. Serve un server: vedi [`server/`](server/README.md).
- **Eroe:** foto profilo, cornici, copricapi, pezzi, scacchiere e tavoli da sbloccare con le monete che si guadagnano giocando. 14 imprese in bronzo, argento e oro. Non ci sono acquisti con denaro vero.

- **Lingue:** all'avvio l'app segue la lingua del telefono; si cambia in Eroe, Impostazioni. I progressi restano. Anche la notazione cambia: Cf3 in italiano e spagnolo, Nf3 in inglese.

La foto profilo resta sul telefono: l'app non la invia a nessuno. Online gli altri vedono solo il nome e l'Elo.

## Come è calcolato l'Elo

`www/elo.js` applica il [regolamento FIDE B.02](https://handbook.fide.com/chapter/B022024): tabelle 8.1.1 e 8.1.2, primo punteggio dopo 5 partite con due patte virtuali da 1800 (8.2), regola dei 400 punti, K 40, 20 e 10 con limite di 700, periodo mensile e arrotondamenti (8.3). La Scheda di calcolo mostra ogni passaggio e si può copiare.

Il metodo è quello ufficiale, il numero no: la forza degli avversari è una stima e un Elo certificato nasce solo in tornei omologati. Sotto 1400 la FIDE non assegna punteggio; l'app continua con la stessa formula per mostrare i progressi.

## Provare e compilare

Serve Node 20 o successivo.

```
node tools/serve.mjs www 5641        # apre l'app su http://localhost:5641, senza online
node server/locale.mjs               # app e server di gioco insieme su http://localhost:5650 (prima: npm install in server/)
node tools/web.mjs                   # prepara in server/sito la versione installabile da browser
node tools/pagine.mjs                # la mette nel ramo gh-pages, pubblicato da GitHub Pages
node tools/scena.mjs                 # ricrea www/scena.js da scena/ (prima: npm install in scena/)
node tools/vless.mjs                 # controlla che le mosse delle lezioni siano legali
node tools/palco.mjs                 # controlla che frecce e mosse mostrate seguano le frasi, in tre lingue
node tools/test-elo.mjs              # 127 controlli sul calcolo dell'Elo
node tools/engcheck.mjs jobs         # controlla le soluzioni con Stockfish
node tools/lingue.mjs                # rigenera www/en e www/es
node tools/build-apk.mjs             # rigenera le lingue e crea l'APK
```

**Traduzioni.** I testi si scrivono in italiano in `www/`. Le versioni inglese e spagnola nascono da `lingue/app.txt` e `lingue/lezioni.txt`, una riga per testo: `italiano|english|español`. `lingue/patch.json` copre i pochi casi in cui cambia il codice (plurali, date, notazione). `tools/lingue.mjs` segnala i testi senza traduzione. Non modificare a mano `www/en` e `www/es`. Le traduzioni non sono state riviste da madrelingua.

`build-apk.mjs` non usa Gradle. Vuole queste variabili d'ambiente: `JDK` (cartella del JDK 17), `BUILD_TOOLS` (build-tools 35), `ANDROID_JAR` (`android.jar` della piattaforma 35), `KEYSTORE` e `KEYSTORE_PASS_FILE`.

La chiave di firma non è nel repository. Per aggiornare l'app senza disinstallarla serve sempre la stessa chiave.

## Licenze

L'app si distribuisce sotto [GPL-3.0](LICENSE), perché include Stockfish.

- Stockfish 19 e [Stockfish.js](https://github.com/nmrugg/stockfish.js): GPL-3.0
- Pezzi cburnett di Colin M.L. Burnett, da [chessground](https://github.com/lichess-org/chessground): GPL-3.0
- [chess.js](https://github.com/jhlywa/chess.js) 1.4.0: BSD-2-Clause
- Enigmi: [database di Lichess](https://database.lichess.org/#puzzles), CC0
- Tavoli, scacchiere, pezzi 3D, cornici e oggetti: modellati per questa app con Blender (script in `arte/`), GPL-3.0
- Scene 3D: modellate per questa app con Blender. Texture di [Poly Haven](https://polyhaven.com) (CC0), Terra di [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0) e NASA
- [three.js](https://threejs.org): MIT
- Suoni: BigSoundBank e Kenney, CC0
- Pezzi, scacchiera e tavolo «da torneo»: modello e legni di [Poly Haven](https://polyhaven.com), CC0, resi con `arte/torneo.py`
- Icone: [game-icons.net](https://game-icons.net), CC BY 3.0
- Font Grenze Gotisch e Alegreya Sans: OFL

Nessun legame con chess.com, Lichess o FIDE.
