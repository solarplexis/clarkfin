/**
 * The OpenAI chat model every AI route uses, and the request settings it needs.
 *
 * OPENAI_MODEL overrides the default, so the model can change (or roll back)
 * with an env var and no code change.
 *
 * GPT-6 models are reasoning models. Compared with gpt-4o they reject
 * `max_tokens` (use `max_completion_tokens`, which gpt-4o also accepts) and
 * run a reasoning pass unless `reasoning_effort` is "none", which these short
 * answers don't need. gpt-4o in turn rejects `reasoning_effort`, so it is only
 * sent to models that take it.
 */

// gpt-4o retires on 2027-01-14.
export const DEFAULT_CHAT_MODEL = "gpt-6-luna";

export function chatModel(): string {
  return process.env.OPENAI_MODEL || DEFAULT_CHAT_MODEL;
}

/** Settings that depend on the model. Spread into the chat completion request. */
export function chatModelParams(model: string): { reasoning_effort?: "none" } {
  return /^gpt-6/.test(model) ? { reasoning_effort: "none" } : {};
}
