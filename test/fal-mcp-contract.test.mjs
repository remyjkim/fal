import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function text(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

test("manifest declares the immutable 0.2.2 validation contract", async () => {
  const manifest = JSON.parse(await text("card.json"));

  assert.equal(manifest.name, "@remyjkim/fal");
  assert.equal(manifest.version, "0.2.2");
  assert.equal(manifest.harness.minVersion, "0.6.0");
  assert.equal(manifest.lastValidatedWith, "0.9.0");
});

test("hosted MCP endpoint uses environment-backed bearer authentication", async () => {
  const manifest = JSON.parse(await text("card.json"));
  const server = JSON.parse(await text("mcp-servers/fal.json"));

  for (const candidate of [manifest.servers.fal, server]) {
    assert.equal(candidate.transport, "http");
    assert.equal(candidate.url, "https://mcp.fal.ai/mcp");
    assert.deepEqual(candidate.headers, {
      Authorization: "Bearer ${FAL_AI_API_KEY}",
    });
  }
});

test("source describes the current nine-tool MCP surface", async () => {
  const content = [
    await text("card.json"),
    await text("mcp-servers/fal.json"),
    await text("skills/fal-discover-models/SKILL.md"),
    await text("skills/fal-generate-image/SKILL.md"),
    await text("skills/fal-generate-video/SKILL.md"),
    await text("skills/fal-manage-credentials/SKILL.md"),
  ].join("\n");

  assert.match(content, /9-tool surface/);
  assert.doesNotMatch(content, /11-tool surface/);
});

test("async video workflow uses check_job for status, result, and cancellation", async () => {
  const video = await text("skills/fal-generate-video/SKILL.md");

  assert.match(video, /check_job[^\n]*action[^\n]*status/i);
  assert.match(video, /check_job[^\n]*action[^\n]*result/i);
  assert.match(video, /check_job[^\n]*action[^\n]*cancel/i);
  assert.doesNotMatch(video, /get_job_result/);
  assert.doesNotMatch(video, /cancel_job/);
});
