// Five standalone nodes on loopback, w1..w4 in the set and w5 outside it, and one drill against them:
//
//   KBB_ENGINE=<org-babashka-nbb>/cli.js CP="$(kbb --backend sci script/nbb-classpath.cljk)" \
//     node script/devnet-drill.mts script/epoch_e2e.cljk   [--epoch-length 300] [--base-port 21600]
//     node script/devnet-drill.mts script/penalty_e2e.cljk  --epoch-length 1200
//     node script/devnet-drill.mts script/corporate_e2e.cljk --epoch-length 5000 --notice 40 --listing-authority w1
//
// The keys are derived from the chain id, so the drill can sign as every validator. That is only for a
// throwaway chain: a new chain id, a temporary directory and loopback addresses every time.
import { spawn } from "node:child_process";
import { closeSync, mkdirSync, mkdtempSync, openSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { "epoch-length": { type: "string", default: "300" }, "base-port": { type: "string", default: "21600" }, notice: { type: "string" }, "listing-authority": { type: "string" } },
});
const [drill] = positionals;
const { KBB_ENGINE: engine, CP: classpath, PATH, HOME } = process.env;
if (!engine || !classpath || !drill) throw new Error("KBB_ENGINE, CP and a drill are required (see the header of this file)");
const basePort = Number(values["base-port"]);
const names = ["w1", "w2", "w3", "w4", "w5"];
const chainId = `torihiki-drill-${Date.now()}`;
const dir = mkdtempSync(join(tmpdir(), "torihiki-drill-"));
const ws = names.map((name, i) => `${name}@ws://127.0.0.1:${basePort + i}`).join(",");
const http = names.map((name, i) => `${name}@http://127.0.0.1:${basePort + 100 + i}`).join(",");
const chain = { PATH, HOME, CHAIN_ID: chainId, EPOCH_LENGTH: values["epoch-length"],
  ...(values.notice ? { PROTOCOL_NOTICE: values.notice } : {}), ...(values["listing-authority"] ? { LISTING_AUTHORITY: values["listing-authority"] } : {}) };

const children = names.map((name, i) => {
  mkdirSync(join(dir, name));
  const log = openSync(join(dir, `${name}.log`), "w");
  const child = spawn(process.execPath, [engine, "--classpath", classpath, "-m", "torihiki-node.standalone"], {
    env: { ...chain, W: name, WITNESSES: "w1,w2,w3,w4", PEERS: ws, HTTP_PEERS: http, CHAIN_VALIDATORS: "1",
      HTTP_PORT: String(basePort + 100 + i), DATA_DIR: join(dir, name) },
    stdio: ["ignore", log, log],
  });
  closeSync(log);
  return child;
});

const answers = async (i: number) =>
  fetch(`http://127.0.0.1:${basePort + 100 + i}/head`, { signal: AbortSignal.timeout(2000) }).then((r) => r.ok, () => false);

let code = 1;
try {
  let up = false;
  for (const until = Date.now() + 60_000; !up && Date.now() < until; await new Promise((r) => setTimeout(r, 500)))
    up = (await Promise.all(names.map((_, i) => answers(i)))).every(Boolean);
  if (up) {
    const run = spawn(process.execPath, [engine, "--classpath", classpath, drill], { stdio: "inherit", env: { ...chain, WS: ws, NODES: http } });
    code = await new Promise<number>((done) => run.once("exit", (status) => done(status ?? 1)));
  } else console.log("the nodes did not start");
} finally {
  for (const child of children) child.kill("SIGKILL");
}
if (code === 0) rmSync(dir, { recursive: true, force: true });
else console.log(`logs: ${dir}`);
process.exit(code);
