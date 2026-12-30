# Regno 64

App Android per imparare gli scacchi in italiano, da zero al livello maestro. Funziona offline, senza account né pubblicità.

**Installazione:** scarica [`apk/Regno64.apk`](apk/Regno64.apk) sul telefono (Android 8 o successivo), aprilo e consenti l'installazione da questa origine quando Android lo chiede.

## Cosa contiene

- **Viaggio:** 7 regioni, 58 lezioni interattive e 194 passi. Il coach Rocco spiega l'idea e risponde alle mosse sbagliate.
- **Enigmi:** 8.549 posizioni di Lichess con punteggio adattivo, scelta per tema, Assalto da 3 minuti e quaderno degli errori con ripasso distanziato.
- **Gioca:** 13 avversari da 400 a 2850. Il coach può avvisare quando stai per sbagliare; a fine partita c'è l'analisi mossa per mossa.
- **Eroe:** livelli, abilità, titoli e missioni del giorno.

## Come è calcolato l'Elo

Formula FIDE: tabella 8.1.2 dei punteggi attesi, coefficienti K 40, 20 e 10, regola dei 400 punti ([regolamento FIDE](https://handbook.fide.com/chapter/B022024)). Il risultato resta una **stima**, perché la forza degli avversari è approssimata. Un Elo ufficiale si ottiene solo in tornei omologati. Per quelli c'è un calcolatore nella scheda Eroe.

## Provare e compilare

Serve Node 20 o successivo.

```
node tools/serve.mjs www 5641        # apre l'app su http://localhost:5641
node tools/vless.mjs                 # controlla che le mosse delle lezioni siano legali
node tools/engcheck.mjs jobs         # controlla le soluzioni con Stockfish
node tools/build-apk.mjs             # crea l'APK
```

`build-apk.mjs` non usa Gradle. Vuole queste variabili d'ambiente: `JDK` (cartella del JDK 17), `BUILD_TOOLS` (build-tools 35), `ANDROID_JAR` (`android.jar` della piattaforma 35), `KEYSTORE` e `KEYSTORE_PASS_FILE`.

La chiave di firma non è nel repository. Per aggiornare l'app senza disinstallarla serve sempre la stessa chiave.

## Licenze

L'app si distribuisce sotto [GPL-3.0](LICENSE), perché include Stockfish.

- Stockfish 19 e [Stockfish.js](https://github.com/nmrugg/stockfish.js): GPL-3.0
- Pezzi cburnett di Colin M.L. Burnett, da [chessground](https://github.com/lichess-org/chessground): GPL-3.0
- [chess.js](https://github.com/jhlywa/chess.js) 1.4.0: BSD-2-Clause
- Enigmi: [database di Lichess](https://database.lichess.org/#puzzles), CC0
- Icone: [game-icons.net](https://game-icons.net), CC BY 3.0
- Font Grenze Gotisch e Alegreya Sans: OFL

Nessun legame con chess.com, Lichess o FIDE.
