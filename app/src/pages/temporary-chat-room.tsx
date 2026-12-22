import Link from "next/link"

import DiscoveryPageLayout from "../components/DiscoveryPageLayout"

export default function TemporaryChatRoomPage() {
  return (
    <DiscoveryPageLayout
      title="临时聊天室——无需注册，没有历史 | Free4Chat"
      description="即时打开一个临时房间，进行语音、文字、文件和屏幕共享。无需账号、无需注册——空房间会自动过期，所以没有永久历史。"
      path="/temporary-chat-room"
      ctaId="temporary-chat-room"
      h1="一个用于语音、文字和屏幕共享的临时房间"
    >
      <p>
        Free4Chat
        的房间只为一次对话而存在，然后消失。不用创建账号，不用安装任何东西——打开一个房间，分享链接，开始聊天。
      </p>

      <h2>你能得到什么</h2>
      <ul>
        <li>语音聊天，就在浏览器里。</li>
        <li>文字聊天，支持表情回应。</li>
        <li>文件和图片传输，带内联预览。</li>
        <li>屏幕共享（桌面浏览器）。</li>
        <li>分享就是一个链接：复制 Room 链接发出去就行。</li>
      </ul>

      <h2>为什么它是临时的</h2>
      <ul>
        <li>无需注册、无需账号、无需管理身份。</li>
        <li>在我们的服务器上没有永久房间历史——空房间会自动过期。</li>
        <li>Room 没有固定倒计时：有人在里面时一直开着，空了一段时间后过期。</li>
      </ul>

      <h2>需要知道的事</h2>
      <p>
        Free4Chat 不是端到端加密的聊天工具：媒体需要中转，多位参与者才能
        互相听到、看到；你的房间名和昵称会保存在浏览器的{" "}
        <code>localStorage</code> 里，直到你清除它。完整说明见{" "}
        <Link href="/privacy">隐私</Link>。
      </p>

      <h2>深入了解</h2>
      <ul>
        <li>
          <Link href="/docs/getting-started/browser-room">
            浏览器 Room 快速开始
          </Link>{" "}
          — 一步步创建并分享房间。
        </li>
        <li>
          <Link href="/docs/concepts/room">房间与所有权</Link> — Room
          拥有什么、每个参与者保留什么。
        </li>
        <li>
          也想让 Agent 进房间？看看{" "}
          <Link href="/ai-agent-room">AI Agent 房间</Link>。
        </li>
      </ul>
    </DiscoveryPageLayout>
  )
}
