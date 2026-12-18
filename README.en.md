# Seather

🌐 [Italiano](README.md) · **English** · [Español](README.es.md) · [中文](README.zh-CN.md)

> *Sea* + *Ether*: a sea of ether, a space so vast you can do anything in it.
> A virtual reality universe made of many different worlds, with a hub at its center where everyone meets.

**Status:** 🌱 Phase 0: foundations\
**Platform:** VR only (headset)\
**Engine:** Unity 6 (see [ADR 0001](docs/decisions/0001-engine-e-stack.md), in Italian)\
**License:** to be decided

---

## Contents

- [Vision](#vision)
- [The universe: a galaxy of worlds](#the-universe-a-galaxy-of-worlds)
- [The hub: the Piazza](#the-hub-the-piazza)
- [Design principles](#design-principles)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Roadmap](#roadmap)
- [Repository structure](#repository-structure)
- [Developing without a headset](#developing-without-a-headset)
- [Workflow](#workflow)
- [Open decisions](#open-decisions)
- [Glossary](#glossary)

---

## Vision

Seather is a **VR gaming metaverse**: a persistent universe where players log in with their own account, see each other, interact and travel between different worlds.

There is no single story: **the players write the story**. Seather provides the space, the rules of each world and the tools to meet.

The project grows in layers, and each layer must work before moving on to the next:

1. **The Piazza**: a VR hub where multiple players connect, see each other and interact.
2. **The living Piazza**: interactive objects, persistent identity and state.
3. **The first world**: a second place reachable from the hub, with its own rules.
4. **The galaxy**: many worlds connected to the hub.
5. **The universe**: economy, events, player-created content.

## The universe: a galaxy of worlds

Seather is structured as a **galaxy**. The **hub** sits at the center, and around it orbit the **worlds**, each of which is effectively a different game.

Each world has its own **rules of reality**, which apply as soon as the player enters it (for example by passing through its atmosphere):

| Aspect | What can change from one world to another |
|---|---|
| **Visual style** | realistic, cube-based voxel, low-poly, cartoon... |
| **Dimensionality** | free 3D, 2.5D along a corridor, constrained plane... |
| **Physics** | gravity, speed, collisions, what can be built or destroyed |
| **Locomotion** | walking, flying, running on a track, teleporting |
| **Interaction** | what can be picked up, created, used |

Example worlds (genres, not existing games):

- **Voxel world**: everything, avatars included, becomes made of cubes; you can dig and build.
- **Corridor world**: the player moves along a single axis, through a rhythmic 2D-style obstacle course.

> Every Seather world is **original**: names, art and content are designed from scratch. Genres and mechanics may be inspired by existing video games; their trademarks, characters and assets may not.

The technical core must therefore let each world **swap in its own "reality profile"** (rendering, physics, controls) without touching the hub or the other worlds.

## The hub: the Piazza

Seather's first place is a **monumental, realistic square**, inspired by the great circular squares of historic cities, such as Piazza della Repubblica in Rome.

- **Spawn**: a newly connected player appears on a **platform in the middle of the fountain**, at the center point of the square.
- **The fountain**: a raised monument; in front of the player a **staircase** leads down from the fountain to the square.
- **The square**: a wide, open space where players' avatars meet, see each other and interact.
- **In the future**: links to the worlds of the galaxy will start from here.

## Design principles

| Principle | Meaning |
|---|---|
| **VR as the only platform** | Every choice (scale, locomotion, interfaces, performance) starts from the headset. |
| **Comfort first** | Stable frame rate, motion sickness options, interfaces readable in VR. |
| **Total interactivity** | Every object is an entity with state and behavior, not a backdrop. |
| **Persistence** | What you do stays. |
| **Code before graphics** | The foundations (architecture, networking, tests) matter more than immediate visual results. |
| **Engine-independent core** | Seather's logic is pure C#; Unity is a replaceable layer. |
| **Modularity** | The hub and the worlds are independent modules; adding one does not require rewriting the core. |
| **Incremental growth** | Every phase ends with something that works. |

## Tech stack

| Area | Choice |
|---|---|
| Engine | **Unity 6 LTS** (C#), used as the runtime base |
| Game logic | **Seather Core**: pure C# (.NET Standard 2.1), independent of Unity |
| Rendering | **URP** (Universal Render Pipeline) |
| VR | **OpenXR** + **XR Interaction Toolkit** |
| Development without a headset | **XR Device Simulator** (Unity), later also Meta XR Simulator |
| Multiplayer | **Netcode for GameObjects** + **Unity Transport** |
| Online services | **Unity Gaming Services**: Authentication, Multiplayer Sessions/Relay; Vivox for voice (later) |
| Testing | **Unity Test Framework** (Edit Mode and Play Mode) |
| CI | **GitHub Actions** + GameCI |
| Reference headset | **Meta Quest 3 / 3S**: first in PC VR mode (Link), then standalone |

The reasoning is in [docs/decisions/0001-engine-e-stack.md](docs/decisions/0001-engine-e-stack.md) (in Italian).

## Architecture

Seather is split into two layers:

```
┌──────────────────────────────────────────────────────────────┐
│                 Seather Unity (adapters)                     │
│  rendering · XR rig and input · physics · audio · network    │
│  transport · scenes · editor tools for building worlds       │
├──────────────────────── interfaces ──────────────────────────┤
│                 Seather Core (pure C#)                       │
│  entities and state · rules and reality profiles ·           │
│  identity · sessions · network protocol · interaction logic  │
└──────────────────────────────────────────────────────────────┘
```

- The **Core** uses nothing from Unity (no `using UnityEngine`): it defines interfaces that the Unity layer implements.
- Dependencies only go from Unity to the Core, and the compiler enforces it (assembly definition with `noEngineReferences`).
- The Core can be tested without launching Unity; switching engines, or writing our own, would only require rewriting the adapters.

At the network level:

```
┌─────────────────────────────┐          ┌─────────────────────────────┐
│        VR Client (Unity)    │ ◄──────► │   Host / Server (Unity)     │
│  XR rig, input, rendering,  │  Netcode │  authoritative state,       │
│  local avatar, VR UI        │          │  sessions, network entities │
└──────────────┬──────────────┘          └──────────────┬──────────────┘
               │                                        │
               └──────────────┬─────────────────────────┘
                              ▼
               ┌─────────────────────────────┐
               │   Unity Gaming Services     │
               │  login, sessions/relay,     │
               │  (later) persistence, voice │
               └─────────────────────────────┘
```

Key concepts:

- **Hub and worlds as modules**: each place has its own scene and its own C# assemblies (logic in the Core, presentation in Unity), and does not depend on other places.
- **Reality profile**: each world declares its rendering style, physics and locomotion; moving from one world to another applies the new world's profile.
- **Authoritative server**: the "true" state lives on the host/server; clients represent and predict it.
- **Network avatars**: the head and hands of the VR rig are synchronized so players can see each other.

## Roadmap

### Phase 0: Foundations
- [x] Repository and README
- [x] Stack choice ([ADR 0001](docs/decisions/0001-engine-e-stack.md))
- [ ] Unity 6 project with URP, OpenXR and XR Interaction Toolkit
- [ ] Folder structure and assembly definitions
- [ ] Seather Core: pure C# assembly with `noEngineReferences` and first tests
- [ ] Code conventions, Unity `.gitignore` and `.gitattributes` (Git LFS for assets)
- [ ] Testing and CI setup
- [ ] XR rig usable with XR Device Simulator

### Phase 1: The multiplayer Piazza
- [ ] Piazza blockout: fountain, spawn platform, staircase
- [ ] VR locomotion (teleport + continuous movement, snap turn)
- [ ] Anonymous login with Unity Authentication
- [ ] Creating and joining a shared session
- [ ] Network avatars (head + hands) visible to other players
- [ ] First shared interaction (e.g. an object that can be grabbed and passed around)
- [ ] Testing with multiple local instances (Multiplayer Play Mode)

### Phase 2: Identity and presence
- [ ] Persistent accounts and a name shown above the avatar
- [ ] Basic avatar customization
- [ ] Proximity voice chat
- [ ] First test on a real headset

### Phase 3: The realistic Piazza
- [ ] Realistic modeling and materials for the square and the fountain
- [ ] Lighting, ambient audio, fountain water
- [ ] Optimization for PC VR, then for Quest standalone

### Phase 4: The first world
- [ ] Per-world "reality profile" system
- [ ] Travel from the hub to a world and back
- [ ] First original world (e.g. voxel)

### Phase 5: The galaxy
- [ ] Galactic map and navigation between worlds
- [ ] World state persistence
- [ ] Dedicated servers and scalability
- [ ] Economy, events, player content

## Repository structure

> Proposal, to be created in Phase 0.

```
Seather-Project/
├── Seather/                    # Unity project
│   ├── Assets/
│   │   └── _Seather/
│   │       ├── Core/           # pure C#, no dependency on Unity
│   │       │   ├── Runtime/    # entities, rules, identity, sessions, protocol
│   │       │   └── Tests/      # Core unit tests
│   │       ├── Unity/          # adapters: bootstrap, services, networking, rendering
│   │       ├── XR/             # rig, locomotion, VR interactions
│   │       ├── Avatars/        # local and network avatars
│   │       ├── Hub/            # the Piazza
│   │       ├── Worlds/         # one module per world
│   │       ├── Editor/         # Seather tools for building worlds
│   │       └── Tests/          # Edit Mode and Play Mode tests for the adapters
│   ├── Packages/
│   └── ProjectSettings/
├── docs/
│   ├── decisions/              # ADRs (Architecture Decision Records)
│   └── design/                 # design documents for the hub and worlds
├── .github/workflows/          # CI
└── README.md                   # + README.en.md, README.es.md, README.zh-CN.md
```

## Developing without a headset

You don't need a headset to get started:

1. **XR Device Simulator** (included in XR Interaction Toolkit): simulates head and controllers with mouse and keyboard directly in Unity's Play Mode.
2. **Multiplayer Play Mode**: runs multiple players in the same editor to test networking.
3. **Meta XR Simulator** (optional): simulates a Quest more faithfully.

A headset will be needed from Phase 2 onward, to check real comfort, scale and performance.

## Workflow

- **Branches**: `main` is always stable; work happens on `feature/...`, `fix/...`, `docs/...`, `chore/...`
- **Pull requests**: every change reaches `main` through a PR
- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/) style (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`)
- **Planning**: GitHub Issues and Milestones, one milestone per phase; dependencies between issues use GitHub's native "Blocked by" links
- **Task map**: [tools/task-map](tools/task-map/README.md) shows every issue as an interactive dependency map, online at https://leleorlandi02.github.io/Seather-Project/ (docs in Italian)
- **Decisions**: every major architectural choice becomes an ADR in `docs/decisions/`

## Open decisions

- [ ] Which headset to buy and when (Quest 3 or 3S)
- [ ] Default locomotion in the Piazza
- [ ] Avatar style and level of detail
- [ ] Hosting: Unity Relay with host-client or dedicated servers, and from when
- [ ] Persistence database (UGS Cloud Save or a custom backend)
- [ ] Project license
- [ ] Trademark check for "Seather" before any public release

## Glossary

| Term | Meaning |
|---|---|
| **Seather** | The universe and the project (*Sea* + *Ether*). |
| **Galaxy** | The set of worlds, with the hub at the center. |
| **Hub / Piazza** | The central place where players connect and meet. |
| **World** | A self-contained place with its own rules of reality, effectively a game of its own. |
| **Reality profile** | The combination of visual style, physics, dimensionality and locomotion of a world. |
| **XR rig** | The camera and controllers that represent the player in VR. |
| **ADR** | Architecture Decision Record: a short document that explains a decision. |

---

*Seather is an original project. It is inspired by the general idea of a metaverse, but does not use names, characters or elements from existing works or games.*
