# Seather

🌐 **Italiano** · [English](README.en.md) · [Español](README.es.md) · [中文](README.zh-CN.md)

> *Sea* + *Ether*: un mare di etere, uno spazio così vasto che ci si può fare qualsiasi cosa.
> Un universo in realtà virtuale fatto di tanti mondi diversi, con al centro un hub dove tutti si incontrano.

**Stato:** 🌱 Fase 0: fondamenta\
**Piattaforma:** solo VR (visore)\
**Engine:** Unity 6 (vedi [ADR 0001](docs/decisions/0001-engine-e-stack.md))\
**Licenza:** da definire

---

## Indice

- [Visione](#visione)
- [L'universo: una galassia di mondi](#luniverso-una-galassia-di-mondi)
- [L'hub: la Piazza](#lhub-la-piazza)
- [Principi di design](#principi-di-design)
- [Stack tecnologico](#stack-tecnologico)
- [Architettura](#architettura)
- [Roadmap](#roadmap)
- [Struttura del repository](#struttura-del-repository)
- [Sviluppare senza visore](#sviluppare-senza-visore)
- [Flusso di lavoro](#flusso-di-lavoro)
- [Decisioni aperte](#decisioni-aperte)
- [Glossario](#glossario)

---

## Visione

Seather è un **metaverso videoludico in VR**: un universo persistente dove i giocatori si collegano con il proprio account, si vedono, interagiscono e viaggiano tra mondi diversi.

Non esiste una storia unica: **la storia la scrivono i giocatori**. Seather fornisce lo spazio, le regole di ogni mondo e gli strumenti per incontrarsi.

Il progetto cresce per strati, e ogni strato deve funzionare prima di passare al successivo:

1. **La Piazza**: un hub VR dove più giocatori si connettono, si vedono e interagiscono.
2. **La Piazza viva**: oggetti interattivi, identità e stato persistenti.
3. **Il primo mondo**: un secondo luogo raggiungibile dall'hub, con regole proprie.
4. **La galassia**: tanti mondi collegati all'hub.
5. **L'universo**: economia, eventi, contenuti creati dai giocatori.

## L'universo: una galassia di mondi

Seather è strutturato come una **galassia**. Al centro c'è l'**hub**, intorno orbitano i **mondi**, ognuno dei quali è di fatto un gioco diverso.

Ogni mondo ha le proprie **regole di realtà**, che si applicano appena il giocatore ci entra (per esempio attraversandone l'atmosfera):

| Aspetto | Cosa può cambiare da un mondo all'altro |
|---|---|
| **Stile visivo** | realistico, voxel a cubi, low-poly, cartoon... |
| **Dimensionalità** | 3D libero, 2.5D su un corridoio, piano vincolato... |
| **Fisica** | gravità, velocità, collisioni, cosa si può costruire o distruggere |
| **Locomozione** | camminare, volare, correre su un binario, teletrasporto |
| **Interazione** | cosa si può raccogliere, creare, usare |

Esempi di mondi (generi, non giochi esistenti):

- **Mondo voxel**: tutto, avatar compreso, diventa fatto di cubi; si può scavare e costruire.
- **Mondo corridoio**: il giocatore si muove su un unico asse, in un percorso ritmico a ostacoli in stile 2D.

> Ogni mondo di Seather è **originale**: nomi, grafica e contenuti sono progettati da zero. I generi e le meccaniche possono ispirarsi ai videogiochi esistenti, i loro marchi, personaggi e asset no.

Il nucleo tecnico deve quindi permettere a ogni mondo di **sostituire il proprio "profilo di realtà"** (rendering, fisica, controlli) senza toccare l'hub o gli altri mondi.

## L'hub: la Piazza

Il primo luogo di Seather è una **piazza monumentale e realistica**, ispirata alle grandi piazze circolari delle città storiche, come Piazza della Repubblica a Roma.

- **Spawn**: il giocatore appena collegato compare su una **piattaforma al centro della fontana**, nel punto centrale della piazza.
- **La fontana**: un monumento rialzato; davanti al giocatore una **scalinata** scende dalla fontana verso la piazza.
- **La piazza**: uno spazio ampio e aperto dove gli avatar dei giocatori si incontrano, si vedono e interagiscono.
- **In futuro**: da qui partiranno i collegamenti verso i mondi della galassia.

## Principi di design

| Principio | Significato |
|---|---|
| **VR come unica piattaforma** | Ogni scelta (scala, locomozione, interfacce, prestazioni) parte dal visore. |
| **Comfort prima di tutto** | Framerate stabile, opzioni contro la cinetosi, interfacce leggibili in VR. |
| **Interattività totale** | Ogni oggetto è un'entità con stato e comportamento, non uno sfondo. |
| **Persistenza** | Quello che fai resta. |
| **Codice prima della grafica** | Le fondamenta (architettura, rete, test) contano più del risultato visivo immediato. |
| **Cuore indipendente dall'engine** | La logica di Seather è C# puro; Unity è uno strato sostituibile. |
| **Modularità** | Hub e mondi sono moduli indipendenti; aggiungerne uno non richiede di riscrivere il nucleo. |
| **Crescita incrementale** | Ogni fase termina con qualcosa che funziona. |

## Stack tecnologico

| Area | Scelta |
|---|---|
| Engine | **Unity 6 LTS** (C#), usato come base esecutiva |
| Logica di gioco | **Seather Core**: C# puro (.NET Standard 2.1), indipendente da Unity |
| Rendering | **URP** (Universal Render Pipeline) |
| VR | **OpenXR** + **XR Interaction Toolkit** |
| Sviluppo senza visore | **XR Device Simulator** (Unity), in seguito anche Meta XR Simulator |
| Multiplayer | **Netcode for GameObjects** + **Unity Transport** |
| Servizi online | **Unity Gaming Services**: Authentication, Multiplayer Sessions/Relay; Vivox per la voce (più avanti) |
| Test | **Unity Test Framework** (Edit Mode e Play Mode) |
| CI | **GitHub Actions** + GameCI |
| Visore di riferimento | **Meta Quest 3 / 3S**: prima in modalità PC VR (Link), poi standalone |

Le motivazioni sono in [docs/decisions/0001-engine-e-stack.md](docs/decisions/0001-engine-e-stack.md).

## Architettura

Seather è diviso in due livelli:

```
┌──────────────────────────────────────────────────────────────┐
│                 Seather Unity (adattatori)                   │
│  rendering · rig XR e input · fisica · audio · trasporto di  │
│  rete · scene · strumenti di editor per creare i mondi       │
├──────────────────────── interfacce ──────────────────────────┤
│                 Seather Core (C# puro)                       │
│  entità e stato · regole e profili di realtà · identità ·    │
│  sessioni · protocollo di rete · logica di interazione       │
└──────────────────────────────────────────────────────────────┘
```

- Il **Core** non usa nulla di Unity (nessun `using UnityEngine`): definisce interfacce che il livello Unity implementa.
- Le dipendenze vanno solo da Unity verso il Core, ed è il compilatore a garantirlo (assembly definition con `noEngineReferences`).
- Il Core si testa senza avviare Unity; cambiare engine, o scriverne uno proprio, richiederebbe di riscrivere solo gli adattatori.

A livello di rete:

```
┌─────────────────────────────┐          ┌─────────────────────────────┐
│        Client VR (Unity)    │ ◄──────► │   Host / Server (Unity)     │
│  rig XR, input, rendering,  │  Netcode │  stato autoritativo,        │
│  avatar locale, UI in VR    │          │  sessioni, entità di rete   │
└──────────────┬──────────────┘          └──────────────┬──────────────┘
               │                                        │
               └──────────────┬─────────────────────────┘
                              ▼
               ┌─────────────────────────────┐
               │   Unity Gaming Services     │
               │  login, sessioni/relay,     │
               │  (poi) persistenza, voce    │
               └─────────────────────────────┘
```

Concetti chiave:

- **Hub e mondi come moduli**: ogni luogo ha una propria scena e propri assembly C# (logica nel Core, presentazione in Unity), e non dipende dagli altri luoghi.
- **Profilo di realtà**: ogni mondo dichiara stile di rendering, fisica e locomozione; il passaggio da un mondo all'altro applica il profilo del nuovo mondo.
- **Server autoritativo**: lo stato "vero" vive sull'host/server; i client lo rappresentano e lo anticipano.
- **Avatar di rete**: testa e mani del rig VR vengono sincronizzate per far vedere i giocatori tra loro.

## Roadmap

### Fase 0: Fondamenta
- [x] Repository e README
- [x] Scelta dello stack ([ADR 0001](docs/decisions/0001-engine-e-stack.md))
- [ ] Progetto Unity 6 con URP, OpenXR e XR Interaction Toolkit
- [ ] Struttura delle cartelle e assembly definition
- [ ] Seather Core: assembly C# puro con `noEngineReferences` e primi test
- [ ] Convenzioni di codice, `.gitignore` e `.gitattributes` per Unity (Git LFS per gli asset)
- [ ] Setup dei test e della CI
- [ ] Rig XR utilizzabile con XR Device Simulator

### Fase 1: La Piazza multiplayer
- [ ] Blockout della piazza: fontana, piattaforma di spawn, scalinata
- [ ] Locomozione VR (teletrasporto + movimento continuo, rotazione a scatti)
- [ ] Login anonimo con Unity Authentication
- [ ] Creazione e accesso a una sessione condivisa
- [ ] Avatar di rete (testa + mani) visibili agli altri giocatori
- [ ] Prima interazione condivisa (es. un oggetto che si può afferrare e passare)
- [ ] Test con più istanze in locale (Multiplayer Play Mode)

### Fase 2: Identità e presenza
- [ ] Account persistenti e nome visibile sopra l'avatar
- [ ] Personalizzazione base dell'avatar
- [ ] Chat vocale di prossimità
- [ ] Prima verifica su visore reale

### Fase 3: La Piazza realistica
- [ ] Modellazione e materiali realistici della piazza e della fontana
- [ ] Illuminazione, audio ambientale, acqua della fontana
- [ ] Ottimizzazione per PC VR e poi per Quest standalone

### Fase 4: Il primo mondo
- [ ] Sistema di "profilo di realtà" per mondo
- [ ] Viaggio dall'hub a un mondo e ritorno
- [ ] Primo mondo originale (es. voxel)

### Fase 5: La galassia
- [ ] Mappa galattica e navigazione tra mondi
- [ ] Persistenza dello stato dei mondi
- [ ] Server dedicati e scalabilità
- [ ] Economia, eventi, contenuti dei giocatori

## Struttura del repository

> Proposta, verrà creata in Fase 0.

```
Seather-Project/
├── Seather/                    # progetto Unity
│   ├── Assets/
│   │   └── _Seather/
│   │       ├── Core/           # C# puro, nessuna dipendenza da Unity
│   │       │   ├── Runtime/    # entità, regole, identità, sessioni, protocollo
│   │       │   └── Tests/      # test di unità del Core
│   │       ├── Unity/          # adattatori: bootstrap, servizi, rete, rendering
│   │       ├── XR/             # rig, locomozione, interazioni VR
│   │       ├── Avatars/        # avatar locali e di rete
│   │       ├── Hub/            # la Piazza
│   │       ├── Worlds/         # un modulo per ogni mondo
│   │       ├── Editor/         # strumenti di Seather per creare i mondi
│   │       └── Tests/          # test Edit Mode e Play Mode degli adattatori
│   ├── Packages/
│   └── ProjectSettings/
├── docs/
│   ├── decisions/              # ADR (Architecture Decision Record)
│   └── design/                 # design document di hub e mondi
├── .github/workflows/          # CI
└── README.md                   # + README.en.md, README.es.md, README.zh-CN.md
```

## Sviluppare senza visore

Non serve un visore per iniziare:

1. **XR Device Simulator** (incluso in XR Interaction Toolkit): simula testa e controller con mouse e tastiera direttamente nel Play Mode di Unity.
2. **Multiplayer Play Mode**: avvia più giocatori nello stesso editor per testare la rete.
3. **Meta XR Simulator** (facoltativo): simula un Quest in modo più fedele.

Il visore servirà dalla Fase 2 in poi, per verificare comfort, scala e prestazioni reali.

## Flusso di lavoro

- **Branch**: `main` sempre stabile; il lavoro avviene su `feature/...`, `fix/...`, `docs/...`, `chore/...`
- **Pull request**: ogni modifica entra in `main` tramite PR
- **Commit**: stile [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`)
- **Pianificazione**: GitHub Issues e Milestones, una milestone per fase; le dipendenze tra issue sono quelle native di GitHub ("Blocked by")
- **Mappa delle task**: [tools/task-map](tools/task-map/README.md) mostra tutte le issue come una mappa interattiva delle dipendenze, online su https://leleorlandi02.github.io/Seather-Project/
- **Decisioni**: ogni scelta architetturale importante diventa un ADR in `docs/decisions/`

## Decisioni aperte

- [ ] Visore da acquistare e quando (Quest 3 o 3S)
- [ ] Locomozione predefinita nella Piazza
- [ ] Stile e livello di dettaglio dell'avatar
- [ ] Hosting: Unity Relay con host-client o server dedicati, e da quando
- [ ] Database per la persistenza (Cloud Save di UGS o backend proprio)
- [ ] Licenza del progetto
- [ ] Verifica del marchio "Seather" prima di qualsiasi pubblicazione

## Glossario

| Termine | Significato |
|---|---|
| **Seather** | L'universo e il progetto (*Sea* + *Ether*). |
| **Galassia** | L'insieme dei mondi, con l'hub al centro. |
| **Hub / Piazza** | Il luogo centrale dove i giocatori si collegano e si incontrano. |
| **Mondo** | Un luogo autonomo con le proprie regole di realtà, di fatto un gioco a sé. |
| **Profilo di realtà** | L'insieme di stile visivo, fisica, dimensionalità e locomozione di un mondo. |
| **Rig XR** | L'insieme di camera e controller che rappresenta il giocatore in VR. |
| **ADR** | Architecture Decision Record: un breve documento che motiva una decisione. |

---

*Seather è un progetto originale. Si ispira all'idea generale di metaverso, ma non usa nomi, personaggi o elementi di opere o giochi esistenti.*
