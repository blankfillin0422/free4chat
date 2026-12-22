import type { AgentActivityState } from "../room/types"

// #409: the exact canonical Room turn an Agent activity belongs to. This is a
// shared Browser + Room validation rule, not a Durable Object implementation
// detail: the browser binds a Human click to it and RoomSession verifies the
// same value. It must therefore be a positive JavaScript-safe integer so every
// side compares the identical number.
export const MAX_AGENT_ACTIVITY_TURN_SEQUENCE = Number.MAX_SAFE_INTEGER

export function isAgentActivityTurnSequence(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value > 0 &&
    value <= MAX_AGENT_ACTIVITY_TURN_SEQUENCE
  )
}

export function agentActivityLabel(state: AgentActivityState): string {
  switch (state) {
    case "working":
      return "进行中"
    case "waiting_approval":
      return "等待批准"
    case "queued":
      return "排队中"
  }
}

export function agentActivityStatus(state: AgentActivityState): string {
  return state === "working" ? "进行中…" : agentActivityLabel(state)
}
