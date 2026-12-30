# Regno 64 online

L'arbitro delle partite tra giocatori. Controlla mosse, orologi, risultati ed Elo: l'app mostra soltanto.

- `src/arbitro.js`: tutte le regole, senza rete né disco
- `src/worker.js`: lo stesso arbitro su Cloudflare (Worker, un Durable Object con SQLite)
- `locale.mjs`: lo stesso arbitro sul PC, insieme all'app in `../www`

## Provare in due
`npm install` e `npm run locale`, poi apri `http://localhost:5641/` e, in un'altra scheda, `http://127.0.0.1:5641/`: per il browser sono due giocatori diversi.
Da un telefono sulla stessa rete: avvia con `RETE=1` e apri `http://<indirizzo del PC>:5641/`.

## Pubblicare
Serve un account Cloudflare. `npm install`, `npx wrangler login`, `npm run pubblica`. L'indirizzo ottenuto, con `wss://` e `/gioco` in fondo, va in `SERVER` dentro `../www/online.js`, poi si ricrea l'APK. In alternativa ogni giocatore lo incolla nella schermata "Contro una persona".
Prima dell'uso pubblico: con molti giocatori insieme conviene dividere la sala in più oggetti.

## Regole
| | Allenamento | Competitiva |
|---|---|---|
| Elo | non cambia | FIDE 8.1.2, K 40/20/10, scarto massimo 400 |
| Tempo | libero, 10+5, 15+10 | 5+3, 10+5, 15+10 |
| Ritirare la mossa | se l'altro accetta | mai |
| Chi si scollega | 10 minuti, poi annullata | 60 secondi, poi persa |

Elo di partenza 1400, provvisorio per 5 partite. Al massimo due competitive al giorno con la stessa persona. Una partita con meno di due mosse non conta.
L'Elo usa la formula FIDE ma vale dentro l'app: non è un rating FIDE. L'arbitro non riconosce chi si fa suggerire le mosse da un motore.

## Prove
`npm run prove`; contro un server acceso: `node prove/cf.mjs ws://127.0.0.1:8799/gioco`.
Su Windows, se il percorso è lungo: `npx wrangler dev --persist-to C:/temp/r64`.
