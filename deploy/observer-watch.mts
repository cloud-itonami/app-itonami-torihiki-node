// Does an observer hold the same state as the validators, for as long as it was asked to run?
//
//   node deploy/observer-watch.mts --observer http://127.0.0.1:8809 \
//     --members http://10.0.0.11:8801,http://10.0.0.12:8801,http://10.0.0.13:8801,http://10.0.0.14:8801 \
//     --log /var/lib/torihiki/observer-watch.jsonl [--days 7] [--every-s 60] [--max-gap-s 600]
//
// Each round takes the newest state root the observer computed (`/root`), asks every member for the
// root it signed at that height (`/attestation?h=`), reads `/duties` for a halt, and adds one line to
// the log. The verdict is computed from the whole log, so stopping and starting this again is fine as
// long as no gap is longer than --max-gap-s.
//
// Exit 0: the period is complete and every round agreed. Exit 1: a root differed, a node halted, or a
// gap was too long; a new run needs a new log. Read-only: it sends GET requests and holds no key.
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";

export interface Round {
  /** Milliseconds since the epoch, on this machine. */
  at: number;
  chain: string | null;
  genesis: string | null;
  height: number | null;
  root: string | null;
  /** Members whose signed root at `height` was the observer's. */
  same: number;
  /** Members that signed another root there, named another chain or genesis: `name: what`. */
  different: string[];
  halted: string[];
}
export interface Rule {
  days: number;
  maxGapS: number;
  /** Members that have to agree in a round for it to count. */
  quorum: number;
}
export interface Verdict {
  state: "pass" | "running" | "fail";
  reason: string;
  hours: number;
  rounds: number;
}

/** What the rounds so far prove. A round without a quorum counts as silence, so it makes a gap. */
export function verdict(rounds: Round[], rule: Rule, now?: number): Verdict {
  const good: Round[] = [];
  const done = (state: Verdict["state"], reason: string): Verdict => ({
    state, reason, rounds: good.length,
    hours: good.length > 1 ? Math.round((good.at(-1)!.at - good[0]!.at) / 36_000) / 100 : 0,
  });
  for (const round of rounds) {
    if (round.different.length > 0) return done("fail", `height ${round.height}: ${round.different.join("; ")}`);
    if (round.halted.length > 0) return done("fail", `halted: ${round.halted.join("; ")}`);
    if (round.root === null || round.height === null || round.same < rule.quorum) continue;
    const last = good.at(-1);
    if (last) {
      if (round.at < last.at) return done("fail", "the clock went backwards");
      if (round.chain !== last.chain || round.genesis !== last.genesis) return done("fail", "the chain or its genesis changed");
      if (round.height < last.height!) return done("fail", `height went from ${last.height} to ${round.height}`);
      // A chain that stands still proves nothing new, so it makes a gap too.
      if (round.height === last.height) continue;
      if (round.at - last.at > rule.maxGapS * 1000) return done("fail", `no agreed new height for ${Math.round((round.at - last.at) / 1000)} s`);
    }
    good.push(round);
  }
  const last = good.at(-1);
  if (last && now !== undefined && now - last.at > rule.maxGapS * 1000) return done("fail", `no agreed new height for ${Math.round((now - last.at) / 1000)} s`);
  if (last && last.at - good[0]!.at >= rule.days * 86_400_000) return done("pass", `every root agreed up to height ${last.height}`);
  return done("running", last ? `agreed up to height ${last.height}` : "no round with a quorum yet");
}

async function get(base: string, path: string): Promise<Record<string, unknown> | null> {
  try {
    const response = await fetch(base + path, { signal: AbortSignal.timeout(5000), redirect: "error" });
    if (!response.ok) return null;
    return (await response.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}
const text = (value: unknown) => (typeof value === "string" ? value : null);

export async function observe(observer: string, members: string[], at = Date.now()): Promise<Round> {
  const [newest, own, ...duties] = await Promise.all([get(observer, "/root"), get(observer, "/duties"), ...members.map((m) => get(m, "/duties"))]);
  const round: Round = {
    at, chain: text(newest?.chain), genesis: text(own?.["genesis-root"]),
    height: typeof newest?.height === "number" ? newest.height : null, root: text(newest?.root), same: 0, different: [], halted: [],
  };
  if (own?.halted) round.halted.push(`${observer}: ${JSON.stringify(own.halted)}`);
  const answers = await Promise.all(members.map((m) => (round.height === null ? null : get(m, `/attestation?h=${round.height}`))));
  const seen = new Set<string>();
  members.forEach((member, i) => {
    const duty = duties[i];
    if (duty?.halted) round.halted.push(`${member}: ${JSON.stringify(duty.halted)}`);
    const genesis = text(duty?.["genesis-root"]);
    if (genesis !== null && round.genesis !== null && genesis !== round.genesis) round.different.push(`${member}: another genesis`);
    const answer = answers[i];
    if (!answer || text(answer.root) === null) return; // Not there yet, or already dropped: silence, not disagreement.
    if (answer.chain !== round.chain) round.different.push(`${member}: another chain`);
    else if (answer.height !== round.height) return;
    else if (answer.root !== round.root) round.different.push(`${member}: another root`);
    // Two addresses of one validator are one voice.
    else if (typeof answer.pubkey === "string" && !seen.has(answer.pubkey)) {
      seen.add(answer.pubkey);
      round.same++;
    }
  });
  return round;
}

export function readLog(path: string): Round[] {
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line) as Round);
}

async function main() {
  const { values } = parseArgs({
    options: {
      observer: { type: "string" }, members: { type: "string" }, log: { type: "string" },
      days: { type: "string", default: "7" }, "every-s": { type: "string", default: "60" }, "max-gap-s": { type: "string", default: "600" },
    },
  });
  const members = (values.members ?? "").split(",").filter(Boolean);
  const [days, everyS, maxGapS] = [Number(values.days), Number(values["every-s"]), Number(values["max-gap-s"])];
  if (!values.observer || !values.log || members.length < 4 || ![days, everyS, maxGapS].every((n) => Number.isFinite(n) && n > 0)) {
    console.error("needs --observer <url>, --log <file>, --members <four or more urls>, and positive --days, --every-s, --max-gap-s");
    process.exit(2);
  }
  const rule: Rule = { days, maxGapS, quorum: Math.floor((members.length * 2) / 3) + 1 };
  const rounds = readLog(values.log);
  for (;;) {
    const round = await observe(values.observer, members);
    rounds.push(round);
    appendFileSync(values.log, `${JSON.stringify(round)}\n`);
    const now = verdict(rounds, rule, round.at);
    if (now.state !== "running") {
      console.log(JSON.stringify(now));
      process.exit(now.state === "pass" ? 0 : 1);
    }
    await new Promise((resolve) => setTimeout(resolve, everyS * 1000));
  }
}
if (import.meta.main) await main();
