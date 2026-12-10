import { useEffect, useState } from "react";
import bannerAsset from "@/assets/bagdrop-wordmark.jpg.asset.json";
import logoAsset from "@/assets/bagdrop-logo.png.asset.json";
import { ArrowUpRight, ArrowDownUp, ChevronDown, CircleHelp, Eye, LockKeyhole, Search, X, FolderOpen } from "lucide-react";

export interface DirectoryProject {
  name: string;
  ticker: string;
  round: string;
  value: number;
  ath: number;
  progress: number;
  featured: boolean;
  tone: "primary" | "secondary" | "chart-1" | "chart-2" | "chart-4";
}
export interface GenesisPreviewProps {
  projects?: DirectoryProject[];
  claimNow?: string;
  claimedTotal?: string;
  athValue?: string;
  missedValue?: string;
  activeTab?: "yours" | "claimed" | "all";
  sortMode?: "claim" | "ath";
  query?: string;
  onQueryChange?: (query: string) => void;
  onSortToggle?: () => void;
  onTabChange?: (tab: "yours" | "claimed" | "all") => void;
}

const projectDefinitions = [
  ["Vaultline", "VLT", "Season 2 Vault Boost"], ["Perigee", "PRG", "Genesis Trading"],
  ["Northwind", "NWD", "LP Migration"], ["Tessellate", "TSL", "Epoch 3"],
  ["Halcyon", "HLC", "Stake Drop"], ["Basalt", "BSL", "Tokenized Yield"],
  ["Quorum", "QRM", "Delegate Round"], ["Meridian", "MRD", "Basket Launch"],
  ["Kestrel", "KSTL", "Vault Series 1"], ["Cadence", "CDN", "Merchant Drop"],
  ["Stratus", "STRT", "Node Rewards"], ["Lodestone", "LDST", "Supply Round"],
  ["Saltbox", "SLTB", "Allocation Pass"], ["Anvil", "ANVL", "Epoch 2"],
  ["Emberline", "EMBR", "Season Pass"], ["Kilnstone", "KLN", "Validator Drop"],
] as const;
const tones = ["primary", "secondary", "chart-2", "chart-1", "chart-4"] as const;
export const sampleProjects: DirectoryProject[] = projectDefinitions.map(([name, ticker, round], i) => ({
  name, ticker, round, value: [840, 960, 540][i] ?? 0,
  ath: [1480, 1620, 1080][i] ?? 180 + i * 90,
  progress: [24, 62, 38, 17, 81, 46, 32, 58, 12, 74, 29, 66, 43, 91, 35, 53][i] ?? 0,
  featured: i < 3, tone: tones[i % tones.length] ?? "primary",
}));

export function filterProjects(projects: DirectoryProject[], query: string, tab: string, sort: string) {
  if (tab === "claimed") return [];
  const term = query.trim().toLowerCase();
  const filtered = projects.filter(p => `${p.name} ${p.ticker}`.toLowerCase().includes(term));
  return sort === "ath" ? [...filtered].sort((a, b) => b.ath - a.ath) : filtered;
}
const money = (value: number) => `$${value.toLocaleString("en-US")}`;
const toneClasses = {
  primary: "border-primary/20 bg-primary/10 text-primary",
  secondary: "border-secondary/20 bg-secondary/10 text-secondary",
  "chart-1": "border-chart-1/20 bg-chart-1/10 text-chart-1",
  "chart-2": "border-chart-2/20 bg-chart-2/10 text-chart-2",
  "chart-4": "border-chart-4/20 bg-chart-4/10 text-chart-4",
};
const faqs = [
  { question: "How does the claim work?", answer: "This directory is a design preview. All projects are fictional and all amounts are sample data. It does not check eligibility, connect wallets, or offer claims." },
  { question: "Will this move my wallet balance?", answer: "No. This preview cannot access your wallet, move funds, or close token accounts. No signatures or transactions are requested." },
  { question: "How much is the fee?", answer: "There are no fees in this preview. Any future live version must show its actual network fees and transaction details before asking for approval." },
  { question: "What do the values mean?", answer: "At claim and ATH (all-time high) values are illustrative comparisons, not market prices or available allocations. The Claimed tab stays empty because this directory does not process transactions." },
];

export function GenesisPreview({ projects = sampleProjects, claimNow = "$2,340", claimedTotal = "$252K", athValue = "$4,180", missedValue = "$1,120", activeTab = "yours", sortMode = "claim", query = "", onQueryChange, onSortToggle, onTabChange }: GenesisPreviewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const visible = filterProjects(projects, query, activeTab, sortMode);
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute -left-52 -top-44 h-[700px] w-[700px] rounded-full bg-secondary/8 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-80 top-[550px] h-[800px] w-[800px] rounded-full bg-primary/5 blur-[150px]" />
      <main className="relative mx-auto max-w-[560px] px-4 pb-10 pt-6 sm:px-0 sm:pt-10">
        <header className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3"><img src={logoAsset.url} alt="" className="h-9 w-auto" /><span className="font-display text-xl font-bold tracking-[0.18em]">BAGDROP</span></div>
          <span className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[10px] text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Mainnet Beta · preview</span>
        </header>
        <img src={bannerAsset.url} alt="BAGDROP — Solana airdrop claim portal" className="mb-5 w-full rounded-[20px] border border-border" />
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-secondary/20 bg-secondary/5 px-4 py-3 text-[11px] text-muted-foreground"><Eye size={14} className="shrink-0 text-secondary" />Fictional project directory · sample data only</div>
        <section aria-labelledby="directory-heading">
          <div className="mb-5 flex items-center justify-between border-b border-primary/20 pb-4"><h1 id="directory-heading" className="font-display text-[18px] font-semibold tracking-[0.1em]">AIRDROP CHECKER</h1><span className="micro-label text-secondary">Season 01</span></div>
          <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 px-4 py-4"><p className="text-[13px] text-muted-foreground"><span className="font-display text-[18px] font-semibold text-primary">$14.1M / $14.2M</span><span className="ml-2">unclaimed</span></p><span className="text-[10px] text-muted-foreground">{projects.length} projects</span></div>
          <div aria-label="Wallet scan" className="mb-4 rounded-[20px] border border-secondary/30 bg-card p-4"><label htmlFor="wallet-scan" className="micro-label text-secondary">Scan wallets</label><div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2"><textarea id="wallet-scan" rows={3} disabled placeholder={"Paste one wallet address or .sol name per line"} className="min-w-0 resize-none rounded-xl border border-border bg-background px-3 py-3 text-[13px] text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-70" /><button type="button" disabled className="self-start shrink-0 rounded-xl bg-primary px-4 py-3 text-[13px] font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50">Scan wallets</button></div><p className="mt-2 text-[10px] text-muted-foreground">Add several wallets, one per line. Wallet scanning is disabled in this design preview.</p></div>
          <section aria-labelledby="pool-heading" className="overflow-hidden rounded-[20px] border border-border bg-card">
            <div className="px-4 py-5"><h2 id="pool-heading" className="font-display text-[16px] font-semibold">Solana airdrop overview</h2><p className="mt-1 text-[11px] leading-5 text-muted-foreground"><span className="text-primary">{projects.length} fictional projects</span> · illustrative pools, not live balances</p></div>
            <div className="grid grid-cols-3 border-y border-border bg-background/25">{[['Still unclaimed', '$14.1M'], ['Claimed', '$252K'], ['Projects', String(projects.length)]].map(([label, value]) => <div key={label} className="border-r border-border px-4 py-3 last:border-0"><p className="micro-label text-[8px] text-muted-foreground">{label}</p><p className="mt-1.5 font-display text-[20px] font-semibold">{value}</p></div>)}</div>
            <div className="px-4 py-2">{projects.slice(0, 6).map((p, i) => <div key={p.ticker} className="grid grid-cols-[minmax(0,1fr)_65px_65px] items-center gap-3 py-3.5 sm:grid-cols-[minmax(0,1fr)_95px_90px]"><div className="flex min-w-0 items-center gap-2.5"><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[8px] font-bold ${toneClasses[p.tone]}`}>{p.ticker}</span><div className="min-w-0"><p className="truncate text-[13px] font-semibold">{p.name}</p><p className="mt-1 truncate text-[10px] text-muted-foreground">{p.ticker} · sample round</p></div></div><div><div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{width: `${p.progress}%`}} /></div><p className="mt-1.5 text-[9px] text-muted-foreground">{p.progress}% sample</p></div><div className="text-right"><p className="font-display text-[14px] font-semibold">{['$3.4M', '$1.6M', '$1.39M', '$296K', '$181K', '$171K'][i]}</p><p className="mt-1 text-[9px] text-muted-foreground">Sample pool</p></div></div>)}</div>
            <div className="flex justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground"><span>Illustrative project pools</span><span>Total pool: $14.2M</span></div>
          </section>
          <div aria-label="Sample overview" className="mb-5 mt-5 grid grid-cols-2 sm:grid-cols-4 overflow-hidden rounded-xl border border-border bg-card/70">
            {[["Claim now", claimNow], ["Claimed", claimedTotal], ["ATH value", athValue], ["Missed", missedValue]].map(([label, value], i) => <div key={label} className="min-w-0 border-b border-r border-border px-4 py-4 sm:border-b-0"><p className="micro-label text-[8px] text-muted-foreground">{label}</p><p className={`mt-2 font-display text-[22px] font-semibold sm:text-[20px] ${i === 0 ? 'text-primary' : 'text-foreground'}`}>{value}</p><p className="mt-1 text-[8px] text-muted-foreground/70">{i === 1 ? '2% · sample' : 'Sample value'}</p></div>)}
          </div>
        </section>
        <div className="overflow-hidden rounded-[20px] border border-border bg-card/70 p-4">
        <form onSubmit={e => e.preventDefault()} role="search" className="mb-5 flex items-center gap-2 rounded-xl border border-border bg-card p-1.5"><Search size={15} className="ml-2 shrink-0 text-muted-foreground" /><input aria-label="Search projects" placeholder="Search project or ticker" value={query} onChange={e => onQueryChange?.(e.target.value)} className="min-w-0 flex-1 bg-transparent py-2 text-[12px] text-foreground outline-hidden placeholder:text-muted-foreground focus-visible:outline-1 focus-visible:outline-primary" />{query && <button type="button" aria-label="Clear search" onClick={() => onQueryChange?.('')} className="rounded-lg p-2 text-muted-foreground hover:text-primary"><X size={14} /></button>}<button type="submit" className="rounded-lg bg-primary px-3 py-2 text-[10px] font-semibold text-primary-foreground">Browse</button></form>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border"><div role="tablist" aria-label="Project views" className="flex gap-5">{(['yours', 'claimed', 'all'] as const).map(tab => <button key={tab} role="tab" aria-selected={activeTab === tab} onClick={() => onTabChange?.(tab)} data-hydrated={ready ? 'true' : 'false'} className={`relative py-3 text-[12px] capitalize ${activeTab === tab ? 'text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary' : 'text-muted-foreground hover:text-foreground'}`}>{tab}</button>)}</div><button onClick={onSortToggle} aria-label="Toggle value sorting" className="flex items-center gap-1.5 text-[9px] text-muted-foreground"><ArrowDownUp size={12} /><span className={sortMode === 'claim' ? 'text-foreground' : ''}>At claim</span><span>/</span><span className={sortMode === 'ath' ? 'text-primary' : ''}>ATH value</span></button></div>
        <div className="mb-3 flex items-center justify-between text-[9px] text-muted-foreground"><span>{activeTab === 'yours' ? 'Yours · sample view, not wallet-linked' : activeTab === 'all' ? 'All fictional projects' : 'No transactions in this preview'}</span><span>{visible.length} projects</span></div>
        <section aria-label="Project directory">
          {visible.map(p => <article key={p.ticker} data-testid="project-row" className="border-b border-border">
            <div className="grid grid-cols-[minmax(0,1fr)_auto_34px] items-center gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_90px_70px_36px] sm:gap-4">
              <div className="flex min-w-0 items-center gap-2.5"><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-display text-[9px] font-bold ${toneClasses[p.tone]}`}>{p.ticker}</span><div className="min-w-0"><h2 className="truncate text-[15px] font-semibold">{p.name}</h2><p className="mt-1 truncate text-[11px] text-muted-foreground">{p.round}</p></div></div>
              <div className="hidden sm:block"><div className="h-1 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary/55" style={{ width: `${Math.max(0, Math.min(100, p.progress))}%` }} /></div><p className="mt-1.5 text-[8px] text-muted-foreground">{p.progress}% · sample</p></div>
              <div className="text-right"><p className={`font-display text-[13px] font-medium tabular-nums ${p.featured ? 'text-primary' : 'text-muted-foreground'}`}>{sortMode === 'ath' ? money(p.ath) : p.value > 0 ? money(p.value) : '—'}</p><p className="mt-1 text-[8px] text-muted-foreground">Sample</p></div>
              <button aria-label={`View ${p.name} details`} aria-expanded={selected === p.ticker} onClick={() => setSelected(selected === p.ticker ? null : p.ticker)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"><ChevronDown size={16} className={selected === p.ticker ? "rotate-180" : ""} /></button>
            </div>
            {selected === p.ticker && <div className="mb-4 rounded-xl border border-secondary/15 bg-secondary/5 p-4 text-[11px] leading-6 text-muted-foreground"><span className="font-medium text-foreground">{p.name} is a fictional project.</span> This {p.round.toLowerCase()} entry is for layout demonstration only. Sample at-claim value: {money(p.value)}. Sample ATH value: {money(p.ath)}. No eligibility check or claim is available.</div>}
          </article>)}
          {visible.length === 0 && <div className="rounded-xl border border-dashed border-border py-12 text-center"><FolderOpen size={25} className="mx-auto mb-3 text-muted-foreground" /><h2 className="font-display text-[16px]">{activeTab === 'claimed' ? 'Nothing claimed yet' : 'No projects found'}</h2><p className="mt-2 text-[11px] text-muted-foreground">{activeTab === 'claimed' ? 'This directory does not process claims or transactions.' : 'Try another project name or ticker.'}</p></div>}
        </section>
        </div>
        <div className="my-7 flex items-center justify-center gap-6 text-[9px] text-muted-foreground"><span className="flex items-center gap-1.5"><Eye size={12} />Fictional projects</span><span className="flex items-center gap-1.5"><LockKeyhole size={12} />No wallet access</span></div>
        <section aria-labelledby="faq-heading" className="border-t border-border pt-6"><div className="mb-4 flex items-center gap-2"><CircleHelp size={15} className="text-muted-foreground" /><h2 id="faq-heading" className="font-display text-[15px] font-medium">A little more clarity.</h2></div>{faqs.map((faq, i) => <div key={faq.question} className="border-b border-border"><button type="button" aria-expanded={openFaq === i} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between gap-4 py-4 text-left text-[12px] text-foreground/85 hover:text-primary"><span>{faq.question}</span><ChevronDown size={14} className={`shrink-0 text-muted-foreground transition-transform ${openFaq === i ? 'rotate-180' : ''}`} /></button><div id={`faq-${i}`} hidden={openFaq !== i} className="pb-4 pr-5 text-[12px] leading-6 text-muted-foreground">{faq.answer}</div></div>)}</section>
        <footer className="mt-8 flex items-center justify-between text-[10px] text-muted-foreground/60"><span>BAGDROP · Season 01</span><span className="flex items-center gap-1.5">Built for a new beginning<ArrowUpRight size={11} /></span></footer>
      </main>
    </div>
  );
}
