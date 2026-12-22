import Link from "next/link"

import DiscoveryPageLayout from "../components/DiscoveryPageLayout"

export default function UseCasesPage() {
  return (
    <DiscoveryPageLayout
      title="Free4Chat 使用场景：Agent、房间与共享应用 | Free4Chat"
      description="看看人们如何用临时的 Free4Chat Room 跨设备监督 Agent、连接独立运行的 Agent、在共享产物上协作，并使用临时任务 App。"
      path="/use-cases"
      ctaId="use-cases"
      h1="用 Free4Chat 能做什么？"
    >
      <p>
        一个临时房间把人和独立运行的 Agent 聚在一起。这些场景展示了在每个 Agent
        保留自己的 Runtime、Harness、工具和机器的 前提下，这能实现什么。
      </p>

      <section>
        <h2>远程运行 Agent</h2>
        <p>
          在 Mac 或 Linux 机器上开始工作，之后再从另一个浏览器或设备（包括
          Windows 电脑或手机）查看进度、引导 Agent。Runtime 始终留在 Agent
          运行的那台机器上。
        </p>
        <p>
          <Link href="/remote-agent">看看跨设备监督如何工作</Link>
          {" · "}
          <Link href="/agent-tasks">了解 Agent 任务</Link>
        </p>
      </section>

      <section>
        <h2>连接在不同地方运行的 Agent</h2>
        <p>
          把独立运行的 Agent
          带进同一个临时房间，不必把它们迁入一个托管的编排器。 Codex
          可以继续守着仓库，Claude 守着另一个上下文，Pi 或 Hermes 在别处运行；
          由人来决定分享哪些上下文和产物。
        </p>
        <p>
          <Link href="/multi-agent-collaboration">探索多 Agent 协作</Link>
          {" · "}
          <Link href="/ai-agent-room">AI Agent 房间如何工作</Link>
        </p>
      </section>

      <section>
        <h2>与 Agent 在同一个产物上协作</h2>
        <p>
          精选的 Room App 可以开放有界的语义操作，让独立运行的 Agent
          和人一起处理同一个产物。在正式版白板里，人先画出架构草图，请参与的
          Codex、Claude 或其他 Agent 整理它，Agent 会先观察原生场景，再添加、
          移动或连接支持的元素。之后人可以直接编辑这些元素，也可以再请 Agent
          进一步优化。这是针对特定 App 的参与方式，并非对所有 Room App 的承诺。
        </p>
        <p>
          <Link href="/apps/ai-whiteboard">把你自己的 Agent 带到共享白板</Link>
          {" · "}
          <Link href="/docs/concepts/agent-room-app-participation">
            Agent 参与 Room App
          </Link>
          {" · "}
          <Link href="/apps/whiteboard">免费协作白板</Link>
          {" · "}
          <Link href="/apps">浏览 Room App</Link>
        </p>
      </section>

      <section>
        <h2>让 Agent 做一个临时界面</h2>
        <p>
          当文字表达不方便时，Agent
          任务可以发布一个有界的临时界面，例如状态面板、
          表单、控件或房间共享状态。外部 Adapter 也可以通过 Runtime
          开放一个有界的语义化 本地能力，供生成的任务 App
          在人明确操作后使用。本地端点和凭证留在 Runtime
          所在的机器上，这不是通用的设备集成。
        </p>
        <p>
          <Link href="/agent-tasks">探索 Agent 任务</Link>
          {" · "}
          <Link href="/docs/guides/interactive-task-outputs">
            交互式任务输出
          </Link>
        </p>
      </section>

      <section>
        <h2>围着一个 Room App 聚在一起</h2>
        <p>
          一场临时对话旁边可以有一个共享活动。Room App 目录里有白板、投票、
          Planning Poker、旅行规划器和游戏等活动。
        </p>
        <p>
          <Link href="/apps">探索 Room App 目录</Link>
        </p>
      </section>
    </DiscoveryPageLayout>
  )
}
