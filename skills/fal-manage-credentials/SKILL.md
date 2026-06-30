---
name: fal-manage-credentials
description: "Use when setting up or troubleshooting fal.ai access — verify FAL_AI_API_KEY is present and authenticates, and point to the dashboard. No secret is written or printed."
---

# fal-manage-credentials

## Purpose

Confirm the agent can reach fal before generating. The `fal` MCP authenticates with a bearer
`FAL_AI_API_KEY` resolved from the environment. This skill checks presence and connectivity; it never
prints or writes the key. Blast radius: none.

## Procedure

1. Check presence: confirm `FAL_AI_API_KEY` is set in the environment the agent runs in. If absent,
   tell the user to export it — it is not auto-loaded from a project `.env` — and where to get one:
   https://fal.ai/dashboard/keys.
2. Check connectivity: make a lightweight read-only call (`search_models` or `recommend_model`). A
   successful response confirms the key authenticates; a 401 or unauthorized means the key is missing,
   wrong, or not in the agent's environment.
3. If the MCP tools are not visible at all, confirm the card is applied (`drwn card status`) and
   materialized (`drwn write`), and that the host (Claude, Codex, or Cursor) loaded the server.
4. Report status: present, authenticates, tools available — or the specific failure and its fix.
   Never echo the key value.

## User-Ask Points

None. Setup and diagnostic only.

## Wraps

`search_models` (or `recommend_model`) as a connectivity probe.
