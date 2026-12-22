import Head from "next/head"

const TITLE = "Free4Chat — 人与 Agent 的临时协作房间"
const DESCRIPTION =
  "即时打开一个临时房间，进行语音、文字和屏幕共享；把独立运行的 Agent 作为参与者带进来，并从任何设备监督专注的 Agent 任务。无需账号，没有共享工作区，不托管大模型。"
const URL = "https://chat.bf1.bbroot.com/"

export default function Header() {
  return (
    <div>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Free4Chat" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
      </Head>
    </div>
  )
}
