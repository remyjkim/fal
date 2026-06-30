---
name: fal-generate-image
description: "Use when generating an image from a prompt via fal.ai — select a model, build inputs from its schema, run it, and save the asset with provenance. Spends credits."
---

# fal-generate-image

## Purpose

Generate an image with a fal model and save it locally. Requires the `fal` MCP (`FAL_AI_API_KEY`).
Blast radius: medium — spends fal credits and writes files. Always confirm cost and prompt before
running.

## Procedure

1. Choose a model: if the user has not picked one, use `fal-discover-models` (or `recommend_model`)
   to select an image model (e.g. a Flux variant).
2. Read inputs: `get_model_schema` for the chosen model. Build the input object (prompt, size,
   guidance, seed, etc.) from the schema; ask the user for anything required and unspecified.
3. If the model needs an input image (img2img or a reference), `upload_file` it first and use the
   returned URL.
4. Cost gate: call `get_pricing`; show the estimated cost and the final prompt and inputs. Ask the
   user to confirm before spending (see User-Ask Points).
5. On approval, `run_model` (image models are typically synchronous).
6. Save the returned asset to disk (download into the user's chosen path; default to a sensible
   project assets directory). Record provenance next to it: model id, prompt, inputs, seed, cost,
   timestamp.
7. Report the saved path and provenance. Offer a re-roll (new seed) or a parameter tweak.

## User-Ask Points

1. Before `run_model`: confirm the model, the final prompt and inputs, and the `get_pricing` estimate.
2. Before overwriting an existing file: confirm the output path.

## Wraps

`get_model_schema`, `upload_file`, `get_pricing`, `run_model`.
