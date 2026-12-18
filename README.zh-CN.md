# Seather

🌐 [Italiano](README.md) · [English](README.en.md) · [Español](README.es.md) · **中文**

> *Sea*（海）+ *Ether*（以太）：一片以太之海，一个广阔到可以做任何事情的空间。
> 一个由众多不同世界组成的虚拟现实宇宙，中心是所有人相聚的枢纽。

**状态：** 🌱 第 0 阶段：奠基\
**平台：** 仅限 VR（头显）\
**引擎：** Unity 6（参见 [ADR 0001](docs/decisions/0001-engine-e-stack.md)，意大利语）\
**许可证：** 待定

---

## 目录

- [愿景](#愿景)
- [宇宙与世界星系](#宇宙与世界星系)
- [中枢广场](#中枢广场)
- [设计原则](#设计原则)
- [技术栈](#技术栈)
- [架构](#架构)
- [路线图](#路线图)
- [仓库结构](#仓库结构)
- [无头显开发](#无头显开发)
- [工作流程](#工作流程)
- [待定决策](#待定决策)
- [术语表](#术语表)

---

## 愿景

Seather 是一个 **VR 游戏元宇宙**：一个持久存在的宇宙，玩家使用自己的账号登录，彼此相见、互动，并在不同的世界之间穿行。

这里没有唯一的故事：**故事由玩家书写**。Seather 提供空间、每个世界的规则，以及让人们相遇的工具。

项目按层逐步成长，每一层都必须先能正常运行，才进入下一层：

1. **广场（Piazza）**：一个 VR 枢纽，多名玩家在此连接、相见并互动。
2. **鲜活的广场**：可交互的物体，持久的身份与状态。
3. **第一个世界**：从枢纽可以到达的第二个地点，拥有自己的规则。
4. **星系**：众多与枢纽相连的世界。
5. **宇宙**：经济系统、活动事件、玩家创作的内容。

## 宇宙与世界星系

Seather 的结构是一个**星系**。**枢纽**位于中心，**世界**环绕其运行，每个世界实际上都是一款不同的游戏。

每个世界都有自己的**现实规则**，玩家一进入就会生效（例如穿过它的大气层时）：

| 方面 | 不同世界之间可以改变的内容 |
|---|---|
| **视觉风格** | 写实、方块体素、低多边形、卡通…… |
| **维度** | 自由 3D、沿走廊的 2.5D、受限平面…… |
| **物理** | 重力、速度、碰撞、可以建造或破坏的东西 |
| **移动方式** | 行走、飞行、沿轨道奔跑、传送 |
| **交互** | 可以拾取、创造、使用的东西 |

世界示例（指游戏类型，而非现有游戏）：

- **体素世界**：一切事物，包括化身，都变成由方块组成；可以挖掘和建造。
- **走廊世界**：玩家只能沿一条轴线移动，穿越一条 2D 风格、富有节奏感的障碍赛道。

> Seather 的每个世界都是**原创的**：名称、美术和内容都从零开始设计。类型和玩法机制可以借鉴现有电子游戏，但其商标、角色和素材不可以。

因此，技术核心必须允许每个世界**替换自己的"现实配置"**（渲染、物理、操作方式），而不影响枢纽或其他世界。

## 中枢广场

Seather 的第一个地点是一座**宏伟而写实的广场**，灵感来自历史名城中的大型圆形广场，例如罗马的共和广场（Piazza della Repubblica）。

- **出生点**：刚连接的玩家会出现在**喷泉中央的平台**上，即广场的正中心。
- **喷泉**：一座高起的纪念性建筑；玩家面前有一段**台阶**从喷泉通向广场。
- **广场**：一个宽阔开放的空间，玩家的化身在这里相遇、相见并互动。
- **未来**：通往星系中各个世界的通道将从这里出发。

## 设计原则

| 原则 | 含义 |
|---|---|
| **VR 是唯一平台** | 每个决定（比例、移动方式、界面、性能）都以头显为出发点。 |
| **舒适第一** | 稳定的帧率、防晕动症选项、在 VR 中清晰可读的界面。 |
| **完全交互** | 每个物体都是具有状态和行为的实体，而不是背景。 |
| **持久性** | 你做过的事会留下来。 |
| **代码先于画面** | 基础（架构、网络、测试）比即时的视觉效果更重要。 |
| **独立于引擎的核心** | Seather 的逻辑是纯 C#；Unity 是一个可替换的层。 |
| **模块化** | 枢纽和各个世界是独立的模块；新增一个模块无需重写核心。 |
| **渐进式成长** | 每个阶段结束时都有能运行的成果。 |

## 技术栈

| 领域 | 选择 |
|---|---|
| 引擎 | **Unity 6 LTS**（C#），作为运行基础 |
| 游戏逻辑 | **Seather Core**：纯 C#（.NET Standard 2.1），独立于 Unity |
| 渲染 | **URP**（Universal Render Pipeline） |
| VR | **OpenXR** + **XR Interaction Toolkit** |
| 无头显开发 | **XR Device Simulator**（Unity），之后也会使用 Meta XR Simulator |
| 多人联机 | **Netcode for GameObjects** + **Unity Transport** |
| 在线服务 | **Unity Gaming Services**：Authentication、Multiplayer Sessions/Relay；语音使用 Vivox（后期） |
| 测试 | **Unity Test Framework**（Edit Mode 和 Play Mode） |
| CI | **GitHub Actions** + GameCI |
| 参考头显 | **Meta Quest 3 / 3S**：先使用 PC VR 模式（Link），再做独立运行版本 |

选择理由见 [docs/decisions/0001-engine-e-stack.md](docs/decisions/0001-engine-e-stack.md)（意大利语）。

## 架构

Seather 分为两层（图中标注为英文）：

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

- **Seather Unity（适配层）**：渲染、XR 装置与输入、物理、音频、网络传输、场景，以及用于构建世界的编辑器工具。
- **Seather Core（纯 C#）**：实体与状态、规则与现实配置、身份、会话、网络协议、交互逻辑。
- **Core** 不使用任何 Unity 内容（没有 `using UnityEngine`）：它定义接口，由 Unity 层来实现。
- 依赖关系只能从 Unity 指向 Core，并由编译器强制保证（程序集定义启用 `noEngineReferences`）。
- Core 无需启动 Unity 即可测试；更换引擎或自行编写引擎时，只需重写适配层。

网络层面：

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

- **VR 客户端**：XR 装置、输入、渲染、本地化身、VR 界面。
- **主机 / 服务器**：权威状态、会话、网络实体。
- **Unity Gaming Services**：登录、会话/中继，之后还包括持久化和语音。

核心概念：

- **枢纽和世界即模块**：每个地点都有自己的场景和 C# 程序集（逻辑在 Core 中，表现在 Unity 中），且不依赖其他地点。
- **现实配置**：每个世界声明自己的渲染风格、物理和移动方式；从一个世界前往另一个世界时，会应用新世界的配置。
- **权威服务器**："真实"的状态保存在主机/服务器上；客户端负责呈现并预测它。
- **网络化身**：同步 VR 装置的头部和双手，让玩家能够看到彼此。

## 路线图

### 第 0 阶段：奠基
- [x] 仓库和 README
- [x] 选定技术栈（[ADR 0001](docs/decisions/0001-engine-e-stack.md)）
- [ ] 使用 URP、OpenXR 和 XR Interaction Toolkit 的 Unity 6 项目
- [ ] 文件夹结构和程序集定义
- [ ] Seather Core：启用 `noEngineReferences` 的纯 C# 程序集及首批测试
- [ ] 代码规范，Unity 的 `.gitignore` 和 `.gitattributes`（素材使用 Git LFS）
- [ ] 测试和 CI 配置
- [ ] 可配合 XR Device Simulator 使用的 XR 装置

### 第 1 阶段：多人广场
- [ ] 广场白模：喷泉、出生平台、台阶
- [ ] VR 移动（传送 + 连续移动，分段转向）
- [ ] 使用 Unity Authentication 匿名登录
- [ ] 创建并加入共享会话
- [ ] 其他玩家可见的网络化身（头部 + 双手）
- [ ] 第一个共享交互（例如一个可以抓取和传递的物体）
- [ ] 本地多实例测试（Multiplayer Play Mode）

### 第 2 阶段：身份与临场感
- [ ] 持久账号，化身上方显示名字
- [ ] 基础化身自定义
- [ ] 近距离语音聊天
- [ ] 首次在真实头显上验证

### 第 3 阶段：写实广场
- [ ] 广场和喷泉的写实建模与材质
- [ ] 光照、环境音效、喷泉水效
- [ ] 先针对 PC VR、再针对 Quest 独立运行进行优化

### 第 4 阶段：第一个世界
- [ ] 按世界划分的"现实配置"系统
- [ ] 从枢纽前往某个世界并返回
- [ ] 第一个原创世界（例如体素世界）

### 第 5 阶段：星系
- [ ] 星系地图和世界间导航
- [ ] 世界状态的持久化
- [ ] 专用服务器与可扩展性
- [ ] 经济系统、活动事件、玩家内容

## 仓库结构

> 提案，将在第 0 阶段创建。

```
Seather-Project/
├── Seather/                    # Unity 项目
│   ├── Assets/
│   │   └── _Seather/
│   │       ├── Core/           # 纯 C#，不依赖 Unity
│   │       │   ├── Runtime/    # 实体、规则、身份、会话、协议
│   │       │   └── Tests/      # Core 单元测试
│   │       ├── Unity/          # 适配层：启动、服务、网络、渲染
│   │       ├── XR/             # 装置、移动方式、VR 交互
│   │       ├── Avatars/        # 本地化身和网络化身
│   │       ├── Hub/            # 广场
│   │       ├── Worlds/         # 每个世界一个模块
│   │       ├── Editor/         # 用于构建世界的 Seather 工具
│   │       └── Tests/          # 适配层的 Edit Mode 和 Play Mode 测试
│   ├── Packages/
│   └── ProjectSettings/
├── docs/
│   ├── decisions/              # ADR（架构决策记录）
│   └── design/                 # 枢纽和各世界的设计文档
├── .github/workflows/          # CI
└── README.md                   # + README.en.md、README.es.md、README.zh-CN.md
```

## 无头显开发

入门不需要头显：

1. **XR Device Simulator**（包含在 XR Interaction Toolkit 中）：在 Unity 的 Play Mode 中直接用鼠标和键盘模拟头部和手柄。
2. **Multiplayer Play Mode**：在同一个编辑器中运行多个玩家，用于测试网络。
3. **Meta XR Simulator**（可选）：更逼真地模拟 Quest。

从第 2 阶段开始需要头显，用来验证真实的舒适度、比例和性能。

## 工作流程

- **分支**：`main` 始终保持稳定；开发在 `feature/...`、`fix/...`、`docs/...`、`chore/...` 分支上进行
- **Pull request**：所有改动都通过 PR 合入 `main`
- **提交**：采用 [Conventional Commits](https://www.conventionalcommits.org/) 风格（`feat:`、`fix:`、`docs:`、`chore:`、`test:`、`refactor:`）
- **规划**：使用 GitHub Issues 和 Milestones，每个阶段一个里程碑；issue 之间的依赖使用 GitHub 原生的 "Blocked by" 关联
- **任务地图**：[tools/task-map](tools/task-map/README.md) 将所有 issue 显示为交互式依赖地图，在线地址：https://leleorlandi02.github.io/Seather-Project/（文档为意大利语）
- **决策**：每个重要的架构选择都会成为 `docs/decisions/` 中的一份 ADR

## 待定决策

- [ ] 购买哪款头显以及何时购买（Quest 3 或 3S）
- [ ] 广场中的默认移动方式
- [ ] 化身的风格和细节程度
- [ ] 托管方式：使用 Unity Relay 的主机-客户端模式还是专用服务器，以及何时切换
- [ ] 持久化数据库（UGS Cloud Save 或自建后端）
- [ ] 项目许可证
- [ ] 任何公开发布前核查 "Seather" 商标

## 术语表

| 术语 | 含义 |
|---|---|
| **Seather** | 宇宙与项目的名称（*Sea* + *Ether*）。 |
| **星系** | 所有世界的集合，枢纽位于中心。 |
| **枢纽 / 广场（Piazza）** | 玩家连接和相遇的中心地点。 |
| **世界** | 拥有自己现实规则的独立地点，实际上是一款独立的游戏。 |
| **现实配置** | 一个世界的视觉风格、物理、维度和移动方式的组合。 |
| **XR 装置（XR rig）** | 在 VR 中代表玩家的摄像机和手柄的组合。 |
| **ADR** | 架构决策记录（Architecture Decision Record）：解释某项决策的简短文档。 |

---

*Seather 是一个原创项目。它受到元宇宙这一总体概念的启发，但不使用任何现有作品或游戏中的名称、角色或元素。*
