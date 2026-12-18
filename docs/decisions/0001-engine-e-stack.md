# ADR 0001: Engine e stack tecnologico

- **Stato:** accettata
- **Data:** 2026-12-18

## Contesto

Seather è un metaverso **solo VR**, multiplayer, composto da un hub centrale e da tanti mondi con regole di realtà diverse (stile visivo, fisica, dimensionalità).

Vincoli:

- Sviluppatore singolo, laureato in Ingegneria Informatica: conosce bene Unity, C, Java, Python e JavaScript, C++ a livello medio.
- Nessun visore disponibile per ora: lo sviluppo iniziale deve poter procedere senza.
- Macchina di sviluppo: portatile con AMD Ryzen AI Max+ 388 e GPU integrata Radeon 8060S, adeguata per l'editor e per PC VR.
- Priorità: codice solido e libertà architetturale, non un risultato visivo immediato.

## Opzioni considerate

### Unity 6
- ✅ Già conosciuto; C# vicino a Java.
- ✅ L'ecosistema VR più maturo: OpenXR, XR Interaction Toolkit, supporto Meta Quest di prima classe.
- ✅ XR Device Simulator: si sviluppa in VR anche senza visore.
- ✅ Multiplayer integrato (Netcode for GameObjects, Unity Gaming Services, Multiplayer Play Mode).
- ✅ Scene e assembly separati facilitano il modello "un mondo = un modulo" con rendering e fisica propri.
- ⚠️ Grafica realistica ottenibile ma con più lavoro rispetto a Unreal.

### Unreal Engine 5
- ✅ Grafica realistica di altissimo livello, networking autoritativo maturo.
- ❌ C++ di Unreal e Blueprints da imparare da zero, iterazione più lenta.
- ❌ Pesante sul portatile e sui visori standalone; le funzioni più realistiche (Lumen, Nanite) in VR sono limitate.

### Godot 4
- ✅ Open source, leggero, OpenXR supportato.
- ❌ Ecosistema VR e multiplayer molto meno maturo; meno strumenti per lavorare senza visore.

### Engine proprietario (scritto da zero)
- ✅ Controllo totale su ogni aspetto.
- ❌ Rendering stereo, OpenXR, fisica, audio spaziale, rete, pipeline degli asset, editor e build per Quest andrebbero scritti da zero: anni di lavoro per una persona sola prima di arrivare all'hub.
- ➡️ Scartato come base di Seather; resta possibile come progetto di studio separato.

## Decisione

**Unity 6 LTS** con:

- **URP** come pipeline di rendering (un'unica pipeline per PC VR e Quest standalone)
- **OpenXR** + **XR Interaction Toolkit** per la VR
- **Netcode for GameObjects** + **Unity Transport** per il multiplayer
- **Unity Gaming Services** (Authentication, Multiplayer Sessions/Relay) per login e connessione
- **Unity Test Framework** e **GitHub Actions + GameCI** per test e CI
- **Meta Quest 3 / 3S** come visore di riferimento, prima via PC VR (Link) e poi standalone

### Principio architetturale: cuore C# puro

Unity è la **base esecutiva**, non il cuore di Seather. Il codice è diviso in due livelli:

| Livello | Contenuto | Dipende da Unity? |
|---|---|---|
| **Seather Core** (C# puro, .NET Standard 2.1) | entità e stato del mondo, regole e profili di realtà dei mondi, identità, sessioni, protocollo e messaggi di rete, logica di interazione | **No**: nessun `using UnityEngine` |
| **Seather Unity** (adattatori) | rendering, rig XR e input, fisica, audio, trasporto di rete, scene, editor tooling | Sì |

Regole:

- Il Core definisce **interfacce** (es. input, tempo, log, trasporto di rete, persistenza); il livello Unity le **implementa**.
- Il Core non conosce Unity: la dipendenza va sempre da Unity verso il Core, mai al contrario. L'assembly definition del Core è configurata con `noEngineReferences: true`, così il vincolo è verificato dal compilatore.
- Il Core è testabile senza avviare Unity (test di unità veloci, anche con `dotnet test` in CI).
- Gli strumenti per creare i mondi (editor di Seather) sono estensioni dell'editor Unity che lavorano sui dati definiti dal Core.

In questo modo un futuro cambio di engine, o un engine proprio, richiede di riscrivere solo gli adattatori.

## Conseguenze

- Si sfrutta subito l'esperienza con Unity e ci si concentra sull'architettura invece che sull'engine.
- Il realismo della Piazza richiederà cura su asset, illuminazione e ottimizzazione (Fase 3).
- Netcode for GameObjects è adatto a sessioni di decine di giocatori: per mondi molto affollati si rivaluterà la soluzione di rete con un nuovo ADR.
- L'uso dei servizi Unity crea dipendenza dal loro ecosistema; il Core li vede solo tramite interfacce, quindi restano sostituibili.
- Il confine Core/adattatori richiede disciplina: un po' più di codice di collegamento (mapping di tipi come vettori e trasformazioni) in cambio di indipendenza e testabilità.
