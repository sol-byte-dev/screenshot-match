import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, ChevronDown, CircleHelp, Code2, Eye, Layers3, LockKeyhole, Sparkles, Wallet } from "lucide-react";

export interface GenesisPreviewProps {
  stats?: { solClaimed: string; walletsClaimed: string };
  countdown?: { d: string; h: string; m: string; s: string };
  claims?: { address: string; amount: string; age: string }[];
}

const sampleClaims = [
  { address: "7xKq…9fLm", amount: "0.842", age: "12s ago" },
  { address: "3nPz…8wRt", amount: "1.256", age: "28s ago" },
  { address: "9dVb…2kHs", amount: "0.391", age: "41s ago" },
  { address: "5mJc…6pXn", amount: "2.104", age: "56s ago" },
  { address: "8aFw…4tQe", amount: "0.678", age: "1m ago" },
  { address: "2rLs…7vBg", amount: "1.532", age: "2m ago" },
];

const faqs = [
  { question: "How does the claim work?", answer: "This is a visual concept of a snapshot-based allocation page. Wallet eligibility and claiming are not connected in this preview. No transaction is created or signed." },
  { question: "Will this move my wallet balance?", answer: "No. This preview cannot access your wallet, move funds, or close token accounts. A legitimate allocation claim should clearly explain any transaction before you approve it." },
  { question: "How much is the fee?", answer: "There are no fees in this preview. Any future live version must show its actual network fees and transaction details before asking for approval." },
  { question: "What happens after the timer?", answer: "The timer is a static design example, not a live deadline. All allocation figures and recent activity shown here are illustrative." },
];

function GenesisMark({ large = false }: { large?: boolean }) {
  return <span aria-hidden="true" className={large ? "genesis-mark genesis-mark-large" : "genesis-mark"}><span /><span /><span /></span>;
}

export function GenesisPreview({
  stats = { solClaimed: "128,492.86", walletsClaimed: "24,817" },
  countdown = { d: "02", h: "14", m: "38", s: "09" },
  claims = sampleClaims,
}: GenesisPreviewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute -left-52 -top-44 h-[700px] w-[700px] rounded-full bg-secondary/8 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-80 top-[550px] h-[800px] w-[800px] rounded-full bg-primary/5 blur-[150px]" />
      <main className="relative mx-auto max-w-[560px] px-5 pb-10 pt-9 sm:px-0 sm:pt-14">
        <header className="mb-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3"><GenesisMark /><span className="font-display text-xl font-bold tracking-[0.18em]">GENESIS</span></div>
          <span className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[10px] font-medium text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Mainnet Beta <span className="text-muted-foreground/60">· preview</span></span>
        </header>

        <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-secondary/20 bg-secondary/5 px-4 py-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-2"><Eye size={14} className="text-secondary" />Design preview · no live transactions</span>
          <span className="micro-label hidden text-secondary sm:inline">CONCEPT 01</span>
        </div>
        <div id="boot-error" hidden>Scripts did not load. Check your connection and reload.</div>

        <section aria-label="Sample statistics" className="mb-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-border bg-card p-5"><div className="mb-3 flex items-center justify-between"><span className="micro-label text-muted-foreground">SOL claimed</span><Layers3 size={14} className="text-muted-foreground/60" /></div><p className="font-display text-[22px] font-medium tracking-tight tabular-nums sm:text-[29px]">{stats.solClaimed}<span className="ml-1.5 hidden text-[11px] font-normal text-muted-foreground sm:inline">SOL</span></p><p className="mt-2 flex items-center gap-1 text-[10px] text-primary"><ArrowUpRight size={12} />Illustrative total</p></div>
          <div className="rounded-2xl border border-border bg-card p-5"><div className="mb-3 flex items-center justify-between"><span className="micro-label text-muted-foreground">Wallets claimed</span><Wallet size={14} className="text-muted-foreground/60" /></div><p className="font-display text-[25px] font-medium tracking-tight tabular-nums sm:text-[29px]">{stats.walletsClaimed}</p><p className="mt-2 text-[10px] text-muted-foreground">Sample community activity</p></div>
        </section>

        <section aria-labelledby="allocation-heading" className="relative overflow-hidden rounded-[20px] border border-border bg-card px-6 pb-6 pt-8 sm:px-8">
          <div aria-hidden="true" className="absolute -right-12 -top-24 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
          <div className="relative mb-7 flex items-start justify-between"><span className="micro-label rounded-md border border-secondary/20 bg-secondary/10 px-2.5 py-1.5 text-secondary">Season 01 · Solana</span><span className="micro-label pt-1.5 text-muted-foreground/60">Allocation portal</span></div>
          <div className="relative mb-7 flex h-[116px] items-center justify-center" aria-hidden="true"><div className="orbital-ring absolute h-[116px] w-[116px] rounded-full border border-primary/10" /><div className="absolute h-[88px] w-[88px] rounded-full border border-primary/15 bg-primary/5 shadow-[0_0_50px_var(--mark-glow)]" /><GenesisMark large /><Sparkles size={15} className="absolute left-[calc(50%+58px)] top-3 text-secondary/70" /><span className="absolute bottom-3 left-[calc(50%-67px)] h-1 w-1 rounded-full bg-primary/60" /></div>
          <h1 id="allocation-heading" className="text-center font-display text-[30px] font-semibold leading-tight tracking-[-0.045em] sm:text-[34px]">Your next chapter <span className="text-primary">starts here.</span></h1>
          <p className="mx-auto mb-7 mt-3 max-w-[365px] text-center text-[13px] leading-[1.8] text-muted-foreground">A new season. A shared beginning.<br />Explore the GENESIS snapshot allocation experience.</p>
          <button id="btn-connect" disabled aria-describedby="preview-note" className="flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-xl bg-primary py-4 text-[13px] font-bold text-primary-foreground"><Wallet size={17} />Connect Wallet<ArrowUpRight size={16} className="ml-1" /></button>
          <p id="preview-note" className="mt-3 text-center text-[10px] text-muted-foreground">Wallet connection is disabled in this design preview.</p>
          <div className="mt-5 flex items-center justify-center gap-4 text-[10px] text-muted-foreground/75"><span>Phantom</span><span className="h-0.5 w-0.5 rounded-full bg-muted-foreground/50" /><span>Solflare</span><span className="h-0.5 w-0.5 rounded-full bg-muted-foreground/50" /><span>Backpack</span></div>
          <div className="mb-4 mt-7 border-t border-border" />
          <div className="mb-4 flex items-center justify-between"><span className="micro-label text-muted-foreground">Season countdown</span><span className="text-[9px] text-muted-foreground/65">STATIC EXAMPLE</span></div>
          <div className="grid grid-cols-4 gap-2.5">{([['d', 'Days'], ['h', 'Hrs'], ['m', 'Min'], ['s', 'Sec']] as const).map(([key, label]) => <div key={key} className="rounded-xl border border-border bg-background/55 py-3 text-center"><div className="font-display text-[23px] font-medium tabular-nums">{countdown[key]}</div><div className="micro-label mt-1 text-[8px] text-muted-foreground">{label}</div></div>)}</div>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-[9px] text-muted-foreground/70"><LockKeyhole size={10} />No wallet access. No signatures. No funds moved.</p>
        </section>

        <section aria-labelledby="claims-heading" className="mt-8">
          <div className="mb-4 flex items-center justify-between"><h2 id="claims-heading" className="font-display text-[15px] font-medium">Recent claims</h2><span className="micro-label flex items-center gap-1.5 text-muted-foreground"><span className="h-1 w-1 rounded-full bg-secondary" />Sample data</span></div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card/70">{claims.slice(0, 6).map((claim, i) => <div key={`${claim.address}-${i}`} className="flex items-center gap-3 border-b border-border px-4 py-3.5 last:border-b-0 sm:px-5"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary"><ArrowDownLeft size={13} /></span><span className="min-w-0 flex-1 font-mono text-[11px] text-muted-foreground">{claim.address}</span><span className="font-mono text-[11px] text-primary">+{claim.amount} SOL</span><span className="w-12 text-right text-[10px] text-muted-foreground/65">{claim.age}</span></div>)}</div>
        </section>

        <div className="my-7 grid grid-cols-3 gap-2 text-center text-[9px] text-muted-foreground"><span className="flex items-center justify-center gap-1.5"><Eye size={12} />Design only</span><span className="flex items-center justify-center gap-1.5"><LockKeyhole size={12} />No transactions</span><span className="flex items-center justify-center gap-1.5"><Code2 size={12} />Sample snapshot</span></div>
        <section aria-labelledby="faq-heading" className="border-t border-border pt-6">
          <div className="mb-4 flex items-center gap-2"><CircleHelp size={15} className="text-muted-foreground" /><h2 id="faq-heading" className="font-display text-[15px] font-medium">A little more clarity.</h2></div>
          <div>{faqs.map((faq, i) => <div key={faq.question} className="border-b border-border"><button type="button" aria-expanded={openFaq === i} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)} data-hydrated={ready ? 'true' : 'false'} className="flex w-full items-center justify-between gap-4 py-4 text-left text-[12px] text-foreground/85 transition-colors hover:text-primary focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-primary"><span>{faq.question}</span><ChevronDown size={14} className={`shrink-0 text-muted-foreground transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></button><div id={`faq-${i}`} hidden={openFaq !== i} className="pb-4 pr-5 text-[12px] leading-6 text-muted-foreground">{faq.answer}</div></div>)}</div>
        </section>
        <footer className="mt-8 flex items-center justify-between text-[10px] text-muted-foreground/60"><span>Genesis Labs <span className="mx-1.5">·</span> Season 01</span><span className="flex items-center gap-1.5">Built for a new beginning<ArrowUpRight size={11} /></span></footer>
      </main>
    </div>
  );
}