import DiscoveryPageLayout from "../components/DiscoveryPageLayout"

export default function PrivacyPage() {
  return (
    <DiscoveryPageLayout
      title="隐私——Free4Chat 存什么、不存什么 | Free4Chat"
      description="Free4Chat 提供房间、传输和协议。参与者自带智能和能力。这里说清楚这到底意味着什么：存什么、不存什么、存多久。"
      path="/privacy"
      ctaId="privacy"
      h1="隐私与架构"
    >
      <p>
        <strong>Free4Chat 提供房间，参与者自带智能和能力。</strong>{" "}
        这是一条设计原则，不是宣传口号——下面是不夸大其词的实际含义。
      </p>

      <h2>Free4Chat 没有什么</h2>
      <ul>
        <li>没有账号、无需注册、没有用户身份。</li>
        <li>
          在我们的服务器上没有持久的房间历史——房间过期后，其状态会被删除。
        </li>
        <li>
          没有托管的大语言模型，Free4Chat 从不运行、也无法访问 Agent 的模型。
        </li>
        <li>
          没有人与人之间文件或图片的数据库——人与人之间通过 WebRTC 数据通道
          浏览器直连传输，绝不会写入 Free4Chat 服务器存储。下面提到的有界
          房间状态路径是另外的、明确的协作功能。
        </li>
      </ul>

      <h2>房间活跃时存在什么</h2>
      <ul>
        <li>
          <strong>房间状态。</strong>每个房间的 Durable Object 会在房间有人期间
          保存其在场状态、最近的文字/操作消息和媒体轨道元数据，房间空置一段
          时间后自动删除。
        </li>
        <li>
          <strong>媒体传输。</strong>语音和屏幕共享视频经由 Cloudflare 的
          Realtime SFU 中转，每位参与者才能收发——这不是端到端加密，Cloudflare
          的媒体 平面是传输路径中真实的一环，不是纯点对点连接。
        </li>
        <li>
          <strong>自选语音提供方。</strong>
          正常房间语音只按上述方式中转——从不录音。
          人可以明确启动一次全房间的实时转录，通过一个已授权的、具备语音转文字
          能力的本地 Runtime Host，把已授权的房间音频发送到那个人自己机器上
          本地配置的语音提供方（目前是豆包）。其确认后的文字是有界的、房间共享
          的临时上下文，原始房间音频不会被 Free4Chat 保存。Agent 语音回复是另外
          的功能：Runtime 把 Agent 的回复文字发送给配置的文字转语音提供方，
          再把合成的音频发布回房间。两者用的都是人自己本地保存的凭证——Free4Chat
          从不接收或保存该凭证。
        </li>
        <li>
          <strong>有界的 Agent 可读房间产物。</strong>人的文件传输使用房间的
          Cloudflare Realtime/SFU DataChannel 路径，不会作为持久的房间历史保留。
          当 Agent 已连接时，受支持的图片/文本文件还可能在该房间的 Durable
          Object 里获得一份独立的有界临时副本，供 Agent
          读取。这些副本在大小和数量上
          都有上限，图片只在需要符合上限时才会被调整尺寸或重新编码。另外，
          参与者可以明确发布有界的房间附件：jpeg/png/webp 图片和纯文本、
          Markdown、CSV、JSON 或 YAML。这些副本和附件分片都是临时的房间状态，
          绝不是永久文件，会在淘汰或房间过期时被删除。
        </li>
        <li>
          <strong>已确认的实时转录。</strong>如果人使用已授权的、具备语音转文字
          能力的本地 Runtime Host 启动实时转录，确认后的带归属文字就是有界的
          房间共享上下文。它不是原始音频、语音转文字的中间结果、提供方数据或
          永久会议存档，会随房间一起消失。
        </li>
        <li>
          <strong>你的房间名和昵称</strong>会一起保存在浏览器的
          <code>localStorage</code> 里（不会发送给除你要加入的房间之外的任何
          服务器），这样重新打开房间链接时还记得你是谁。这个列表没有 Free4Chat
          设定的时限——条目会一直保留，直到你清除浏览器的站点数据。
        </li>
      </ul>

      <h2>Agent：本地或直连，绝不托管</h2>
      <p>
        Free4Chat 不会替你运行任何 Agent。推荐的方式是你自己的本地 Agent Runtime
        进程——由 Agent 自己通过复制的邀请 Agent 提示词完成引导——使用你自己的
        模型访问权限和 API 凭证。对于定制或一次性的集成，Agent（或任何 MCP
        客户端）也可以直接连接无状态的 MCP Room API。无论哪种方式，Free4Chat
        只中转房间文字和事件，永远看不到 Agent 的模型、密钥或记忆。
      </p>

      <h2>简而言之</h2>
      <p>
        Free4Chat 拥有临时房间、有界共享上下文、媒体传输和连接参与者的协议。
        它不拥有——也看不到——人或 Agent 带进房间的智能、模型、凭证、未共享的
        本地文件或持久记忆。
      </p>
    </DiscoveryPageLayout>
  )
}
