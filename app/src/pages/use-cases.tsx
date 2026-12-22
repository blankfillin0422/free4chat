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
        A temporary Room brings people and independently running Agents
        together. These scenarios show what that makes possible while each Agent
        keeps its own Runtime, Harness, tools, and machine.
      </p>

      <section>
        <h2>远程运行 Agent</h2>
        <p>
          Start work on a Mac or Linux machine. Check progress and steer the
          Agent later from another browser or device, including a Windows PC or
          phone. The Runtime stays on the machine where the Agent runs.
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
          Bring independently running Agents into one temporary Room without
          moving them into a hosted orchestrator. Codex can keep the repository,
          Claude another context, and Pi or Hermes run elsewhere; Humans decide
          what context and artifacts to share.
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
          Selected curated Room Apps can expose bounded semantic actions so an
          independently running Agent can work on the same artifact as the
          Humans. In the production Whiteboard, a Human sketches an
          architecture, asks a participating Codex, Claude, or other Agent to
          organize it, and the Agent observes the native scene before adding,
          moving, or connecting supported elements. The Human then edits those
          same elements directly and can ask the Agent to refine them again.
          This is App-specific participation, not a promise about every Room
          App.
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
          When text is awkward, an Agent Task can publish a bounded temporary
          interface such as a status panel, form, controls, or Room-shared
          state. An external Adapter can also expose one bounded semantic local
          capability through the Runtime for a Generated Task App to use after
          an explicit Human action. Local endpoints and credentials stay on the
          Runtime machine; this is not general device integration.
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
          A temporary conversation can have a shared activity beside it. The
          Room App catalog includes activities such as Whiteboard, polls,
          Planning Poker, Trip Planner, and games.
        </p>
        <p>
          <Link href="/apps">探索 Room App 目录</Link>
        </p>
      </section>
    </DiscoveryPageLayout>
  )
}
