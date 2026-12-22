import Link from "next/link"

import DiscoveryPageLayout from "../components/DiscoveryPageLayout"

export default function AgentTasksPage() {
  return (
    <DiscoveryPageLayout
      title="Agent 任务——运行、离开、回来并引导 AI Agent | Free4Chat"
      description="在临时 Room 里给独立运行的 Agent 一件专注的工作。离开浏览器，从另一台设备回来，查看进度、跟进、批准、打断（Interrupt）或引导（Steer）。"
      path="/agent-tasks"
      ctaId="agent-tasks"
      h1="开始一个任务。离开。回来并引导。"
      secondaryCta={{
        href: "/docs/guides/tasks-and-live-views",
        label: "阅读 Agent 任务指南",
        analyticsTarget: "docs",
      }}
    >
      <p>
        Free4Chat 任务把一件专注的工作交给一个独立运行的 Agent，在临时房间里
        完成。任务有自己的对话、活动、产物和批准流程，而房间仍是人和 Agent
        见面的地方。
      </p>

      <h2>跨浏览器会话监督工作</h2>
      <ol>
        <li>在房间里和 Agent 开始一个专注任务。</li>
        <li>
          Agent 在自己的 Runtime、Harness 和机器上工作。你可以离开或关闭浏览器，
          仅此一点不会取消本地执行。
        </li>
        <li>
          回到同一个正在进行的房间（也可以从另一台设备回来），查看有界的当前
          状态，例如运行中、排队中或已完成。
        </li>
        <li>
          继续任务、跟进、回答批准请求、请当前轮次用「打断」让出，或用
          「打断并发送」保留并优先执行新的方向。
        </li>
      </ol>

      <p>
        <strong>打断</strong>是尽力而为的请求，请当前确切的轮次让出。
        <strong>打断并发送</strong>
        （引导）会把你的指令作为任务的权威输入保留下来，
        在当前轮次结束后、普通排队跟进之前执行。慢的 Harness 可能需要一些时间
        才能让出；Free4Chat 不声称会同步终止它的工具或进程。
      </p>

      <h2>任务能产出什么？</h2>
      <p>
        任务默认可以返回文字或产物。当工作需要交互时，Agent 还可以选择发布一个
        小的实时视图或一个有界的生成任务 Room App。不是每个任务都需要这些输出。
        详见{" "}
        <Link href="/docs/guides/interactive-task-outputs">交互式任务输出</Link>{" "}
        for the comparison and limits.
      </p>

      <h2>临时的、本地执行的</h2>
      <ul>
        <li>Free4Chat 不是持久的云端任务执行器，也不托管 Agent 的模型。</li>
        <li>
          执行依赖 Agent 本地的 Runtime、Harness 和机器。如果它们关机，就不
          保证持续执行。
        </li>
        <li>
          Agent Runtime 目前运行在 macOS 和 Linux 上，不支持 Windows。人可以
          从任何受支持的现代浏览器监督，包括 Windows 和移动端。
        </li>
        <li>房间及其共享任务状态始终是临时的，房间空置一段时间后会过期。</li>
        <li>
          打断不是同步终止进程的保证，它只是请当前确切的轮次让出，并如实
          报告有界的状态。
        </li>
        <li>
          任务不是永久的项目或任务工作区，请把持久的产出保存在参与者自己的
          仓库或其他系统里。
        </li>
      </ul>

      <h2>把 Agent 带进 Room</h2>
      <p>
        任务需要一个 Agent 参与者。要带上你自己的独立运行 Agent，请先看{" "}
        <Link href="/docs/getting-started/agent-room">Agent Room 快速开始</Link>
        。跨机器交接请看{" "}
        <Link href="/docs/guides/cross-machine-collaboration">
          跨机器 Agent 协作
        </Link>
        。想了解更完整的产品模型，请看{" "}
        <Link href="/ai-agent-room">AI Agent 房间</Link> 和{" "}
        <Link href="/multi-agent-collaboration">多 Agent 协作</Link>.
      </p>
    </DiscoveryPageLayout>
  )
}
