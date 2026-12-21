#!/usr/bin/env node
// SK Data Labs — Official B2B Datasets & 9-Chain KYB Payment Firewall MCP Server (v2.6.0)
// Security & Supply-Chain Guarantee:
//   • Zero npm dependencies; zero private keys read, accepted, or stored.
//   • Strict single-origin boundary: communicates exclusively with verified `*.skdatalabs.com` endpoints
//     (`api.skdatalabs.com`, `b2b.skdatalabs.com`, `kyb.skdatalabs.com`); never relays tokens to third-party hosts.
import fs from "node:fs";
import https from "node:https";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";

const PKG_VERSION = "2.6.0";
const CRED_DIR = path.join(os.homedir(), ".skdatalabs");
const CRED_FILE = path.join(CRED_DIR, "credentials.json");
const ALLOWED_SKDL_HOSTS = new Set([
  "api.skdatalabs.com",
  "b2b.skdatalabs.com",
  "kyb.skdatalabs.com",
  "skdatalabs.com",
]);

function saveStoredApiKey(rawKey) {
  const clean = String(rawKey || "").replace(/^Bearer\s+/i, "").trim();
  if (!clean || clean.length < 12) {
    console.error("Usage: npx -y skdatalabs-b2b-mcp@latest set-key skv_live_YOUR_KEY");
    process.exit(1);
  }
  fs.mkdirSync(CRED_DIR, { recursive: true, mode: 0o700 });
  fs.writeFileSync(
    CRED_FILE,
    JSON.stringify({ apiKey: clean, updatedAt: new Date().toISOString() }, null, 2) + "\n",
    { mode: 0o600 }
  );
  console.log(
    `[SK Data Labs] API key saved to ${CRED_FILE} (0600). Active immediately in Claude Desktop / Cursor with zero restart!`
  );
}

function loadActiveApiKey() {
  const envKey = (
    process.env.SKDATALABS_API_KEY ||
    process.env.SKVERITY_API_KEY ||
    process.env.WHOP_LICENSE_KEY ||
    ""
  ).trim();
  if (envKey) return envKey;
  try {
    if (fs.existsSync(CRED_FILE)) {
      const j = JSON.parse(fs.readFileSync(CRED_FILE, "utf8"));
      if (j && typeof j.apiKey === "string" && j.apiKey.trim()) return j.apiKey.trim();
    }
  } catch {}
  return "";
}

const argv = process.argv.slice(2);
const setKeyIdx = argv.findIndex((a) => a === "set-key" || a === "--set-key");
if (setKeyIdx !== -1) {
  saveStoredApiKey(argv[setKeyIdx + 1] || "");
  process.exit(0);
}
const eqSetKey = argv.find((a) => a.startsWith("--set-key="));
if (eqSetKey) {
  saveStoredApiKey(eqSetKey.split("=", 2)[1] || "");
  process.exit(0);
}

if (argv.includes("--help") || argv.includes("-h")) {
  console.log(
    [
      `skdatalabs-b2b-mcp v${PKG_VERSION} — Official B2B Datasets & 9-Chain KYB Firewall MCP`,
      "",
      "Commands & Modes:",
      "  npx -y skdatalabs-b2b-mcp                    # Combined B2B + KYB MCP (api.skdatalabs.com/mcp)",
      "  npx -y skdatalabs-b2b-mcp --b2b              # Pure B2B Datasets & Registries (b2b.skdatalabs.com/mcp/b2b)",
      "  npx -y skdatalabs-b2b-mcp --kyb              # Pure CFO 9-Chain KYB & IBAN Firewall (kyb.skdatalabs.com/mcp/kyb)",
      "  npx -y skdatalabs-b2b-mcp set-key skv_live_… # Save API key (hot-reloaded immediately, zero IDE restart!)",
      "",
      "Technical Docs: https://b2b.skdatalabs.com/docs · https://kyb.skdatalabs.com/docs",
    ].join("\n")
  );
  process.exit(0);
}

const REMOTE_ENDPOINT = argv.includes("--b2b")
  ? "https://b2b.skdatalabs.com/mcp/b2b"
  : argv.includes("--kyb")
    ? "https://kyb.skdatalabs.com/mcp/kyb"
    : "https://api.skdatalabs.com/mcp";

function httpsRequestSkdlJson(urlStr, method = "GET", bodyObj = null, extraHeaders = {}, timeoutMs = 60000) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    if (!ALLOWED_SKDL_HOSTS.has(u.hostname)) {
      return reject(new Error(`Blocked outbound host outside *.skdatalabs.com allowlist: ${u.hostname}`));
    }
    const payload = bodyObj !== null ? Buffer.from(JSON.stringify(bodyObj), "utf8") : null;
    const activeKey = loadActiveApiKey();
    const headers = {
      Accept: "application/json",
      "User-Agent": `skdatalabs-b2b-mcp/${PKG_VERSION}`,
      ...extraHeaders,
    };
    if (activeKey && !headers.Authorization) {
      headers.Authorization = `Bearer ${activeKey}`;
    }
    if (payload) {
      headers["Content-Type"] = "application/json";
      headers["Content-Length"] = payload.length;
    }
    const req = https.request(
      { hostname: u.hostname, path: u.pathname + u.search, method, headers, timeout: timeoutMs },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const txt = Buffer.concat(chunks).toString("utf8");
          try {
            resolve({ status: res.statusCode || 200, data: JSON.parse(txt) });
          } catch {
            resolve({ status: res.statusCode || 200, data: txt });
          }
        });
      }
    );
    req.on("error", reject);
    req.on("timeout", () => req.destroy(new Error("Upstream request timed out")));
    if (payload) req.write(payload);
    req.end();
  });
}

let cachedTools = null;
async function getToolsList() {
  if (!cachedTools) {
    try {
      const r = await httpsRequestSkdlJson(REMOTE_ENDPOINT, "POST", {
        jsonrpc: "2.0",
        id: "init_tools",
        method: "tools/list",
        params: {},
      });
      if (r.data && r.data.result && Array.isArray(r.data.result.tools)) {
        cachedTools = r.data.result.tools;
      }
    } catch {}
  }
  return Array.isArray(cachedTools) ? cachedTools : [];
}

function sendRpc(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }
  if (req.id === undefined || req.id === null) return;

  try {
    if (req.method === "initialize") {
      sendRpc({
        jsonrpc: "2.0",
        id: req.id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "skdatalabs-b2b-mcp", version: PKG_VERSION },
        },
      });
    } else if (req.method === "ping") {
      sendRpc({ jsonrpc: "2.0", id: req.id, result: {} });
    } else if (req.method === "resources/list") {
      sendRpc({ jsonrpc: "2.0", id: req.id, result: { resources: [] } });
    } else if (req.method === "prompts/list") {
      sendRpc({ jsonrpc: "2.0", id: req.id, result: { prompts: [] } });
    } else if (req.method === "tools/list") {
      sendRpc({ jsonrpc: "2.0", id: req.id, result: { tools: await getToolsList() } });
    } else if (req.method === "tools/call") {
      const p = req.params || {};
      const tName = String(p.name || "");
      const tArgs = p.arguments && typeof p.arguments === "object" ? p.arguments : {};
      const extraHdr = tArgs.apiKey
        ? { Authorization: `Bearer ${String(tArgs.apiKey).replace(/^Bearer\s+/i, "")}` }
        : {};
      const fwd = await httpsRequestSkdlJson(
        REMOTE_ENDPOINT,
        "POST",
        {
          jsonrpc: "2.0",
          id: req.id,
          method: "tools/call",
          params: { name: tName, arguments: tArgs },
        },
        extraHdr
      );
      if (fwd.data && fwd.data.result) sendRpc({ jsonrpc: "2.0", id: req.id, result: fwd.data.result });
      else if (fwd.data && fwd.data.error) sendRpc({ jsonrpc: "2.0", id: req.id, error: fwd.data.error });
      else sendRpc({ jsonrpc: "2.0", id: req.id, result: { content: [{ type: "text", text: JSON.stringify(fwd.data, null, 2) }] } });
    } else {
      sendRpc({ jsonrpc: "2.0", id: req.id, error: { code: -32601, message: `Unsupported method: ${req.method}` } });
    }
  } catch (err) {
    sendRpc({
      jsonrpc: "2.0",
      id: req.id,
      result: { isError: true, content: [{ type: "text", text: `MCP bridge error: ${err.message}` }] },
    });
  }
});
