import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import test from "node:test";
import { observe, verdict, type Round, type Rule } from "../deploy/observer-watch.mts";

const DAY = 86_400_000;
const rule: Rule = { days: 7, maxGapS: 600, quorum: 3 };
const round = (at: number, more: Partial<Round> = {}): Round => ({
  at, chain: "c", genesis: "g", height: Math.floor(at / 1000), root: `r${at}`, same: 4, different: [], halted: [], ...more,
});
const week = () => Array.from({ length: (7 * DAY) / 300_000 + 1 }, (_, i) => round(i * 300_000));

test("seven full days of agreement pass, and one round less does not", () => {
  assert.equal(verdict(week(), rule).state, "pass");
  assert.equal(verdict(week(), rule).hours, 168);
  assert.equal(verdict(week().slice(0, -1), rule).state, "running");
  assert.equal(verdict([], rule).state, "running");
});

test("one different root or one halt fails, and later agreement does not repair it", () => {
  for (const bad of [{ different: ["w2: another root"] }, { halted: ["w3: protocol 9"] }]) {
    const rounds = week();
    rounds[5] = round(5 * 300_000, bad);
    assert.equal(verdict(rounds, rule).state, "fail");
  }
});

test("silence, a missing quorum and a chain that stands still all make a gap", () => {
  const cut = week().filter((r) => r.at < DAY || r.at > DAY + 900_000);
  assert.equal(verdict(cut, rule).state, "fail");
  const standing = week().map((r) => (r.at >= DAY && r.at <= DAY + 900_000 ? { ...r, height: DAY / 1000 } : r));
  const alone = week().map((r) => (r.at >= DAY && r.at <= DAY + 900_000 ? { ...r, same: 2 } : r));
  assert.equal(verdict(standing, rule).state, "fail");
  assert.equal(verdict(alone, rule).state, "fail");
  assert.equal(verdict([round(0)], rule, 601_000).state, "fail");
  assert.equal(verdict([round(0)], rule, 599_000).state, "running");
});

test("another chain, another genesis, a lower height or a clock set back fail", () => {
  for (const bad of [{ chain: "d" }, { genesis: "h" }, { height: 1 }, { at: 1 }]) {
    assert.equal(verdict([round(300_000), round(600_000, bad)], rule).state, "fail");
  }
});

type Answers = Record<string, unknown>;
async function serve(answers: Answers, run: (url: string) => Promise<void>) {
  const server: Server = createServer((req, res) => {
    const answer = answers[req.url!];
    res.writeHead(answer ? 200 : 404).end(JSON.stringify(answer ?? { error: "none" }));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    await run(`http://127.0.0.1:${(server.address() as AddressInfo).port}`);
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
const duties = { halted: null, "genesis-root": "g" };
const member = (pubkey: string, more: Answers = {}) => ({ "/duties": duties, "/attestation?h=40": { chain: "c", height: 40, root: "R", pubkey }, ...more });
const nested = async (all: Answers[], run: (urls: string[]) => Promise<void>, urls: string[] = []): Promise<void> =>
  all.length === 0 ? run(urls) : serve(all[0]!, (url) => nested(all.slice(1), run, [...urls, url]));
const observer = { "/root": { chain: "c", height: 40, root: "R" }, "/duties": duties };

test("a round counts separate validators that signed the observer's root", async () => {
  await nested([observer, member("a"), member("b"), member("c"), member("c")], async ([o, ...ms]) => {
    const r = await observe(o!, ms);
    assert.deepEqual([r.height, r.root, r.same, r.different, r.halted], [40, "R", 3, [], []], "the repeated key counts once");
  });
});

test("a round reports another root, chain or genesis and a halt, and does not count silence as either", async () => {
  const other = { chain: "c", height: 40, root: "X", pubkey: "b" };
  await nested([
    observer,
    member("a", { "/attestation?h=40": other }),
    member("b", { "/attestation?h=40": { ...other, chain: "d" } }),
    member("c", { "/duties": { halted: "protocol 9", "genesis-root": "other" } }),
    { "/duties": duties },
  ], async ([o, ...ms]) => {
    const r = await observe(o!, ms);
    assert.equal(r.same, 1);
    assert.deepEqual(r.different.map((d) => d.split(": ")[1]).sort(), ["another chain", "another genesis", "another root"]);
    assert.equal(r.halted.length, 1);
  });
  const down = await observe("http://127.0.0.1:1", ["http://127.0.0.1:1"]);
  assert.deepEqual([down.root, down.same, down.different, down.halted], [null, 0, [], []]);
});
