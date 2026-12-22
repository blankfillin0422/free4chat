import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

vi.mock("next/router", () => ({
  useRouter: () => ({ push: vi.fn() }),
}))

import Home from "../../pages/index"

describe("Home page", () => {
  it("renders real product content immediately, with no Turnstile challenge blocking the view", () => {
    render(<Home />)

    const heroHeading = screen.getByRole("heading", {
      name: /打开一个房间，把人和 Agent 聚在一起。/i,
    })
    expect(heroHeading).toBeInTheDocument()
    const pageContent = heroHeading.closest("main")?.firstElementChild
    expect(pageContent).not.toHaveClass("overflow-y-auto")
    const signalText = heroHeading.querySelector(".signal-collapse-text")
    expect(signalText).toHaveClass("signal-collapse-text", "psy-headline")
    expect(heroHeading).not.toHaveClass("psy-headline")
    expect(
      screen.getByText("FREE4CHAT://RELAY — LINK READY")
    ).toBeInTheDocument()
    const joinButton = screen.getByRole("button", {
      name: "进入房间",
    })
    expect(joinButton).toBeInTheDocument()
    expect(joinButton).toHaveTextContent("进入房间 →")
    expect(screen.getByPlaceholderText("房间名")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("昵称")).toBeInTheDocument()
    expect(
      screen.getByRole("link", {
        name: "从终端创建并加入 Room →",
      })
    ).toHaveAttribute("href", "/docs/getting-started/agent-room")
    expect(
      screen.getByText("$ free4chat-agent room create --agent pi --name Pi")
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        "Agent Runtime：macOS + Linux。人工监督：支持的浏览器，包括 Windows 和移动设备。"
      )
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        "一个有范围的沙箱小应用，带有 Room 共享状态，并可经明确操作访问来源 Runtime 有范围的本地能力。"
      )
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", {
        name: "把本地能力带进 Room，而不必把它搬上云。",
      })
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        "Runtime 可以通过外部 Adapter 投射一个有范围的语义能力。生成的任务 App 可以在人明确操作时使用它，而本地端点和凭证仍留在本地。"
      )
    ).toBeInTheDocument()
    expect(
      screen.getByRole("link", {
        name: "交互式任务输出如何工作 →",
      })
    ).toHaveAttribute("href", "/docs/guides/interactive-task-outputs")
    expect(
      screen.getByText("// when_you_need_another_agent")
    ).toBeInTheDocument()
    expect(
      screen.queryByText("// when_you_need_another_capability")
    ).not.toBeInTheDocument()

    // The homepage explore slots answer "what can I do with Free4Chat?" and
    // route to the product pages; docs and API entry points stay in the
    // footer, and the Agent quick start owns the developer card above.
    expect(screen.getByRole("link", { name: "临时房间 →" })).toHaveAttribute(
      "href",
      "/temporary-chat-room"
    )
    expect(
      screen.getByRole("link", { name: "AI Agent 房间 →" })
    ).toHaveAttribute("href", "/ai-agent-room")
    const exploreNav = screen.getByRole("navigation", {
      name: "探索 Free4Chat",
    })
    expect(
      within(exploreNav).getByRole("link", { name: "多 Agent 协作 →" })
    ).toHaveAttribute("href", "/multi-agent-collaboration")
    expect(screen.getByRole("link", { name: "Room App →" })).toHaveAttribute(
      "href",
      "/apps"
    )
    expect(
      screen.getByRole("link", { name: "探索使用场景 →" })
    ).toHaveAttribute("href", "/use-cases")
    expect(screen.getByRole("link", { name: "文档 →" })).toHaveAttribute(
      "href",
      "/docs"
    )

    // The stale immediate-expiry wording must not come back.
    expect(
      screen.queryByText(/once everyone has left/i)
    ).not.toBeInTheDocument()

    // The old global gate rendered this instead of the page. It must be gone.
    expect(
      screen.queryByText(/verifying you.re human/i)
    ).not.toBeInTheDocument()
  })

  it("prefills separate cosmic defaults and keeps both dice controls wired", async () => {
    render(<Home />)

    await waitFor(() => {
      const room = screen.getByLabelText("房间名") as HTMLInputElement
      const nickname = screen.getByLabelText("昵称") as HTMLInputElement
      expect(room.value).toMatch(/^[a-z]+-[a-z]+-[a-z0-9]+$/)
      expect(nickname.value).toMatch(/^[A-Z][a-z]+$/)
    })

    fireEvent.click(screen.getByTitle("随机生成房间名"))
    fireEvent.click(screen.getByTitle("随机生成昵称"))
    expect((screen.getByLabelText("房间名") as HTMLInputElement).value).toMatch(
      /^[a-z]+-[a-z]+-[a-z0-9]+$/
    )
    expect((screen.getByLabelText("昵称") as HTMLInputElement).value).toMatch(
      /^[A-Z][a-z]+$/
    )
  })
})
