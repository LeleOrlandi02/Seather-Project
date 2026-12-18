// File generato da build.py: non modificarlo a mano.
window.SEATHER_TASKS = {
  "repo": "LeleOrlandi02/Seather-Project",
  "generatedAt": "2026-12-18T08:59:22+00:00",
  "tasks": [
    {
      "number": 2,
      "title": ".gitignore, .gitattributes e Git LFS per Unity",
      "state": "open",
      "url": "https://github.com/LeleOrlandi02/Seather-Project/issues/2",
      "body": "## Obiettivo\r\n\r\nIl repository è pronto a ospitare un progetto Unity: i file generati dall'editor sono ignorati e gli asset binari finiscono in Git LFS.\r\n\r\n## Contesto\r\n\r\n- [README, Struttura del repository](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#struttura-del-repository)\r\n- Unity deve usare *Visible Meta Files* e serializzazione *Force Text*: si imposta nella #3, qui si prepara git.\r\n\r\n## Percorsi consentiti\r\n\r\n- `.gitignore`\r\n- `.gitattributes`\r\n\r\n## Contratto\r\n\r\nNessuno.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] `.gitignore` esclude, per il progetto in `Seather/`: `Library/`, `Temp/`, `Obj/`, `Build/`, `Builds/`, `Logs/`, `UserSettings/`, `MemoryCaptures/`, file generati dall'IDE (`*.csproj`, `*.sln`, `.vs/`, `.idea/`, `.vscode/`) e file di crash\r\n- [ ] `.gitattributes` normalizza i fine riga dei file di testo e serializza come testo le scene, i prefab e gli asset Unity (`*.unity`, `*.prefab`, `*.asset`, `*.meta`, `*.mat`, `*.anim`, `*.controller`)\r\n- [ ] `.gitattributes` traccia con LFS modelli (`*.fbx`, `*.obj`, `*.blend`), texture (`*.png`, `*.jpg`, `*.psd`, `*.exr`, `*.tga`), audio (`*.wav`, `*.ogg`, `*.mp3`) e video\r\n- [ ] `git lfs install` documentato nel README della #6 o nel corpo del commit\r\n- [ ] `git check-ignore` conferma che un file di esempio in `Seather/Library/` è ignorato\r\n\r\n## Fuori scope\r\n\r\n- Creare il progetto Unity (#3).\r\n- Spostare o modificare file esistenti.\r\n\r\n## Dipende da\r\n\r\nNessuna: si può iniziare subito.\r\n",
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
      "body": "## Obiettivo\r\n\r\nEsiste il progetto Unity di Seather nella cartella `Seather/`, configurato per la VR con OpenXR e XR Interaction Toolkit, che si apre senza errori.\r\n\r\n## Contesto\r\n\r\n- [ADR 0001: engine e stack](https://github.com/LeleOrlandi02/Seather-Project/blob/main/docs/decisions/0001-engine-e-stack.md)\r\n- [README, Stack tecnologico](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#stack-tecnologico)\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Packages/`\r\n- `Seather/ProjectSettings/`\r\n- `Seather/Assets/Settings/`\r\n- `Seather/Assets/XR/`\r\n- `README.md`, `README.en.md`, `README.es.md`, `README.zh-CN.md` (solo la riga sulla versione di Unity)\r\n\r\n## Contratto\r\n\r\nNessuno. Versione: Unity 6 LTS, la più recente disponibile al momento della task, annotata nei README.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Progetto creato dal template URP 3D in `Seather/`\r\n- [ ] Pacchetti installati: OpenXR Plugin, XR Plugin Management, XR Interaction Toolkit (sample *Starter Assets* e *XR Device Simulator* importati)\r\n- [ ] OpenXR attivo per Windows e Android, con il profilo di interazione dei controller Meta Quest\r\n- [ ] *Visible Meta Files* e *Force Text* attivi\r\n- [ ] Il progetto si apre senza errori in console e una scena vuota parte in Play Mode\r\n- [ ] `git status` dopo aver aperto e chiuso il progetto non mostra file indesiderati\r\n- [ ] La versione di Unity usata è scritta in tutti e quattro i README\r\n\r\n## Fuori scope\r\n\r\n- La struttura `Assets/_Seather/` e le assembly definition (#4).\r\n- Il rig XR del giocatore (#8).\r\n- Build per Quest.\r\n\r\n## Dipende da\r\n\r\n#2\r\n",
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
      "body": "## Obiettivo\r\n\r\nEsiste la struttura `Assets/_Seather/` descritta nel README, con un'assembly definition per modulo e le dipendenze tra moduli che vanno solo da Unity verso il Core.\r\n\r\n## Contesto\r\n\r\n- [ADR 0001, Principio architetturale: cuore C# puro](https://github.com/LeleOrlandi02/Seather-Project/blob/main/docs/decisions/0001-engine-e-stack.md)\r\n- [README, Architettura](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#architettura)\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Assets/_Seather/`\r\n\r\n## Contratto\r\n\r\nAssembly definition, con namespace radice uguale al nome:\r\n\r\n| Assembly | Cartella | Riferimenti consentiti |\r\n|---|---|---|\r\n| `Seather.Core` | `Core/Runtime/` | nessuno, `noEngineReferences: true` |\r\n| `Seather.Core.Tests` | `Core/Tests/` | `Seather.Core`, framework di test (solo Editor) |\r\n| `Seather.Unity` | `Unity/` | `Seather.Core` |\r\n| `Seather.XR` | `XR/` | `Seather.Core`, `Seather.Unity`, XR Interaction Toolkit |\r\n| `Seather.Avatars` | `Avatars/` | `Seather.Core`, `Seather.Unity`, `Seather.XR` |\r\n| `Seather.Hub` | `Hub/` | `Seather.Core`, `Seather.Unity`, `Seather.XR`, `Seather.Avatars` |\r\n| `Seather.Worlds` | `Worlds/` | `Seather.Core`, `Seather.Unity` |\r\n| `Seather.Editor` | `Editor/` | tutti i precedenti (solo Editor) |\r\n| `Seather.Tests` | `Tests/` | tutti i precedenti, framework di test |\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Tutte le cartelle e le assembly definition della tabella esistono\r\n- [ ] Il progetto compila senza errori né warning\r\n- [ ] Un riferimento da `Seather.Core` a `UnityEngine` o a un altro assembly produce un errore di compilazione (verificato e poi rimosso)\r\n- [ ] I test (anche vuoti) di `Seather.Core.Tests` e `Seather.Tests` compaiono nel Test Runner\r\n\r\n## Fuori scope\r\n\r\n- Codice oltre a eventuali file segnaposto.\r\n- Le prime interfacce del Core (#5).\r\n\r\n## Dipende da\r\n\r\n#3\r\n",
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
      "body": "## Obiettivo\r\n\r\nIl Core è una libreria C# pura, indipendente da Unity, con le prime interfacce di confine, i loro adattatori finti e i test.\r\n\r\n## Contesto\r\n\r\n- [ADR 0001, Principio architetturale: cuore C# puro](https://github.com/LeleOrlandi02/Seather-Project/blob/main/docs/decisions/0001-engine-e-stack.md)\r\n- [README, Architettura](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#architettura)\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Assets/_Seather/Core/`\r\n- `dotnet/` (eventuale progetto per eseguire i test del Core con `dotnet test`)\r\n\r\n## Contratto\r\n\r\nIn `Seather.Core`:\r\n\r\n```csharp\r\nnamespace Seather.Core.Ports {\r\n    /// Tempo di gioco, in secondi dall'avvio.\r\n    public interface IClock { double NowSeconds { get; } }\r\n\r\n    public interface ILogger {\r\n        void Info(string message);\r\n        void Warn(string message);\r\n        void Error(string message, System.Exception? exception = null);\r\n    }\r\n}\r\n\r\nnamespace Seather.Core.Domain {\r\n    /// Identificativo stabile di un giocatore.\r\n    public readonly record struct PlayerId(string Value);\r\n}\r\n```\r\n\r\nAdattatori finti in `Core/Runtime/Fakes/`: `FakeClock` (tempo impostabile e avanzabile a mano) e `MemoryLogger` (conserva i messaggi in memoria).\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Il Core compila senza nessun `using UnityEngine`\r\n- [ ] `FakeClock` e `MemoryLogger` sono deterministici e coperti da test\r\n- [ ] `PlayerId` rifiuta valori vuoti o nulli con un'eccezione specifica\r\n- [ ] Esiste una suite di test di contratto per `IClock` e `ILogger` riutilizzabile dagli adattatori Unity\r\n- [ ] I test passano dal Test Runner di Unity (Edit Mode)\r\n- [ ] Se si crea il progetto `dotnet/`, `dotnet test` esegue gli stessi test\r\n\r\n## Fuori scope\r\n\r\n- Adattatori Unity per `IClock` e `ILogger`.\r\n- Identità, sessioni o altri servizi (#12, #13).\r\n\r\n## Dipende da\r\n\r\n#4\r\n",
      "labels": [
        {
          "name": "area:core",
          "color": "5319e7"
        },
        {
          "name": "critical",
          "color": "b60205"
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
      "body": "## Obiettivo\r\n\r\nEsistono convenzioni di codice e di contribuzione scritte, applicate automaticamente dall'IDE dove possibile.\r\n\r\n## Contesto\r\n\r\n- [README, Flusso di lavoro](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#flusso-di-lavoro)\r\n\r\n## Percorsi consentiti\r\n\r\n- `.editorconfig`\r\n- `docs/CONTRIBUTING.md`\r\n- `.github/ISSUE_TEMPLATE/`\r\n- `.github/pull_request_template.md`\r\n\r\n## Contratto\r\n\r\nNessuno.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] `.editorconfig` definisce stile e naming per C# (indentazione, `var`, nomi di campi privati, nullable) e le impostazioni di base per Markdown, YAML e JSON\r\n- [ ] `docs/CONTRIBUTING.md` descrive: branch e nomi dei branch, Conventional Commits con gli scope del progetto, una PR per issue, sezioni della descrizione della PR, ADR, regole del confine Core/Unity, istruzioni per Git LFS\r\n- [ ] Il template delle issue ha le sezioni Obiettivo, Contesto, Percorsi consentiti, Contratto, Criteri di accettazione, Fuori scope, Dipende da\r\n- [ ] Il template delle PR ha le sezioni Cosa, Perché, Come è stato testato, Note e la riga `Closes #`\r\n- [ ] Aprire un file C# nell'IDE applica lo stile definito\r\n\r\n## Fuori scope\r\n\r\n- Modificare codice esistente per adeguarlo allo stile.\r\n- Workflow di CI (#7).\r\n\r\n## Dipende da\r\n\r\nNessuna: si può iniziare subito.\r\n",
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
      "body": "## Obiettivo\r\n\r\nOgni pull request esegue automaticamente i test e una build del progetto, e mostra il risultato nella PR.\r\n\r\n## Contesto\r\n\r\n- [ADR 0001](https://github.com/LeleOrlandi02/Seather-Project/blob/main/docs/decisions/0001-engine-e-stack.md)\r\n- GameCI: https://game.ci/docs/github/getting-started\r\n\r\n## Percorsi consentiti\r\n\r\n- `.github/workflows/` (escluso `pages.yml`)\r\n- `scripts/`\r\n\r\n## Contratto\r\n\r\nNessuno. Secret richiesti, da impostare a cura del proprietario del repository: `UNITY_LICENSE`, `UNITY_EMAIL`, `UNITY_PASSWORD`.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Un workflow esegue i test Edit Mode e Play Mode con GameCI su ogni PR verso `main`\r\n- [ ] Un workflow produce una build Windows del progetto\r\n- [ ] La cartella `Library` è in cache tra un'esecuzione e l'altra\r\n- [ ] Se esiste il progetto `dotnet/`, i test del Core girano anche con `dotnet test`, senza licenza Unity\r\n- [ ] I secret necessari sono documentati in `docs/CONTRIBUTING.md` o nel corpo del commit\r\n- [ ] Una PR di prova mostra i controlli di test e build\r\n\r\n## Fuori scope\r\n\r\n- Build Android per Quest.\r\n- Il workflow della mappa delle task (#18).\r\n\r\n## Dipende da\r\n\r\n#3, #5\r\n",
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
      "body": "## Obiettivo\r\n\r\nUn giocatore VR funziona senza visore: in Play Mode si guarda intorno, muove le mani e afferra un oggetto con mouse e tastiera.\r\n\r\n## Contesto\r\n\r\n- [README, Sviluppare senza visore](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#sviluppare-senza-visore)\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Assets/_Seather/XR/`\r\n- `Seather/Assets/Samples/`\r\n- `Seather/Assets/_Seather/Tests/`\r\n\r\n## Contratto\r\n\r\nPrefab `XRPlayerRig` in `XR/Prefabs/` (XR Origin con camera e due controller); scena di prova `XR/Scenes/XRSandbox.unity`.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] `XRPlayerRig` basato sui sample *Starter Assets* di XR Interaction Toolkit\r\n- [ ] XR Device Simulator si attiva da solo in Editor quando non c'è un visore collegato\r\n- [ ] `XRSandbox` ha un pavimento e almeno due oggetti afferrabili\r\n- [ ] Con mouse e tastiera si ruota la testa, si muovono le mani e si afferra e lascia un oggetto\r\n- [ ] Un test Play Mode verifica che il rig si crei nella scena con camera e due controller\r\n\r\n## Fuori scope\r\n\r\n- Locomozione (#11).\r\n- Avatar visibili (#14).\r\n- Rete.\r\n\r\n## Dipende da\r\n\r\n#4\r\n",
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
      "body": "## Obiettivo\r\n\r\nEsiste un design document della Piazza abbastanza preciso da costruirne il blockout.\r\n\r\n## Contesto\r\n\r\n- [README, L'hub: la Piazza](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#lhub-la-piazza)\r\n- Riferimento: Piazza della Repubblica, Roma\r\n\r\n## Percorsi consentiti\r\n\r\n- `docs/design/piazza.md`\r\n- `docs/design/img/`\r\n\r\n## Contratto\r\n\r\nNessuno.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Dimensioni e scala della piazza in metri\r\n- [ ] Fontana: diametro, altezza, piattaforma di spawn al centro, scalinata frontale (numero e dimensione dei gradini, adatti alla VR)\r\n- [ ] Direzione in cui guarda il giocatore allo spawn\r\n- [ ] Percorsi, punti di ritrovo e aree riservate ai futuri collegamenti verso i mondi\r\n- [ ] Uno schizzo in pianta in `docs/design/img/`\r\n- [ ] Note di comfort VR (altezze, pendenze, distanze di vista)\r\n\r\n## Fuori scope\r\n\r\n- Modelli 3D e materiali.\r\n- La scena Unity (#10).\r\n\r\n## Dipende da\r\n\r\nNessuna: si può iniziare subito.\r\n",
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
      "body": "## Obiettivo\r\n\r\nLa Piazza esiste in Unity in versione blockout (forme semplici) alla scala reale: si parte dalla fontana e si scende in piazza dalla scalinata.\r\n\r\n## Contesto\r\n\r\n- `docs/design/piazza.md` (#9)\r\n- [README, L'hub: la Piazza](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#lhub-la-piazza)\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Assets/_Seather/Hub/`\r\n- `Seather/Assets/_Seather/Tests/`\r\n\r\n## Contratto\r\n\r\nScena `Hub/Scenes/Piazza.unity`; componente `PlayerSpawnPoint` in `Hub/` che indica posizione e direzione di comparsa del giocatore.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Piazza, fontana, piattaforma di spawn e scalinata alle misure del design document\r\n- [ ] Il giocatore compare sulla piattaforma, rivolto verso la scalinata\r\n- [ ] Collisioni corrette: non si cade dalla fontana e si scendono le scale\r\n- [ ] Con il simulatore si arriva dalla fontana alla piazza\r\n- [ ] Un test Play Mode verifica che la scena contenga un solo `PlayerSpawnPoint`\r\n\r\n## Fuori scope\r\n\r\n- Grafica realistica (Fase 3).\r\n- Locomozione (#11).\r\n- Rete.\r\n\r\n## Dipende da\r\n\r\n#8, #9\r\n",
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
      "body": "## Obiettivo\r\n\r\nIl giocatore si muove nella Piazza in modo confortevole, con teletrasporto o movimento continuo e rotazione a scatti, secondo impostazioni definite nel Core.\r\n\r\n## Contesto\r\n\r\n- [README, Principi di design](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#principi-di-design) (comfort prima di tutto)\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Assets/_Seather/XR/`\r\n- `Seather/Assets/_Seather/Core/Runtime/Domain/Comfort/`\r\n- `Seather/Assets/_Seather/Core/Tests/`\r\n- `Seather/Assets/_Seather/Tests/`\r\n\r\n## Contratto\r\n\r\nNel Core:\r\n\r\n```csharp\r\nnamespace Seather.Core.Domain.Comfort {\r\n    public enum LocomotionMode { Teleport, Continuous }\r\n    public enum TurnMode { Snap, Smooth }\r\n\r\n    public sealed record ComfortSettings(\r\n        LocomotionMode Locomotion,\r\n        TurnMode Turn,\r\n        float SnapTurnDegrees,           // (0, 180]\r\n        float MoveSpeedMetersPerSecond,  // > 0\r\n        bool VignetteEnabled);\r\n}\r\n```\r\n\r\nValori predefiniti: teletrasporto, rotazione a scatti di 45°, 2 m/s, vignettatura attiva.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] `ComfortSettings` valida i valori e ha test nel Core\r\n- [ ] In `XR/` i provider di locomozione leggono le impostazioni da `ComfortSettings`\r\n- [ ] Teletrasporto e movimento continuo selezionabili; rotazione a scatti e continua\r\n- [ ] Vignettatura durante il movimento continuo, disattivabile\r\n- [ ] Si percorre tutta la Piazza, scalinata compresa, con entrambe le modalità\r\n- [ ] Nessun valore numerico scritto direttamente nei componenti\r\n\r\n## Fuori scope\r\n\r\n- Menu delle impostazioni in VR.\r\n- Salvataggio delle impostazioni tra le sessioni.\r\n\r\n## Dipende da\r\n\r\n#5, #8\r\n",
      "labels": [
        {
          "name": "area:xr",
          "color": "1d76db"
        },
        {
          "name": "critical",
          "color": "b60205"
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
      "body": "## Obiettivo\r\n\r\nOgni giocatore che avvia Seather ottiene un'identità stabile tramite un login anonimo, dietro un'interfaccia del Core.\r\n\r\n## Contesto\r\n\r\n- [README, Stack tecnologico](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#stack-tecnologico)\r\n- Unity Authentication: https://docs.unity.com/ugs/manual/authentication/manual/overview\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Assets/_Seather/Core/Runtime/Ports/IIdentityService.cs`\r\n- `Seather/Assets/_Seather/Core/Runtime/Fakes/`\r\n- `Seather/Assets/_Seather/Core/Tests/`\r\n- `Seather/Assets/_Seather/Unity/Adapters/Identity/`\r\n- `Seather/Assets/_Seather/Tests/`\r\n- `Seather/Packages/manifest.json`\r\n- `Seather/ProjectSettings/`\r\n\r\n## Contratto\r\n\r\n```csharp\r\nnamespace Seather.Core.Ports {\r\n    public interface IIdentityService {\r\n        bool IsSignedIn { get; }\r\n        PlayerId? Current { get; }\r\n        Task<PlayerId> SignInAsync(CancellationToken cancellationToken);\r\n        Task SignOutAsync();\r\n    }\r\n}\r\n```\r\n\r\nAdattatori: `FakeIdentityService` (Core, deterministico) e `UgsIdentityService` (Unity Authentication, login anonimo).\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Suite di test di contratto per `IIdentityService` nel Core\r\n- [ ] `FakeIdentityService` supera la suite di contratto\r\n- [ ] `UgsIdentityService` supera la suite di contratto (test marcati come \"servizi reali\", esclusi di default)\r\n- [ ] Ogni istanza ottiene lo stesso `PlayerId` tra un avvio e l'altro\r\n- [ ] Nessun token scritto nei log\r\n\r\n## Fuori scope\r\n\r\n- Account con email o piattaforme esterne.\r\n- Nome visibile sopra l'avatar (Fase 2).\r\n\r\n## Dipende da\r\n\r\n#5\r\n",
      "labels": [
        {
          "name": "area:network",
          "color": "d93f0b"
        },
        {
          "name": "critical",
          "color": "b60205"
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
      "body": "## Obiettivo\r\n\r\nPiù giocatori entrano nella stessa Piazza attraverso una sessione condivisa, dietro un'interfaccia del Core.\r\n\r\n## Contesto\r\n\r\n- [README, Architettura](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#architettura)\r\n- Netcode for GameObjects, Multiplayer Services (sessioni, Relay)\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Assets/_Seather/Core/Runtime/Ports/ISessionService.cs`\r\n- `Seather/Assets/_Seather/Core/Runtime/Domain/Sessions/`\r\n- `Seather/Assets/_Seather/Core/Runtime/Fakes/`\r\n- `Seather/Assets/_Seather/Core/Tests/`\r\n- `Seather/Assets/_Seather/Unity/Adapters/Sessions/`\r\n- `Seather/Assets/_Seather/Tests/`\r\n- `Seather/Packages/manifest.json`\r\n\r\n## Contratto\r\n\r\n```csharp\r\nnamespace Seather.Core.Domain.Sessions {\r\n    public sealed record SessionOptions(int MaxPlayers);\r\n    public sealed record SessionInfo(string Code, PlayerId Host, IReadOnlyList<PlayerId> Players);\r\n}\r\n\r\nnamespace Seather.Core.Ports {\r\n    public interface ISessionService {\r\n        SessionInfo? Current { get; }\r\n        Task<SessionInfo> CreateAsync(SessionOptions options, CancellationToken cancellationToken);\r\n        Task<SessionInfo> JoinAsync(string code, CancellationToken cancellationToken);\r\n        Task LeaveAsync();\r\n        event Action<PlayerId> PlayerJoined;\r\n        event Action<PlayerId> PlayerLeft;\r\n    }\r\n}\r\n```\r\n\r\nAdattatori: `FakeSessionService` (Core, in memoria) e `UgsSessionService` (Multiplayer Services + Relay + Netcode for GameObjects).\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Suite di test di contratto per `ISessionService`, superata da entrambi gli adattatori\r\n- [ ] Un giocatore crea una sessione e ottiene un codice; un secondo giocatore entra con quel codice\r\n- [ ] Ingresso, uscita e disconnessione generano gli eventi corretti\r\n- [ ] Il numero massimo di giocatori viene dalla configurazione\r\n- [ ] Provato con due istanze in Multiplayer Play Mode\r\n\r\n## Fuori scope\r\n\r\n- Avatar di rete (#14).\r\n- Server dedicati.\r\n- Elenco pubblico delle sessioni.\r\n\r\n## Dipende da\r\n\r\n#12\r\n",
      "labels": [
        {
          "name": "area:network",
          "color": "d93f0b"
        },
        {
          "name": "critical",
          "color": "b60205"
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
      "body": "## Obiettivo\r\n\r\nIn una sessione condivisa ogni giocatore vede gli altri come avatar semplici (testa e mani) che si muovono in modo fluido.\r\n\r\n## Contesto\r\n\r\n- [README, Architettura, Avatar di rete](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#architettura)\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Assets/_Seather/Avatars/`\r\n- `Seather/Assets/_Seather/Tests/`\r\n\r\n## Contratto\r\n\r\nPrefab `NetworkAvatar` in `Avatars/Prefabs/` (testa + due mani); componente `NetworkAvatarSync` che sincronizza le posizioni dal rig XR locale verso gli altri client.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Un `NetworkAvatar` viene creato per ogni giocatore che entra e rimosso quando esce\r\n- [ ] Posizione e rotazione di testa e mani sincronizzate con interpolazione\r\n- [ ] Il proprio avatar non ostruisce la vista locale\r\n- [ ] Frequenza di invio e parametri di interpolazione presi dalla configurazione\r\n- [ ] Provato con almeno due giocatori in Multiplayer Play Mode\r\n\r\n## Fuori scope\r\n\r\n- Personalizzazione dell'avatar (Fase 2).\r\n- Corpo completo e animazioni.\r\n- Voce.\r\n\r\n## Dipende da\r\n\r\n#8, #13\r\n",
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
      "body": "## Obiettivo\r\n\r\nNella Piazza c'è un primo oggetto condiviso che un giocatore può afferrare, lanciare e passare a un altro, e tutti vedono la stessa cosa.\r\n\r\n## Contesto\r\n\r\n- [README, Principi di design](https://github.com/LeleOrlandi02/Seather-Project/blob/main/README.md#principi-di-design) (interattività totale, server autoritativo)\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Assets/_Seather/Hub/Interactables/`\r\n- `Seather/Assets/_Seather/Tests/`\r\n\r\n## Contratto\r\n\r\nComponente `NetworkGrabbable` in `Hub/Interactables/`: un oggetto afferrabile in VR, sincronizzato in rete, con trasferimento della proprietà al giocatore che lo afferra.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] L'oggetto è presente nella Piazza per tutti i giocatori\r\n- [ ] Chi lo afferra ne diventa proprietario; gli altri lo vedono muoversi\r\n- [ ] Lanciato, segue una fisica coerente su tutti i client\r\n- [ ] Un altro giocatore può raccoglierlo e passarlo di nuovo\r\n- [ ] Provato con almeno due giocatori in Multiplayer Play Mode\r\n\r\n## Fuori scope\r\n\r\n- Più tipi di oggetti.\r\n- Inventario.\r\n- Persistenza dell'oggetto tra le sessioni.\r\n\r\n## Dipende da\r\n\r\n#10, #14\r\n",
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
      "body": "## Obiettivo\r\n\r\nCon un solo editor si possono avviare almeno tre giocatori nella stessa Piazza e seguire uno scenario di prova documentato.\r\n\r\n## Contesto\r\n\r\n- Multiplayer Play Mode: https://docs.unity3d.com/Packages/com.unity.multiplayer.playmode@latest\r\n\r\n## Percorsi consentiti\r\n\r\n- `Seather/Packages/manifest.json`\r\n- `Seather/ProjectSettings/`\r\n- `docs/testing/multiplayer.md`\r\n\r\n## Contratto\r\n\r\nNessuno.\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Multiplayer Play Mode configurato con almeno tre giocatori virtuali\r\n- [ ] `docs/testing/multiplayer.md` descrive lo scenario: avvio, creazione e accesso alla sessione, avatar, interazione, disconnessione\r\n- [ ] Lo scenario è stato eseguito una volta e l'esito è nel corpo del commit\r\n\r\n## Fuori scope\r\n\r\n- Test automatici di rete.\r\n- Test su più computer.\r\n\r\n## Dipende da\r\n\r\n#13\r\n",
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
      "body": "## Obiettivo\r\n\r\nLa mappa delle task si aggiorna da sola ogni 15 minuti e ha un tasto \"Aggiorna\", così rispecchia sempre le issue di GitHub.\r\n\r\n## Contesto\r\n\r\n- `tools/task-map/README.md`\r\n- Mappa online: https://leleorlandi02.github.io/Seather-Project/\r\n- Il workflow attuale usa azioni basate su Node.js 20, in dismissione su GitHub Actions\r\n\r\n## Percorsi consentiti\r\n\r\n- `tools/task-map/`\r\n- `.github/workflows/pages.yml`\r\n\r\n## Contratto\r\n\r\nNessuna interfaccia di codice. Punti da decidere nella task, da scrivere nel corpo del commit:\r\n\r\n- **Come funziona il tasto.** Con un sito statico può (a) rileggere i dati già pubblicati, oppure (b) avviare il workflow di aggiornamento (`workflow_dispatch`), che richiede un token GitHub: **mai** nel codice della pagina.\r\n- Ora che il repository è pubblico, la pagina potrebbe anche leggere le API di GitHub direttamente dal browser: valutare i limiti di richieste senza autenticazione (60 all'ora per visitatore).\r\n\r\n## Criteri di accettazione\r\n\r\n- [ ] Il workflow `pages.yml` ha anche un `schedule` ogni 15 minuti, esegue `build.py` e ripubblica la pagina\r\n- [ ] Esecuzione manuale possibile da *Actions → Run workflow*\r\n- [ ] Tasto \"Aggiorna\" nella pagina, con indicazione dell'aggiornamento in corso\r\n- [ ] La pagina carica i dati nuovi senza ricaricare il browser a mano, mantenendo la task selezionata\r\n- [ ] Data e ora dell'ultimo aggiornamento sempre visibili\r\n- [ ] Le azioni del workflow aggiornate a versioni compatibili con Node.js 24\r\n- [ ] Chiudere o modificare un'issue, o una sua dipendenza, si riflette sulla mappa entro 15 minuti senza interventi manuali\r\n\r\n## Fuori scope\r\n\r\n- Cambiare l'aspetto o la disposizione della mappa.\r\n- Board di GitHub Projects.\r\n\r\n## Dipende da\r\n\r\nNessuna: si può iniziare subito.\r\n",
      "labels": [
        {
          "name": "area:infra",
          "color": "6e7781"
        }
      ],
      "milestone": null,
      "milestoneNumber": null,
      "assignees": [
        "LeleOrlandi02"
      ],
      "blockedBy": []
    }
  ]
};
