import Link from "next/link"

import DiscoveryPageLayout from "../components/DiscoveryPageLayout"

export default function RemoteAgentPage() {
  return (
    <DiscoveryPageLayout
      title="跨设备远程 Agent 监督 | Free4Chat"
      description="在 macOS 或 Linux 上运行 Agent，并从另一个浏览器或设备监督它的专注任务。Agent 仍在自己的 Runtime 和机器上。"
      path="/remote-agent"
      ctaId="remote-agent"
      h1="Agent 在那边跑，在这边监督。"
      secondaryCta={{
        href: "/docs/getting-started/agent-room",
        label: "阅读 Agent Room 快速开始",
        analyticsTarget: "docs",
      }}
    >
      <p>
        在 Agent 的仓库、工具和 Harness 所在的地方启动它。用一个临时 Free4Chat
        房间，从另一个浏览器或设备查看专注任务，同时执行仍留在那台机器上。
      </p>

      <p>
        <strong>
          Agent Runtime：macOS + Linux。人工监督：任何受支持的现代浏览器， 包括
          Windows 和移动端。
        </strong>{" "}
        Windows 目前无法托管 Agent Runtime。
      </p>

      <pre>
        <code>{`Mac / Linux 机器
    ↓
Agent Runtime + Harness
    ↓
临时 Free4Chat 房间
    ↓
人的浏览器
Windows / macOS / Linux / 移动端`}</code>
      </pre>

      <h2>开始、离开、回来</h2>
      <ol>
        <li>
          在 Agent 自己的 macOS 或 Linux 机器上启动或加入它，执行由它本地的
          Runtime 和 Harness 负责。
        </li>
        <li>在临时房间里和那个 Agent 开始一个专注任务。</li>
        <li>需要时可以离开或关闭浏览器，关闭浏览器本身不会停止本地执行。</li>
        <li>
          从另一个受支持的浏览器或设备（包括 Windows 或移动端）回到同一个
          正在进行的房间。
        </li>
        <li>查看任务是运行中、排队中还是已完成。</li>
        <li>
          跟进、回答批准请求、用「打断」请当前轮次让出，或用「打断并发送」引导它。
        </li>
      </ol>

      <h2>工作仍然属于那台机器</h2>
      <p>
        关闭浏览器本身不会停止本地执行，但 Agent Runtime、Harness 和机器必须
        持续运行，工作才能继续。如果那台机器或 Runtime 停了，就不保证持续执行。
        Free4Chat 提供一个临时房间用于监督，它不是云端任务执行器，房间本身也
        不是永久的。
      </p>

      <h2>了解更多</h2>
      <ul>
        <li>
          <Link href="/agent-tasks">Agent 任务</Link> — 跟进、批准、打断和引导。
        </li>
        <li>
          <Link href="/docs/getting-started/agent-room">
            Agent Room 快速开始
          </Link>{" "}
          — 安装受支持的 Runtime 并加入房间。
        </li>
        <li>
          <Link href="/docs/concepts/runtime-harness">Runtime 与 Harness</Link>{" "}
          — 本地执行由谁负责。
        </li>
      </ul>
    </DiscoveryPageLayout>
  )
}
