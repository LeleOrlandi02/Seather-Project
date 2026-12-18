# Mappa delle task

Una pagina che mostra tutte le issue di Seather come una mappa: ogni riquadro è un'issue, ogni freccia va da una task a quella che sblocca.

**Online:** https://leleorlandi02.github.io/Seather-Project/ (link anche nella sezione *About* del repository).

- **Clic su una task**: si apre il pannello con descrizione, fase, etichette, dipendenze e link all'issue su GitHub.
- **Passaggio del mouse**: evidenzia la catena di task collegate (quelle da cui dipende e quelle che sblocca).
- **Stato**:
  - *pronta*: tutte le dipendenze sono completate e si può iniziare (barra sinistra col colore della fase);
  - *bloccata*: almeno una dipendenza è ancora aperta; il riquadro ha il **lato sinistro rosso** e un **lucchetto** nell'angolo in alto a destra, e passandoci sopra si vede da quali issue è bloccata;
  - *completata*: issue chiusa; il riquadro è **verde**.
- **Link diretto a una task**: `index.html#5` apre direttamente l'issue #5.
- **Tasto Aggiorna**: ricarica i dati pubblicati senza ricaricare la pagina e lascia aperta la task selezionata. La pagina lo fa anche da sola ogni 5 minuti e quando si torna sulla scheda. In alto a destra ci sono data e ora dei dati.

## Da dove vengono i dati

Dalle issue di GitHub, che restano l'unica fonte di verità:

- titolo, descrizione, milestone, etichette e stato delle issue
- le **dipendenze native di GitHub** ("Blocked by" / "Blocking", nella barra laterale di ogni issue)

Per aggiungere o cambiare una dipendenza basta modificarla sull'issue in GitHub: la mappa online si aggiorna da sola (vedi [Pubblicazione](#pubblicazione)).

## Aggiornare i dati

Serve la CLI `gh` autenticata sul repository.

```powershell
python tools/task-map/build.py
```

Lo script scrive `tasks.js` accanto a `index.html`. Serve solo per la copia locale: quella online viene rigenerata dal workflow.

## Aprire la mappa

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory tools/task-map
```

Poi apri http://127.0.0.1:8765 nel browser. Funziona anche aprendo direttamente `index.html` con doppio clic.

## Pubblicazione

Il workflow `.github/workflows/pages.yml` esegue `build.py` e pubblica questa cartella su GitHub Pages:

- **ogni 15 minuti** (`schedule`), così chiudere o modificare un'issue, o una sua dipendenza, arriva sulla mappa senza interventi manuali;
- a ogni modifica di `tools/task-map/` o del workflow su `main`;
- a mano, da *Actions → Pubblica la mappa delle task → Run workflow*.

I dati vengono letti con il token del workflow (`GITHUB_TOKEN`, permesso `issues: read`): nessun token finisce nella pagina.

Il tasto *Aggiorna* rilegge i dati già pubblicati e non avvia il workflow, perché farlo da un sito statico richiederebbe un token nella pagina. Leggere le API di GitHub direttamente dal browser è stato scartato: senza autenticazione il limite è di 60 richieste all'ora per visitatore, e ogni aggiornamento ne richiede una più una per issue.

GitHub può ritardare le esecuzioni pianificate di qualche minuto e le sospende dopo 60 giorni senza attività sul repository: in quel caso vanno riattivate da *Actions*.
