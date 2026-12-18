# Mappa delle task

Una pagina che mostra tutte le issue di Seather come una mappa: ogni riquadro è un'issue, ogni freccia va da una task a quella che sblocca.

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

## Note

Il repository è privato, quindi la pagina non legge GitHub in tempo reale: mostra i dati dell'ultima esecuzione di `build.py` (data e ora sono in alto a destra).
