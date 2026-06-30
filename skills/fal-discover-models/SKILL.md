---
name: fal-discover-models
description: "Use when choosing a fal.ai model for a task — search the catalog, get recommendations, inspect a model's input/output schema, and check pricing before generating."
---

# fal-discover-models

## Purpose

Pick the right fal model and understand its inputs and cost before spending. Read-only: this skill
never runs a generation. Requires the `fal` MCP (`FAL_AI_API_KEY` in the environment). Blast radius:
none.

## Procedure

1. Clarify the goal: modality (image / video / audio / 3D), style, and constraints (resolution,
   duration, speed, budget).
2. Find candidates:
   - `recommend_model` with a natural-language description of the desired output, or
   - `search_models` with keywords or a category for a broader list.
3. For the leading candidate(s), call `get_model_schema` to read required and optional inputs, the
   output shape, and whether the model is synchronous (`run_model`) or asynchronous (`submit_job`).
4. Call `get_pricing` for the candidate(s) and report the per-run cost.
5. If the user needs usage guidance, `search_docs` for the model's guide or examples.
6. Present a short comparison (model id, what it is good for, key inputs, sync vs async, cost) and a
   recommendation. Stop here — generation is a separate skill.

## User-Ask Points

None (read-only). Hand off to `fal-generate-image` or `fal-generate-video` once a model is chosen.

## Wraps

`recommend_model`, `search_models`, `get_model_schema`, `get_pricing`, `search_docs`.
