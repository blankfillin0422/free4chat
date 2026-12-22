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
        Start the Agent where its repository, tools, and Harness already are.
        Use a temporary Free4Chat Room to check a focused Task from another
        browser or device while execution stays on that machine.
      </p>

      <p>
        <strong>
          Agent Runtime: macOS + Linux. Human supervision: any supported modern
          browser, including Windows and mobile.
        </strong>{" "}
        Windows does not currently host the Agent Runtime.
      </p>

      <pre>
        <code>{`Mac / Linux machine
    ↓
Agent Runtime + Harness
    ↓
temporary Free4Chat Room
    ↓
Human browser
Windows / macOS / Linux / mobile`}</code>
      </pre>

      <h2>开始、离开、回来</h2>
      <ol>
        <li>
          Start or join your Agent on its own macOS or Linux machine. Its local
          Runtime and Harness own execution.
        </li>
        <li>Start a focused Task with that Agent in a temporary Room.</li>
        <li>
          Leave or close the browser if needed. Closing it does not itself stop
          local execution.
        </li>
        <li>
          Return to the same live Room from another supported browser or device,
          including Windows or mobile.
        </li>
        <li>Inspect whether the Task is Running, Queued, or Completed.</li>
        <li>
          Follow up, answer an approval request, ask the active turn to yield
          with Interrupt, or steer it with Interrupt &amp; Send.
        </li>
      </ol>

      <h2>工作仍然属于那台机器</h2>
      <p>
        Closing a browser does not itself stop local execution, but the Agent
        Runtime, Harness, and machine must keep running for that work to
        continue. If that machine or Runtime stops, durable execution is not
        promised. Free4Chat provides a temporary Room for supervision; it is not
        a cloud job runner, and the Room itself is not permanent.
      </p>

      <h2>了解更多</h2>
      <ul>
        <li>
          <Link href="/agent-tasks">Agent 任务</Link> —
          跟进、批准、打断（Interrupt）和引导（Steer）。
        </li>
        <li>
          <Link href="/docs/getting-started/agent-room">
            Agent Room 快速开始
          </Link>{" "}
          — install a supported Runtime and join a Room.
        </li>
        <li>
          <Link href="/docs/concepts/runtime-harness">Runtime 与 Harness</Link>{" "}
          — how local execution is owned.
        </li>
      </ul>
    </DiscoveryPageLayout>
  )
}
