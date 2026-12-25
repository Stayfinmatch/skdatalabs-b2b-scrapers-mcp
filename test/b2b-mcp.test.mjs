import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const binPath = path.join(rootDir, "bin/skdatalabs-b2b-mcp.mjs");

test("package.json, server.json, and plugin manifests match v2.6.0 with zero external dependencies", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
  const srv = JSON.parse(fs.readFileSync(path.join(rootDir, "server.json"), "utf8"));
  const grokP = JSON.parse(fs.readFileSync(path.join(rootDir, ".grok-plugin/plugin.json"), "utf8"));
  const agentP = JSON.parse(fs.readFileSync(path.join(rootDir, "plugin.json"), "utf8"));
  assert.equal(pkg.name, "skdatalabs-b2b-mcp");
  assert.equal(pkg.version, "2.6.0");
  assert.equal(pkg.license, "MIT");
  assert.deepEqual(pkg.dependencies || {}, {});
  assert.equal(srv.name, "io.github.Stayfinmatch/skdatalabs-b2b-mcp");
  assert.equal(srv.version, "2.6.0");
  assert.equal(grokP.name, "skdatalabs-b2b");
  assert.equal(grokP.version, "2.6.0");
  assert.equal(agentP.version, "2.6.0");
});

test("strict single-origin *.skdatalabs.com allowlist & zero private-key handling in CLI", () => {
  const src = fs.readFileSync(binPath, "utf8");
  assert.equal(src.includes("ALLOWED_SKDL_HOSTS"), true);
  for (const forbidden of ["PRIVATE_KEY", "MNEMONIC", "api.apify.com", "workers.dev", "verify-tx", "redeem-tx"]) {
    assert.equal(src.includes(forbidden), false, `Forbidden string found: ${forbidden}`);
  }
});

test("Dockerfile COPY targets and ENTRYPOINT script exist in repository", () => {
  const df = fs.readFileSync(path.join(rootDir, "Dockerfile"), "utf8");
  assert.equal(/\bserver\.js\b/.test(df), false, "Dockerfile must not reference deleted server.js");
  assert.equal(df.includes("bin/skdatalabs-b2b-mcp.mjs"), true);
  assert.equal(fs.existsSync(binPath), true);
});

test("CLI --help prints --b2b, --kyb, and set-key modes cleanly", () => {
  const res = spawnSync(process.execPath, [binPath, "--help"], { encoding: "utf8" });
  assert.equal(res.status, 0);
  assert.equal(res.stdout.includes("--b2b"), true);
  assert.equal(res.stdout.includes("--kyb"), true);
  assert.equal(res.stdout.includes("set-key"), true);
});

test("MIT LICENSE file is present and valid", () => {
  const lic = fs.readFileSync(path.join(rootDir, "LICENSE"), "utf8");
  assert.equal(lic.includes("MIT License"), true);
});

test("stdio MCP initialize and ping handshakes respond deterministically with v2.6.0", async () => {
  const child = spawn(process.execPath, [binPath, "--b2b"], { stdio: ["pipe", "pipe", "pipe"] });
  const lines = await new Promise((resolve, reject) => {
    const collected = [];
    let buf = "";
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error("MCP stdio test timed out"));
    }, 5000);
    child.stdout.on("data", (chunk) => {
      buf += chunk.toString("utf8");
      const parts = buf.split("\n");
      buf = parts.pop() || "";
      for (const p of parts) {
        if (p.trim()) collected.push(JSON.parse(p.trim()));
      }
      if (collected.length >= 2) {
        clearTimeout(timer);
        child.kill();
        resolve(collected);
      }
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }) + "\n");
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "ping", params: {} }) + "\n");
  });
  assert.equal(lines[0].result.serverInfo.name, "skdatalabs-b2b-mcp");
  assert.equal(lines[0].result.serverInfo.version, "2.6.0");
  assert.deepEqual(lines[1].result, {});
});
