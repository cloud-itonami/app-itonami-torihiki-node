// A 4-validator cluster of the standalone node on loopback, restarted from genesis
// several times: does it commit, and do the replicas agree?
//
//   KBB_ENGINE=<org-babashka-nbb>/cli.js CP="$(kbb --backend sci script/nbb-classpath.cljk)" \
//     node script/local-cluster.mts [--runs 1] [--height 60] [--timeout-s 90] [--base-port 21400] [--stop-one]
//
// Each validator gets its own generated seed in its own 0600 file (SEED_PATH) and the other three
// public keys, so key-provenance is what a real set would report. Seeds, logs and chain data live in a
// temporary directory that is removed after a passing run and kept, with its path printed, after a failing one.
// Loopback only; nothing here talks to a deployed chain.
import { spawn, type ChildProcess } from "node:child_process";
import { createPrivateKey, createPublicKey, randomBytes } from "node:crypto";
import { closeSync, mkdirSync, mkdtempSync, openSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: {
    runs: { type: "string", default: "1" },
    height: { type: "string", default: "60" },
    "timeout-s": { type: "string", default: "90" },
    "base-port": { type: "string", default: "21400" },
    "stop-one": { type: "boolean", default: false },
  },
});
const runs = Number(values.runs);
const target = Number(values.height);
const timeoutMs = Number(values["timeout-s"]) * 1000;
const basePort = Number(values["base-port"]);
const { KBB_ENGINE: engine, CP: classpath } = process.env;
if (!engine || !classpath) throw new Error("KBB_ENGINE and CP are required (see the header of this file)");

const names = ["w1", "w2", "w3", "w4"];
const PKCS8_ED25519 = Buffer.from("302e020100300506032b657004220420", "hex");
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type Head = Record<string, unknown> & { height: number };

async function head(index: number): Promise<Head | null> {
  try {
    const response = await fetch(`http://127.0.0.1:${basePort + 100 + index}/head`, { signal: AbortSignal.timeout(3000) });
    return (await response.json()) as Head;
  } catch {
    return null;
  }
}

async function hashAt(index: number, height: number): Promise<string | null> {
  try {
    const response = await fetch(`http://127.0.0.1:${basePort + 100 + index}/hash-at?h=${height}`, { signal: AbortSignal.timeout(3000) });
    return ((await response.json()) as { hash: string | null }).hash;
  } catch {
    return null;
  }
}

async function runOnce(run: number): Promise<boolean> {
  const dir = mkdtempSync(join(tmpdir(), "torihiki-cluster-"));
  const publicKeys: Record<string, string> = {};
  for (const name of names) {
    const seed = randomBytes(32);
    writeFileSync(join(dir, `${name}.seed`), seed.toString("hex"), { mode: 0o600 });
    const key = createPrivateKey({ key: Buffer.concat([PKCS8_ED25519, seed]), format: "der", type: "pkcs8" });
    publicKeys[`PUB_${name.toUpperCase()}`] = createPublicKey(key).export({ format: "der", type: "spki" }).toString("base64");
  }
  const peers = names.map((name, i) => `${name}@ws://127.0.0.1:${basePort + i}`).join(",");
  const children: ChildProcess[] = names.map((name, i) => {
    mkdirSync(join(dir, name));
    const log = openSync(join(dir, `${name}.log`), "w");
    const child = spawn(process.execPath, [engine!, "--classpath", classpath!, "-m", "torihiki-node.standalone"], {
      env: {
        PATH: process.env.PATH, HOME: process.env.HOME, ...publicKeys,
        W: name, WITNESSES: names.join(","), PEERS: peers, CHAIN_ID: "torihiki-local-cluster", CHAIN_VALIDATORS: "1",
        SEED_PATH: join(dir, `${name}.seed`), HTTP_PORT: String(basePort + 100 + i), DATA_DIR: join(dir, name),
      },
      stdio: ["ignore", log, log],
    });
    closeSync(log);
    return child;
  });
  const started = Date.now();
  let heads: (Head | null)[] = [];
  let live = names.map((_, i) => i);
  let stoppedAt: number | null = null;
  let ok = false;
  let reason = "timeout";
  try {
    while (Date.now() - started < timeoutMs) {
      await sleep(500);
      const dead = live.filter((i) => children[i]!.exitCode !== null);
      if (dead.length > 0) { reason = `${dead.map((i) => names[i]).join(",")} exited`; break; }
      heads = await Promise.all(names.map((_, i) => (live.includes(i) ? head(i) : null)));
      const heights = live.map((i) => heads[i]?.height ?? 0);
      const lowest = Math.min(...heights);
      if (values["stop-one"] && stoppedAt === null && lowest >= target / 2) {
        children[3]!.kill("SIGKILL");
        live = [0, 1, 2];
        stoppedAt = lowest;
        continue;
      }
      if (lowest >= target) {
        const hashes = await Promise.all(live.map((i) => hashAt(i, lowest - 5)));
        ok = hashes.every((hash) => typeof hash === "string" && hash === hashes[0]);
        reason = ok ? "agreed" : `hashes differ at ${lowest - 5}: ${JSON.stringify(hashes)}`;
        break;
      }
    }
  } finally {
    for (const child of children) child.kill("SIGKILL");
  }
  console.log(JSON.stringify({
    run, ok, reason, seconds: Math.round((Date.now() - started) / 100) / 10, stoppedAt,
    heads: heads.map((h) => h && { height: h.height, view: h.view, root: h.root ?? h.stateRoot }), ...(ok ? {} : { dir }),
  }));
  if (ok) rmSync(dir, { recursive: true, force: true });
  return ok;
}

let failed = 0;
for (let run = 1; run <= runs; run++) if (!(await runOnce(run))) failed++;
console.log(`${runs - failed}/${runs} runs reached height ${target}`);
process.exit(failed === 0 ? 0 : 1);
