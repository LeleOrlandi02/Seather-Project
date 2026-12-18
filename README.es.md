# Seather

🌐 [Italiano](README.md) · [English](README.en.md) · **Español** · [中文](README.zh-CN.md)

> *Sea* + *Ether*: un mar de éter, un espacio tan vasto que en él se puede hacer cualquier cosa.
> Un universo en realidad virtual formado por muchos mundos distintos, con un hub en el centro donde todos se encuentran.

**Estado:** 🌱 Fase 0: cimientos\
**Plataforma:** solo VR (visor)\
**Motor:** Unity 6 (ver [ADR 0001](docs/decisions/0001-engine-e-stack.md), en italiano)\
**Licencia:** por definir

---

## Índice

- [Visión](#visión)
- [El universo: una galaxia de mundos](#el-universo-una-galaxia-de-mundos)
- [El hub: la Piazza](#el-hub-la-piazza)
- [Principios de diseño](#principios-de-diseño)
- [Pila tecnológica](#pila-tecnológica)
- [Arquitectura](#arquitectura)
- [Hoja de ruta](#hoja-de-ruta)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Desarrollar sin visor](#desarrollar-sin-visor)
- [Flujo de trabajo](#flujo-de-trabajo)
- [Decisiones abiertas](#decisiones-abiertas)
- [Glosario](#glosario)

---

## Visión

Seather es un **metaverso de videojuegos en VR**: un universo persistente donde los jugadores se conectan con su propia cuenta, se ven, interactúan y viajan entre mundos distintos.

No existe una historia única: **la historia la escriben los jugadores**. Seather ofrece el espacio, las reglas de cada mundo y las herramientas para encontrarse.

El proyecto crece por capas, y cada capa debe funcionar antes de pasar a la siguiente:

1. **La Piazza**: un hub en VR donde varios jugadores se conectan, se ven e interactúan.
2. **La Piazza viva**: objetos interactivos, identidad y estado persistentes.
3. **El primer mundo**: un segundo lugar accesible desde el hub, con reglas propias.
4. **La galaxia**: muchos mundos conectados al hub.
5. **El universo**: economía, eventos, contenido creado por los jugadores.

## El universo: una galaxia de mundos

Seather está estructurado como una **galaxia**. En el centro está el **hub**, y a su alrededor orbitan los **mundos**, cada uno de los cuales es, en la práctica, un juego distinto.

Cada mundo tiene sus propias **reglas de realidad**, que se aplican en cuanto el jugador entra en él (por ejemplo, al atravesar su atmósfera):

| Aspecto | Qué puede cambiar de un mundo a otro |
|---|---|
| **Estilo visual** | realista, vóxel de cubos, low-poly, cartoon... |
| **Dimensionalidad** | 3D libre, 2.5D en un pasillo, plano restringido... |
| **Física** | gravedad, velocidad, colisiones, qué se puede construir o destruir |
| **Locomoción** | caminar, volar, correr sobre un carril, teletransporte |
| **Interacción** | qué se puede recoger, crear, usar |

Ejemplos de mundos (géneros, no juegos existentes):

- **Mundo vóxel**: todo, avatares incluidos, pasa a estar hecho de cubos; se puede excavar y construir.
- **Mundo pasillo**: el jugador se mueve sobre un único eje, en un recorrido rítmico de obstáculos al estilo 2D.

> Cada mundo de Seather es **original**: nombres, gráficos y contenidos se diseñan desde cero. Los géneros y las mecánicas pueden inspirarse en videojuegos existentes; sus marcas, personajes y recursos, no.

Por lo tanto, el núcleo técnico debe permitir que cada mundo **sustituya su propio "perfil de realidad"** (renderizado, física, controles) sin tocar el hub ni los demás mundos.

## El hub: la Piazza

El primer lugar de Seather es una **plaza monumental y realista**, inspirada en las grandes plazas circulares de las ciudades históricas, como la Piazza della Repubblica de Roma.

- **Aparición**: el jugador recién conectado aparece sobre una **plataforma en el centro de la fuente**, en el punto central de la plaza.
- **La fuente**: un monumento elevado; delante del jugador, una **escalinata** baja desde la fuente hacia la plaza.
- **La plaza**: un espacio amplio y abierto donde los avatares de los jugadores se encuentran, se ven e interactúan.
- **En el futuro**: desde aquí partirán los enlaces hacia los mundos de la galaxia.

## Principios de diseño

| Principio | Significado |
|---|---|
| **VR como única plataforma** | Toda decisión (escala, locomoción, interfaces, rendimiento) parte del visor. |
| **La comodidad ante todo** | Tasa de fotogramas estable, opciones contra el mareo, interfaces legibles en VR. |
| **Interactividad total** | Cada objeto es una entidad con estado y comportamiento, no un decorado. |
| **Persistencia** | Lo que haces permanece. |
| **El código antes que los gráficos** | Los cimientos (arquitectura, red, pruebas) importan más que el resultado visual inmediato. |
| **Núcleo independiente del motor** | La lógica de Seather es C# puro; Unity es una capa sustituible. |
| **Modularidad** | El hub y los mundos son módulos independientes; añadir uno no exige reescribir el núcleo. |
| **Crecimiento incremental** | Cada fase termina con algo que funciona. |

## Pila tecnológica

| Área | Elección |
|---|---|
| Motor | **Unity 6 LTS** (C#), usado como base de ejecución |
| Lógica de juego | **Seather Core**: C# puro (.NET Standard 2.1), independiente de Unity |
| Renderizado | **URP** (Universal Render Pipeline) |
| VR | **OpenXR** + **XR Interaction Toolkit** |
| Desarrollo sin visor | **XR Device Simulator** (Unity), más adelante también Meta XR Simulator |
| Multijugador | **Netcode for GameObjects** + **Unity Transport** |
| Servicios en línea | **Unity Gaming Services**: Authentication, Multiplayer Sessions/Relay; Vivox para la voz (más adelante) |
| Pruebas | **Unity Test Framework** (Edit Mode y Play Mode) |
| CI | **GitHub Actions** + GameCI |
| Visor de referencia | **Meta Quest 3 / 3S**: primero en modo PC VR (Link), luego standalone |

Los motivos están en [docs/decisions/0001-engine-e-stack.md](docs/decisions/0001-engine-e-stack.md) (en italiano).

## Arquitectura

Seather se divide en dos capas:

```
┌──────────────────────────────────────────────────────────────┐
│                 Seather Unity (adaptadores)                  │
│  renderizado · rig XR y entrada · física · audio ·           │
│  red · escenas · herramientas para crear mundos              │
├──────────────────────── interfaces ──────────────────────────┤
│                 Seather Core (C# puro)                       │
│  entidades y estado · reglas y perfiles de realidad ·        │
│  identidad · sesiones · protocolo de red ·                   │
│  lógica de interacción                                       │
└──────────────────────────────────────────────────────────────┘
```

- El **Core** no usa nada de Unity (ningún `using UnityEngine`): define interfaces que la capa de Unity implementa.
- Las dependencias van solo de Unity hacia el Core, y lo garantiza el compilador (assembly definition con `noEngineReferences`).
- El Core se prueba sin abrir Unity; cambiar de motor, o escribir uno propio, solo requeriría reescribir los adaptadores.

A nivel de red:

```
┌─────────────────────────────┐          ┌─────────────────────────────┐
│        Cliente VR (Unity)   │ ◄──────► │   Host / Servidor (Unity)   │
│  rig XR, entrada, render,   │  Netcode │  estado autoritativo,       │
│  avatar local, UI en VR     │          │  sesiones, entidades de red │
└──────────────┬──────────────┘          └──────────────┬──────────────┘
               │                                        │
               └──────────────┬─────────────────────────┘
                              ▼
               ┌─────────────────────────────┐
               │   Unity Gaming Services     │
               │  login, sesiones/relay,     │
               │  (luego) persistencia, voz  │
               └─────────────────────────────┘
```

Conceptos clave:

- **Hub y mundos como módulos**: cada lugar tiene su propia escena y sus propios assemblies de C# (lógica en el Core, presentación en Unity), y no depende de los demás lugares.
- **Perfil de realidad**: cada mundo declara su estilo de renderizado, física y locomoción; pasar de un mundo a otro aplica el perfil del nuevo mundo.
- **Servidor autoritativo**: el estado "real" vive en el host/servidor; los clientes lo representan y lo anticipan.
- **Avatares de red**: la cabeza y las manos del rig VR se sincronizan para que los jugadores se vean entre sí.

## Hoja de ruta

### Fase 0: Cimientos
- [x] Repositorio y README
- [x] Elección de la pila ([ADR 0001](docs/decisions/0001-engine-e-stack.md))
- [ ] Proyecto Unity 6 con URP, OpenXR y XR Interaction Toolkit
- [ ] Estructura de carpetas y assembly definitions
- [ ] Seather Core: assembly de C# puro con `noEngineReferences` y primeras pruebas
- [ ] Convenciones de código, `.gitignore` y `.gitattributes` para Unity (Git LFS para los recursos)
- [ ] Configuración de pruebas y CI
- [ ] Rig XR utilizable con XR Device Simulator

### Fase 1: La Piazza multijugador
- [ ] Blockout de la plaza: fuente, plataforma de aparición, escalinata
- [ ] Locomoción en VR (teletransporte + movimiento continuo, giro por pasos)
- [ ] Inicio de sesión anónimo con Unity Authentication
- [ ] Creación y acceso a una sesión compartida
- [ ] Avatares de red (cabeza + manos) visibles para los demás jugadores
- [ ] Primera interacción compartida (p. ej., un objeto que se puede agarrar y pasar)
- [ ] Pruebas con varias instancias en local (Multiplayer Play Mode)

### Fase 2: Identidad y presencia
- [ ] Cuentas persistentes y nombre visible sobre el avatar
- [ ] Personalización básica del avatar
- [ ] Chat de voz por proximidad
- [ ] Primera prueba en un visor real

### Fase 3: La Piazza realista
- [ ] Modelado y materiales realistas de la plaza y la fuente
- [ ] Iluminación, audio ambiental, agua de la fuente
- [ ] Optimización para PC VR y después para Quest standalone

### Fase 4: El primer mundo
- [ ] Sistema de "perfil de realidad" por mundo
- [ ] Viaje del hub a un mundo y regreso
- [ ] Primer mundo original (p. ej., vóxel)

### Fase 5: La galaxia
- [ ] Mapa galáctico y navegación entre mundos
- [ ] Persistencia del estado de los mundos
- [ ] Servidores dedicados y escalabilidad
- [ ] Economía, eventos, contenido de los jugadores

## Estructura del repositorio

> Propuesta, se creará en la Fase 0.

```
Seather-Project/
├── Seather/                    # proyecto Unity
│   ├── Assets/
│   │   └── _Seather/
│   │       ├── Core/           # C# puro, sin dependencias de Unity
│   │       │   ├── Runtime/    # entidades, reglas, identidad, sesiones, protocolo
│   │       │   └── Tests/      # pruebas unitarias del Core
│   │       ├── Unity/          # adaptadores: arranque, servicios, red, renderizado
│   │       ├── XR/             # rig, locomoción, interacciones VR
│   │       ├── Avatars/        # avatares locales y de red
│   │       ├── Hub/            # la Piazza
│   │       ├── Worlds/         # un módulo por cada mundo
│   │       ├── Editor/         # herramientas de Seather para crear mundos
│   │       └── Tests/          # pruebas Edit Mode y Play Mode de los adaptadores
│   ├── Packages/
│   └── ProjectSettings/
├── docs/
│   ├── decisions/              # ADR (Architecture Decision Record)
│   └── design/                 # documentos de diseño del hub y los mundos
├── .github/workflows/          # CI
└── README.md                   # + README.en.md, README.es.md, README.zh-CN.md
```

## Desarrollar sin visor

No hace falta un visor para empezar:

1. **XR Device Simulator** (incluido en XR Interaction Toolkit): simula la cabeza y los mandos con ratón y teclado directamente en el Play Mode de Unity.
2. **Multiplayer Play Mode**: ejecuta varios jugadores en el mismo editor para probar la red.
3. **Meta XR Simulator** (opcional): simula un Quest de forma más fiel.

El visor hará falta a partir de la Fase 2, para comprobar la comodidad, la escala y el rendimiento reales.

## Flujo de trabajo

- **Ramas**: `main` siempre estable; el trabajo se hace en `feature/...`, `fix/...`, `docs/...`, `chore/...`
- **Pull requests**: todo cambio entra en `main` mediante una PR
- **Commits**: estilo [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`)
- **Planificación**: GitHub Issues y Milestones, un milestone por fase; las dependencias entre issues usan los enlaces nativos "Blocked by" de GitHub
- **Mapa de tareas**: [tools/task-map](tools/task-map/README.md) muestra todas las issues como un mapa interactivo de dependencias, en línea en https://leleorlandi02.github.io/Seather-Project/ (documentación en italiano)
- **Decisiones**: toda decisión arquitectónica importante se convierte en un ADR en `docs/decisions/`

## Decisiones abiertas

- [ ] Qué visor comprar y cuándo (Quest 3 o 3S)
- [ ] Locomoción predeterminada en la Piazza
- [ ] Estilo y nivel de detalle del avatar
- [ ] Alojamiento: Unity Relay con host-cliente o servidores dedicados, y desde cuándo
- [ ] Base de datos para la persistencia (Cloud Save de UGS o backend propio)
- [ ] Licencia del proyecto
- [ ] Verificación de la marca "Seather" antes de cualquier publicación

## Glosario

| Término | Significado |
|---|---|
| **Seather** | El universo y el proyecto (*Sea* + *Ether*). |
| **Galaxia** | El conjunto de los mundos, con el hub en el centro. |
| **Hub / Piazza** | El lugar central donde los jugadores se conectan y se encuentran. |
| **Mundo** | Un lugar autónomo con sus propias reglas de realidad, en la práctica un juego en sí mismo. |
| **Perfil de realidad** | El conjunto de estilo visual, física, dimensionalidad y locomoción de un mundo. |
| **Rig XR** | El conjunto de cámara y mandos que representa al jugador en VR. |
| **ADR** | Architecture Decision Record: un documento breve que justifica una decisión. |

---

*Seather es un proyecto original. Se inspira en la idea general de metaverso, pero no utiliza nombres, personajes ni elementos de obras o juegos existentes.*
