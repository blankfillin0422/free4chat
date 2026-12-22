import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { trackAnalyticsEvent } from "@common/utils"

import AgentInviteControl from "./AgentInviteControl"

// #236 follow-up: AgentInviteCopied must keep EXACTLY its long-lived meaning
// — one event per ACTUAL successful clipboard write. Opening, viewing or
// closing the popover, and clipboard failures emit zero.
vi.mock("@common/utils", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@common/utils")>()
  return { ...actual, trackAnalyticsEvent: vi.fn() }
})

const INVITE_PROMPT = "Join my temporary Free4Chat room as an Agent.\n\nRoom: …"

function renderControl(open = false, onOpenChange = vi.fn()) {
  return render(
    <AgentInviteControl
      roomType="audio"
      invitePrompt={INVITE_PROMPT}
      open={open}
      onOpenChange={onOpenChange}
    />
  )
}

function installClipboard(resolve: boolean) {
  const writeText = resolve
    ? vi.fn().mockResolvedValue(undefined)
    : vi.fn().mockRejectedValue(new Error("blocked"))
  Object.assign(navigator, { clipboard: { writeText } })
  return writeText
}

function promptPreview(): HTMLElement {
  const element = screen
    .getAllByText((_content, node) => node?.tagName === "PRE")
    .find((node) => node.textContent === INVITE_PROMPT)
  if (!element) throw new Error("invite prompt preview not found")
  return element
}

beforeEach(() => {
  vi.mocked(trackAnalyticsEvent).mockClear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe("AgentInviteControl (#236 follow-up)", () => {
  it("opens via the header button without copying anything", () => {
    installClipboard(true)
    const onOpenChange = vi.fn()
    renderControl(false, onOpenChange)
    fireEvent.click(screen.getByRole("button", { name: "邀请 Agent" }))
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(trackAnalyticsEvent).not.toHaveBeenCalledWith(
      "AgentInviteCopied",
      expect.anything()
    )
  })

  it("shows the actual invite prompt read-only and the explicit copy action", () => {
    installClipboard(true)
    renderControl(true)
    expect(
      within(screen.getByRole("dialog")).getByText("邀请 Agent")
    ).toBeInTheDocument()
    expect(screen.getByText(/把你正在用的 Agent 带进这个房间。/)).toBeTruthy()
    expect(
      screen.getByText(
        /Agent 会在需要时在本地完成 Free4Chat 的设置并自行加入这个房间。/
      )
    ).toBeTruthy()
    expect(promptPreview()).toBeTruthy()
    expect(screen.getByRole("button", { name: "复制邀请提示词" })).toBeTruthy()
    // The header button never mutates into "Copied!".
    expect(screen.getByRole("button", { name: "邀请 Agent" })).toBeTruthy()
  })

  it("emits exactly one AgentInviteCopied only after a successful copy", async () => {
    const writeText = installClipboard(true)
    renderControl(true)

    // Opening/viewing the popover emitted nothing.
    expect(trackAnalyticsEvent).not.toHaveBeenCalledWith(
      "AgentInviteCopied",
      expect.anything()
    )

    fireEvent.click(screen.getByRole("button", { name: "复制邀请提示词" }))
    expect(writeText).toHaveBeenCalledWith(INVITE_PROMPT)
    expect(
      await screen.findByText(/✓ 邀请提示词已复制，粘贴到你的 Agent 里。/)
    ).toBeInTheDocument()
    // Exactly one AgentInviteCopied, only after the clipboard write settled.
    await waitFor(() => expect(trackAnalyticsEvent).toHaveBeenCalledTimes(1))
    expect(trackAnalyticsEvent).toHaveBeenCalledWith("AgentInviteCopied", {
      surface: "room",
      roomType: "audio",
    })
    // Header button and primary action stay stable.
    expect(screen.getByRole("button", { name: "复制邀请提示词" })).toBeTruthy()
    expect(
      screen.queryByRole("button", {
        name: "✓ 邀请提示词已复制，粘贴到你的 Agent 里。",
      })
    ).toBeNull()
  })

  it("emits zero AgentInviteCopied on clipboard failure and shows in-popover feedback", async () => {
    installClipboard(false)
    renderControl(true)
    fireEvent.click(screen.getByRole("button", { name: "复制邀请提示词" }))
    expect(trackAnalyticsEvent).not.toHaveBeenCalledWith(
      "AgentInviteCopied",
      expect.anything()
    )
    expect(
      await screen.findByText("剪贴板访问被阻止，请重试。")
    ).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "复制邀请提示词" })).toBeEnabled()
  })

  it("emits one additional AgentInviteCopied per successful re-copy", async () => {
    installClipboard(true)
    renderControl(true)
    const copy = screen.getByRole("button", { name: "复制邀请提示词" })
    fireEvent.click(copy)
    fireEvent.click(copy)
    await waitFor(() => expect(trackAnalyticsEvent).toHaveBeenCalledTimes(2))
    expect(trackAnalyticsEvent).toHaveBeenCalledWith("AgentInviteCopied", {
      surface: "room",
      roomType: "audio",
    })
    expect(screen.getAllByRole("status").length).toBeGreaterThan(0)
  })

  it("closes on Escape and outside clicks", () => {
    const onOpenChange = vi.fn()
    renderControl(true, onOpenChange)
    fireEvent.keyDown(document, { key: "Escape" })
    expect(onOpenChange).toHaveBeenCalledWith(false)

    onOpenChange.mockClear()
    renderControl(true, onOpenChange)
    fireEvent.mouseDown(document.body)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})
