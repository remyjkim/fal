---
name: fal-generate-video
description: "Use when generating a video from a prompt or image via fal.ai — submit an async job, poll to completion, and save the result. Spends credits."
---

# fal-generate-video

## Purpose

Generate a video with a fal model. Video models are asynchronous (submit, poll, fetch). Requires the
`fal` MCP (`FAL_AI_API_KEY`). Blast radius: medium — spends fal credits (video costs more than image)
and writes files. Confirm cost before submitting.

## Procedure

1. Choose a model (`fal-discover-models` or `recommend_model`) — e.g. a Veo, Kling, or Hailuo variant.
2. `get_model_schema`: build inputs (prompt, duration, resolution, aspect ratio; for image-to-video,
   the source image). Ask for required-and-unspecified inputs.
3. If image-to-video or a reference is needed, `upload_file` the source and use the returned URL.
4. Cost gate: `get_pricing`; show the estimate and inputs. Ask the user to confirm before submitting
   (see User-Ask Points).
5. On approval, `submit_job` and capture the job id.
6. Poll `check_job` at a sensible interval and report progress. If the user aborts or the job exceeds
   an agreed timeout, `cancel_job`.
7. On completion, `get_job_result`, download the video to the user's chosen path, and record
   provenance (model, prompt, inputs, job id, cost, timestamp).
8. Report the saved path and provenance.

## User-Ask Points

1. Before `submit_job`: confirm the model, inputs, and the `get_pricing` estimate.
2. Before `cancel_job`: confirm cancellation when the user requests it.
3. Before overwriting an existing file: confirm the output path.

## Wraps

`get_model_schema`, `upload_file`, `get_pricing`, `submit_job`, `check_job`, `get_job_result`, `cancel_job`.
