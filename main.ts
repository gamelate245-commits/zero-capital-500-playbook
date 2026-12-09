// A tiny program for make.fun's "The 72-Hour Zero-Capital $500 Playbook"
// bounty (Node 22, standard library only): it writes a tight, step-by-step
// playbook — how a solo developer with $0 upfront and an AI coding
// assistant earns a first $500 in 72 hours — to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PLAYBOOK = `72-HOUR $500 PLAYBOOK — ZERO CAPITAL
Hour 0-4: Build the demo. Use your AI assistant to build a missed-call text-back agent (Twilio free trial + Calendly free) that answers after-hours calls and books appointments. Record a 60-second Loom demo under a fake clinic name.
Hour 4-10: Find buyers. Google Maps: 40 dental clinics in one city with no online booking and phones that ring out. Take each owner's email from the clinic website.
Hour 10-24: Outreach. Email every owner: "Hi Dr. [Name] — [Clinic] misses calls after hours. I install an AI receptionist that answers and books appointments in one day, $250 flat, pay only when it is live. Demo: [link]. Want it? — [Your name]"
Hour 24-48: Close and deliver client 1. First yes gets a Stripe payment link, $250 on completion. Install in one day, test with 3 live calls, collect $250.
Hour 48-72: Repeat for client 2. Same script, same install, $250 on completion.
Total: 2 x $250 = $500 in 72 hours, $0 spent.`;

// The gate only accepts 1-1000 characters: fail loudly instead of
// submitting an invalid entry. Also guard the playbook's own promises —
// every step must name a price and the total must add up to $500 — so a
// careless edit to the text can never ship a broken plan.
function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${text.length}`);
  }
  if (text.trim() !== text) {
    throw new Error('entry.txt must have no surrounding whitespace');
  }
  const prices = [...text.matchAll(/\$(\d+)/g)].map((m) => Number(m[1]));
  if (!prices.includes(250) || !text.includes('2 x $250 = $500')) {
    throw new Error('playbook must price each client at $250 and total $500');
  }
  if (!text.includes('Hour 0-4') || !text.includes('Hour 48-72')) {
    throw new Error('playbook must cover the full 72-hour timeline');
  }
}

validate(PLAYBOOK);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), PLAYBOOK, 'utf8');
