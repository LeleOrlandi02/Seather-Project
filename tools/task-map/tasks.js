// File generato da build.py: non modificarlo a mano.
window.SEATHER_TASKS = {
  "repo": "LeleOrlandi02/Seather-Project",
  "generatedAt": "2026-12-18T08:41:31+00:00",
  "tasks": [
    {
      "number": 2,
      "title": ".gitignore, .gitattributes e Git LFS per Unity",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/2",
      "body": "Preparare il repository a ospitare un progetto Unity prima di crearlo.\n\n**Da fare**\n- `.gitignore` per Unity (Library, Temp, Obj, Build, Logs, UserSettings, file dell'IDE)\n- `.gitattributes` con normalizzazione dei fine riga e tracciamento LFS per asset binari (modelli, texture, audio)\n- Installare e inizializzare Git LFS\n- Unity in modalità *Visible Meta Files* e *Force Text* per la serializzazione\n\n**Fatto quando**\n- Un progetto Unity aperto e chiuso non lascia file non tracciati indesiderati\n- Gli asset binari finiscono in LFS",
      "labels": [
        {
          "name": "area:infra",
          "color": "6e7781"
        }
      ],
      "milestone": "Fase 0: Fondamenta",
      "milestoneNumber": 1,
      "assignees": [],
      "blockedBy": []
    },
    {
      "number": 3,
      "title": "Creare il progetto Unity 6 con URP, OpenXR e XR Interaction Toolkit",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/3",
      "body": "Creare il progetto Unity nella cartella `Seather/`.\n\n**Da fare**\n- Unity 6 LTS, template URP 3D\n- Pacchetti: OpenXR Plugin, XR Plugin Management, XR Interaction Toolkit (con sample *Starter Assets* e *XR Device Simulator*)\n- OpenXR attivo per Windows (PC VR) e Android (Quest), con i profili di interazione dei controller Meta Quest\n- Versione di Unity annotata nel README\n\n**Fatto quando**\n- Il progetto si apre senza errori e una scena vuota parte in Play Mode",
      "labels": [
        {
          "name": "area:unity",
          "color": "0e8a16"
        },
        {
          "name": "area:xr",
          "color": "1d76db"
        }
      ],
      "milestone": "Fase 0: Fondamenta",
      "milestoneNumber": 1,
      "assignees": [],
      "blockedBy": [
        2
      ]
    },
    {
      "number": 4,
      "title": "Struttura delle cartelle e assembly definition",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/4",
      "body": "Creare la struttura `Assets/_Seather/` descritta nel README, con un assembly definition per modulo.\n\n**Da fare**\n- Cartelle: `Core/Runtime`, `Core/Tests`, `Unity`, `XR`, `Avatars`, `Hub`, `Worlds`, `Editor`, `Tests`\n- Un `.asmdef` per ognuna, con namespace `Seather.*`\n- Dipendenze solo nella direzione consentita: Unity/XR/Hub → Core, mai Core → Unity\n\n**Fatto quando**\n- Il progetto compila e un riferimento dal Core verso un modulo Unity dà errore di compilazione",
      "labels": [
        {
          "name": "area:core",
          "color": "5319e7"
        },
        {
          "name": "area:unity",
          "color": "0e8a16"
        }
      ],
      "milestone": "Fase 0: Fondamenta",
      "milestoneNumber": 1,
      "assignees": [],
      "blockedBy": [
        3
      ]
    },
    {
      "number": 5,
      "title": "Seather Core: assembly C# puro e primi test",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/5",
      "body": "Impostare il Core come libreria C# indipendente da Unity (vedi ADR 0001).\n\n**Da fare**\n- `Seather.Core.asmdef` con `noEngineReferences: true`\n- Prime interfacce di confine (es. tempo, log) e un primo tipo di dominio semplice\n- Test di unità con Unity Test Framework (Edit Mode)\n- Valutare un progetto `.csproj` parallelo per eseguire gli stessi test con `dotnet test`, anche in CI\n\n**Fatto quando**\n- Il Core compila senza nessun `using UnityEngine`\n- I test passano dal Test Runner di Unity",
      "labels": [
        {
          "name": "area:core",
          "color": "5319e7"
        }
      ],
      "milestone": "Fase 0: Fondamenta",
      "milestoneNumber": 1,
      "assignees": [],
      "blockedBy": [
        4
      ]
    },
    {
      "number": 6,
      "title": "Convenzioni di codice e CONTRIBUTING",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/6",
      "body": "Fissare le convenzioni prima che il codice cresca.\n\n**Da fare**\n- `.editorconfig` per C# (stile, naming, formattazione)\n- `docs/CONTRIBUTING.md`: branch, Conventional Commits, PR, ADR, regole del confine Core/Unity\n- Template per issue e pull request in `.github/`\n\n**Fatto quando**\n- L'IDE applica automaticamente lo stile definito",
      "labels": [
        {
          "name": "area:infra",
          "color": "6e7781"
        },
        {
          "name": "area:docs",
          "color": "0075ca"
        }
      ],
      "milestone": "Fase 0: Fondamenta",
      "milestoneNumber": 1,
      "assignees": [],
      "blockedBy": []
    },
    {
      "number": 7,
      "title": "CI: test e build con GitHub Actions e GameCI",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/7",
      "body": "Automatizzare i controlli su ogni pull request.\n\n**Da fare**\n- Workflow per i test del Core (Edit Mode, ed eventualmente `dotnet test`)\n- Workflow GameCI per test Play Mode e build Windows\n- Cache della cartella `Library`\n\n**Nota**\n- GameCI richiede la licenza Unity salvata come secret del repository (`UNITY_LICENSE`, `UNITY_EMAIL`, `UNITY_PASSWORD`): questo passaggio va fatto dal proprietario del repository\n\n**Fatto quando**\n- Una PR mostra i controlli di test e build",
      "labels": [
        {
          "name": "area:infra",
          "color": "6e7781"
        }
      ],
      "milestone": "Fase 0: Fondamenta",
      "milestoneNumber": 1,
      "assignees": [],
      "blockedBy": [
        3,
        5
      ]
    },
    {
      "number": 8,
      "title": "Rig XR utilizzabile con XR Device Simulator",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/8",
      "body": "Avere un giocatore VR funzionante senza visore.\n\n**Da fare**\n- XR Origin con camera e due controller (dai sample di XR Interaction Toolkit)\n- XR Device Simulator attivo in editor quando non c'è un visore collegato\n- Scena di test con pavimento e qualche oggetto da afferrare\n\n**Fatto quando**\n- In Play Mode si può guardarsi intorno, muovere le mani e afferrare un oggetto con mouse e tastiera",
      "labels": [
        {
          "name": "area:xr",
          "color": "1d76db"
        }
      ],
      "milestone": "Fase 0: Fondamenta",
      "milestoneNumber": 1,
      "assignees": [],
      "blockedBy": [
        4
      ]
    },
    {
      "number": 9,
      "title": "Design document della Piazza",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/9",
      "body": "Descrivere l'hub prima di costruirlo, in `docs/design/piazza.md`.\n\n**Da fare**\n- Dimensioni e scala della piazza (riferimento: Piazza della Repubblica, Roma)\n- Fontana: altezza, piattaforma di spawn al centro, scalinata frontale\n- Percorsi, punti di ritrovo, aree future per i collegamenti ai mondi\n- Schizzo in pianta\n\n**Fatto quando**\n- Il documento basta per costruire il blockout",
      "labels": [
        {
          "name": "area:hub",
          "color": "fbca04"
        },
        {
          "name": "area:docs",
          "color": "0075ca"
        }
      ],
      "milestone": "Fase 1: La Piazza multiplayer",
      "milestoneNumber": 2,
      "assignees": [],
      "blockedBy": []
    },
    {
      "number": 10,
      "title": "Blockout della Piazza: fontana, piattaforma di spawn, scalinata",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/10",
      "body": "Costruire la Piazza con forme semplici, alla scala reale.\n\n**Da fare**\n- Piazza circolare, fontana rialzata, piattaforma di spawn al centro, scalinata davanti al punto di spawn\n- Collisioni corrette (si scende la scalinata camminando)\n- Il giocatore appare sulla piattaforma rivolto verso la scalinata\n\n**Fatto quando**\n- Con il simulatore si parte dalla fontana e si arriva in piazza scendendo le scale",
      "labels": [
        {
          "name": "area:hub",
          "color": "fbca04"
        }
      ],
      "milestone": "Fase 1: La Piazza multiplayer",
      "milestoneNumber": 2,
      "assignees": [],
      "blockedBy": [
        8,
        9
      ]
    },
    {
      "number": 11,
      "title": "Locomozione VR: teletrasporto, movimento continuo, rotazione a scatti",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/11",
      "body": "Permettere di muoversi nella Piazza in modo confortevole.\n\n**Da fare**\n- Teletrasporto e movimento continuo, selezionabili\n- Rotazione a scatti (e opzionalmente continua)\n- Opzioni di comfort (es. vignettatura durante il movimento)\n- La logica delle impostazioni del giocatore vive nel Core\n\n**Fatto quando**\n- Si percorre tutta la Piazza, scalinata compresa, con entrambe le modalità",
      "labels": [
        {
          "name": "area:xr",
          "color": "1d76db"
        }
      ],
      "milestone": "Fase 1: La Piazza multiplayer",
      "milestoneNumber": 2,
      "assignees": [],
      "blockedBy": [
        5,
        8
      ]
    },
    {
      "number": 12,
      "title": "Login anonimo con Unity Authentication",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/12",
      "body": "Dare un'identità a ogni giocatore che si collega.\n\n**Da fare**\n- Collegare il progetto a Unity Gaming Services\n- Accesso anonimo all'avvio\n- Interfaccia di identità nel Core, implementazione UGS nel livello Unity\n\n**Fatto quando**\n- Ogni istanza ottiene un ID giocatore stabile tra un avvio e l'altro",
      "labels": [
        {
          "name": "area:network",
          "color": "d93f0b"
        }
      ],
      "milestone": "Fase 1: La Piazza multiplayer",
      "milestoneNumber": 2,
      "assignees": [],
      "blockedBy": [
        5
      ]
    },
    {
      "number": 13,
      "title": "Sessione condivisa: creazione e accesso",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/13",
      "body": "Far entrare più giocatori nella stessa Piazza.\n\n**Da fare**\n- Netcode for GameObjects + Unity Transport\n- Creazione e accesso a una sessione tramite Multiplayer Sessions/Relay\n- Gestione di ingresso, uscita e disconnessione\n\n**Fatto quando**\n- Due istanze entrano nella stessa sessione e vedono lo stesso mondo",
      "labels": [
        {
          "name": "area:network",
          "color": "d93f0b"
        }
      ],
      "milestone": "Fase 1: La Piazza multiplayer",
      "milestoneNumber": 2,
      "assignees": [],
      "blockedBy": [
        12
      ]
    },
    {
      "number": 14,
      "title": "Avatar di rete: testa e mani visibili agli altri",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/14",
      "body": "Far vedere i giocatori tra loro.\n\n**Da fare**\n- Avatar semplice (testa + mani) generato per ogni giocatore\n- Sincronizzazione delle posizioni di testa e mani con interpolazione\n- Il proprio avatar non ostruisce la vista locale\n\n**Fatto quando**\n- Ogni giocatore vede gli altri muovere testa e mani in modo fluido",
      "labels": [
        {
          "name": "area:xr",
          "color": "1d76db"
        },
        {
          "name": "area:network",
          "color": "d93f0b"
        }
      ],
      "milestone": "Fase 1: La Piazza multiplayer",
      "milestoneNumber": 2,
      "assignees": [],
      "blockedBy": [
        8,
        13
      ]
    },
    {
      "number": 15,
      "title": "Prima interazione condivisa: un oggetto da afferrare e passare",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/15",
      "body": "Prima interazione multiplayer nella Piazza.\n\n**Da fare**\n- Oggetto afferrabile sincronizzato in rete\n- Trasferimento della proprietà quando un altro giocatore lo prende\n- Fisica coerente tra i client\n\n**Fatto quando**\n- Un giocatore lancia l'oggetto, un altro lo raccoglie, e tutti vedono la stessa cosa",
      "labels": [
        {
          "name": "area:xr",
          "color": "1d76db"
        },
        {
          "name": "area:network",
          "color": "d93f0b"
        },
        {
          "name": "area:hub",
          "color": "fbca04"
        }
      ],
      "milestone": "Fase 1: La Piazza multiplayer",
      "milestoneNumber": 2,
      "assignees": [],
      "blockedBy": [
        10,
        14
      ]
    },
    {
      "number": 16,
      "title": "Test multi-istanza con Multiplayer Play Mode",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/16",
      "body": "Rendere semplice testare il multiplayer da soli.\n\n**Da fare**\n- Configurare Multiplayer Play Mode con più giocatori virtuali\n- Scenario di test documentato (connessione, avatar, interazione, disconnessione)\n\n**Fatto quando**\n- Con un solo editor si avviano almeno 3 giocatori nella stessa Piazza",
      "labels": [
        {
          "name": "area:network",
          "color": "d93f0b"
        },
        {
          "name": "area:infra",
          "color": "6e7781"
        }
      ],
      "milestone": "Fase 1: La Piazza multiplayer",
      "milestoneNumber": 2,
      "assignees": [],
      "blockedBy": [
        13
      ]
    },
    {
      "number": 18,
      "title": "Mappa delle task viva: aggiornamento automatico ogni 15 minuti e tasto Aggiorna",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/18",
      "body": "Rendere la mappa delle task (`tools/task-map`) una pagina \"viva\", sempre allineata alle issue di GitHub.\n\n**Da fare**\n- Aggiornamento automatico dei dati **ogni 15 minuti** (es. workflow GitHub Actions con `schedule`, che esegue `build.py` e ripubblica la pagina)\n- **Tasto \"Aggiorna\"** nella pagina per forzare l'aggiornamento quando serve\n- In pagina: data e ora dell'ultimo aggiornamento e indicazione di un aggiornamento in corso\n- La pagina ricarica i nuovi dati da sola, senza dover ricaricare il browser a mano\n- Raggiungibile con un clic dalla sezione *About* del repository\n\n**Punti da decidere**\n- **Dove pubblicarla.** Il repository è privato: GitHub Pages per un repository privato richiede un piano a pagamento e il sito sarebbe comunque pubblico. Le alternative sono rendere pubblico il repository o usare un hosting con accesso protetto.\n- **Come funziona il tasto.** Con un sito statico il tasto può (a) rileggere i dati già pubblicati, oppure (b) avviare il workflow di aggiornamento (`workflow_dispatch`), che però richiede un token GitHub: non va mai inserito nel codice della pagina.\n- Limiti delle API di GitHub e ritardi di `schedule` di GitHub Actions (le esecuzioni pianificate possono partire in ritardo).\n\n**Fatto quando**\n- Chiudere o modificare un'issue, o una sua dipendenza, si riflette sulla mappa entro 15 minuti senza interventi manuali\n- Il tasto \"Aggiorna\" porta la mappa allo stato attuale delle issue\n",
      "labels": [
        {
          "name": "area:infra",
          "color": "6e7781"
        }
      ],
      "milestone": null,
      "milestoneNumber": null,
      "assignees": [],
      "blockedBy": []
    }
  ]
};
