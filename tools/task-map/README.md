# Mappa delle task

Una pagina che mostra tutte le issue di Seather come una mappa: ogni riquadro è un'issue, ogni freccia va da una task a quella che sblocca.

**Online:** https://leleorlandi02.github.io/Seather-Project/ (link anche nella sezione *About* del repository).

- **Clic su una task**: si apre il pannello con descrizione, fase, etichette, dipendenze e link all'issue su GitHub.
- **Passaggio del mouse**: evidenzia la catena di task collegate (quelle da cui dipende e quelle che sblocca).
- **Stato**: *pronta* = tutte le dipendenze sono completate e si può iniziare; *in attesa* = manca ancora qualcosa; *completata* = issue chiusa.
- **Link diretto a una task**: `index.html#5` apre direttamente l'issue #5.

## Da dove vengono i dati

Dalle issue di GitHub, che restano l'unica fonte di verità:

- titolo, descrizione, milestone, etichette e stato delle issue
- le **dipendenze native di GitHub** ("Blocked by" / "Blocking", nella barra laterale di ogni issue)

Per aggiungere o cambiare una dipendenza basta modificarla sull'issue in GitHub e rigenerare i dati.

## Aggiornare i dati

Serve la CLI `gh` autenticata sul repository.

```powershell
python tools/task-map/build.py
```

Lo script scrive `tasks.js` accanto a `index.html`.

## Aprire la mappa

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory tools/task-map
```

Poi apri http://127.0.0.1:8765 nel browser. Funziona anche aprendo direttamente `index.html` con doppio clic.

## Pubblicazione

Il workflow `.github/workflows/pages.yml` pubblica questa cartella su GitHub Pages a ogni modifica su `main` (oppure a mano, da *Actions → Pubblica la mappa delle task → Run workflow*).

Per ora la pagina mostra i dati dell'ultima esecuzione di `build.py` committata (data e ora sono in alto a destra). L'aggiornamento automatico è l'issue #18.
