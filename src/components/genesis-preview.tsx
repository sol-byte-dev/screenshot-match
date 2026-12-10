import { useMemo, useState } from "react";
import bannerAsset from "@/assets/bagdrop-wordmark.jpg.asset.json";
import logoAsset from "@/assets/bagdrop-logo.png.asset.json";
import {
  ArrowDownUp, ChevronDown, CircleHelp, Eye, FolderOpen, LockKeyhole, Search, X,
} from "lucide-react";

/* ============================ sample data ============================ */

export type DirectoryTab = "yours" | "claimed" | "all";
export type DirectorySort = "claim" | "ath";

export interface DirectoryProject {
  name: string;
  ticker: string;
  round: string;
  claim: number;
  ath: number;
  pool: string;
  progress: number;
  tone: "primary" | "secondary" | "chart-1" | "chart-2" | "chart-4";
}

const projectDefinitions = [
  ["Vaultline", "VLT", "Season 2 Vault Boost", 412, 668, "$3.4M", 24],
  ["Perigee", "PRG", "Genesis Trading", 1180, 1913, "$1.6M", 62],
  ["Northwind", "NWD", "LP Migration", 96, 155, "$1.39M", 38],
  ["Tessellate", "TSL", "Epoch 3", 268, 434, "$296K", 17],
  ["Halcyon", "HLC", "Stake Drop", 74, 120, "$181K", 81],
  ["Basalt", "BSL", "Tokenized Yield", 512, 829, "$171K", 46],
  ["Quorum", "QRM", "Delegate Round", 158, 256, "$148K", 32],
  ["Meridian", "MRD", "Basket Launch", 44, 71, "$132K", 58],
  ["Kestrel", "KSTL", "Vault Series 1", 301, 488, "$118K", 12],
  ["Cadence", "CDN", "Merchant Drop", 87, 141, "$96K", 74],
  ["Stratus", "STRT", "Node Rewards", 233, 377, "$84K", 29],
  ["Lodestone", "LDST", "Supply Round", 61, 99, "$72K", 66],
  ["Saltbox", "SLTB", "Allocation Pass", 129, 209, "$58K", 43],
  ["Anvil", "ANVL", "Epoch 2", 355, 575, "$47K", 91],
  ["Emberline", "EMBR", "Season Pass", 18, 29, "$35K", 35],
  ["Kilnstone", "KLN", "Validator Drop", 143, 232, "$26K", 53],
] as const;

const tones = ["primary", "secondary", "chart-2", "chart-1", "chart-4"] as const;

export const projects: DirectoryProject[] = projectDefinitions.map(
  ([name, ticker, round, claim, ath, pool, progress], i) => ({
    name, ticker, round, claim, ath, pool, progress,
    tone: tones[i % tones.length] ?? "primary",
  }),
);

const money = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;

const toneClasses = {
  primary: "border-primary/20 bg-primary/10 text-primary",
  secondary: "border-secondary/20 bg-secondary/10 text-secondary",
  "chart-1": "border-chart-1/20 bg-chart-1/10 text-chart-1",
  "chart-2": "border-chart-2/20 bg-chart-2/10 text-chart-2",
  "chart-4": "border-chart-4/20 bg-chart-4/10 text-chart-4",
};

const faqs = [
  {
    question: "Is this a real airdrop?",
    answer: "No. BAGDROP is a design preview. Every project, total and figure on this page is fictional sample data created to show the layout.",
  },
  {
    question: "Can I connect a wallet or claim?",
    answer: "No. Wallet scanning and claiming are switched off here. The wallet field and the buttons are shown for layout only, and nothing is sent anywhere.",
  },
  {
    question: "Where do the numbers come from?",
    answer: "They are invented for the mock-up so the page has realistic content. They do not describe any real token, pool or allocation.",
  },
  {
    question: "What would a real version need?",
    answer: "A verified snapshot source, an audited claim program, and published eligibility rules. None of those exist in this preview.",
  },
];

/* ============================ filtering ============================ */

export function filterProjects(
  list: readonly DirectoryProject[],
  query: string,
  tab: DirectoryTab,
  sort: DirectorySort,
): DirectoryProject[] {
  const term = query.trim().toLowerCase();
  let visible = list.filter(p => `${p.name} ${p.ticker}`.toLowerCase().includes(term));
  if (tab === "claimed") visible = [];
  return sort === "ath" ? [...visible].sort((a, b) => b.ath - a.ath) : [...visible];
}

export interface GenesisPreviewProps {
  activeTab?: DirectoryTab;
  sortMode?: DirectorySort;
  query?: string;
  onQueryChange?: (query: string) => void;
  onSortToggle?: () => void;
  onTabChange?: (tab: DirectoryTab) => void;
}

/* ============================ page ============================ */

export function GenesisPreview({
  activeTab = "yours", sortMode = "claim", query = "",
  onQueryChange, onSortToggle, onTabChange,
}: GenesisPreviewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [wallets, setWallets] = useState("");

  const visible = useMemo(
    () => filterProjects(projects, query, activeTab, sortMode),
    [query, activeTab, sortMode],
  );

  const stats = useMemo(() => {
    const claimNow = projects.reduce((sum, p) => sum + p.claim, 0);
    const ath = projects.reduce((sum, p) => sum + p.ath, 0);
    return [
      ["Claim now", money(claimNow)],
      ["Claimed", "$0"],
      ["ATH value", money(ath)],
      ["Missed", "$0"],
    ] as const;
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute -left-52 -top-44 h-[700px] w-[700px] rounded-full bg-secondary/8 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-80 top-[550px] h-[800px] w-[800px] rounded-full bg-primary/5 blur-[150px]" />

      <main className="relative mx-auto max-w-[560px] px-4 pb-10 pt-6 sm:px-0 sm:pt-10">
        <header className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="" className="h-9 w-auto" />
            <span className="font-display text-xl font-bold tracking-[0.18em]">BAGDROP</span>
          </div>
          <span className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-[10px] text-muted-foreground">
            <LockKeyhole size={11} className="text-secondary" />Design preview
          </span>
        </header>

        <img
          src={bannerAsset.url}
          alt="BAGDROP — Solana airdrop claim portal"
          className="mb-5 w-full rounded-[20px] border border-border"
        />

        <div className="mb-5 flex items-center gap-2 rounded-xl border border-secondary/20 bg-secondary/5 px-4 py-3 text-[11px] text-muted-foreground">
          <Eye size={14} className="shrink-0 text-secondary" />
          Design preview · fictional projects and sample numbers only
        </div>

        <section aria-labelledby="directory-heading">
          <div className="mb-5 flex items-center justify-between border-b border-primary/20 pb-4">
            <h1 id="directory-heading" className="font-display text-[18px] font-semibold tracking-[0.1em]">AIRDROP CHECKER</h1>
            <span className="micro-label text-secondary">Season 01</span>
          </div>

          <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 px-4 py-4">
            <p className="text-[13px] text-muted-foreground">
              <span className="font-display text-[18px] font-semibold text-primary">$14.1M / $14.2M</span>
              <span className="ml-2">unclaimed</span>
            </p>
            <span className="text-[10px] text-muted-foreground">{projects.length} projects</span>
          </div>

          <div className="mb-4 rounded-[20px] border border-secondary/30 bg-card p-4">
            <label htmlFor="wallet-scan" className="micro-label text-secondary">Scan wallets</label>
            <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <textarea
                id="wallet-scan" rows={2} value={wallets} spellCheck={false} aria-disabled="true" disabled
                onChange={e => setWallets(e.target.value)}
                placeholder="Paste one or more wallet addresses or .sol names, one per line"
                className="min-w-0 resize-none rounded-xl border border-border bg-background px-3 py-3 text-[13px] text-foreground placeholder:text-muted-foreground disabled:opacity-60"
              />
              <button
                type="button" disabled aria-disabled="true"
                className="self-start shrink-0 cursor-not-allowed rounded-xl bg-primary px-4 py-3 text-[13px] font-semibold text-primary-foreground opacity-50"
              >
                Scan wallets
              </button>
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground">
              Wallet scanning is switched off in this design preview. Nothing is checked, sent or stored.
            </p>
          </div>

          <section aria-labelledby="pool-heading" className="overflow-hidden rounded-[20px] border border-border bg-card">
            <div className="px-4 py-5">
              <h2 id="pool-heading" className="font-display text-[16px] font-semibold">Solana airdrop overview</h2>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                <span className="text-primary">{projects.length} sample projects</span> · numbers are illustrative
              </p>
            </div>

            <div className="grid grid-cols-3 border-y border-border bg-background/25">
              {[["Still unclaimed", "$14.1M"], ["Claimed", "$252K"], ["Projects", String(projects.length)]].map(([label, value]) => (
                <div key={label} className="border-r border-border px-4 py-3 last:border-0">
                  <p className="micro-label text-[8px] text-muted-foreground">{label}</p>
                  <p className="mt-1.5 font-display text-[20px] font-semibold">{value}</p>
                </div>
              ))}
            </div>

            <div className="px-4 py-2">
              {projects.slice(0, 6).map(p => (
                <div key={p.ticker} className="grid grid-cols-[minmax(0,1fr)_65px_65px] items-center gap-3 py-3.5 sm:grid-cols-[minmax(0,1fr)_95px_90px] sm:gap-4">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[8px] font-bold ${toneClasses[p.tone]}`}>{p.ticker}</span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold">{p.name}</p>
                      <p className="mt-1 truncate text-[10px] text-muted-foreground">{p.ticker} · {p.round}</p>
                    </div>
                  </div>
                  <div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${p.progress}%` }} />
                    </div>
                    <p className="mt-1.5 text-[9px] text-muted-foreground">{p.progress}% claimed</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-[14px] font-semibold">{p.pool}</p>
                    <p className="mt-1 text-[9px] text-muted-foreground">Pool</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground">
              <span>Illustrative pools</span><span>Total pool: $14.2M</span>
            </div>
          </section>

          <div className="mb-5 mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-border bg-card/70 sm:grid-cols-4">
            {stats.map(([label, value], i) => (
              <div key={label} className="min-w-0 border-b border-r border-border px-4 py-4 sm:border-b-0">
                <p className="micro-label text-[8px] text-muted-foreground">{label}</p>
                <p className={`mt-2 font-display text-[22px] font-semibold sm:text-[20px] ${i === 0 ? "text-primary" : "text-foreground"}`}>{value}</p>
              </div>
            ))}
          </div>
          <p className="-mt-3 mb-5 text-[9px] text-muted-foreground">Sample values · nothing is connected to a wallet</p>
        </section>

        <div className="overflow-hidden rounded-[20px] border border-border bg-card/70 p-4">
          {onQueryChange && (
            <form onSubmit={e => e.preventDefault()} role="search" className="mb-5 flex items-center gap-2 rounded-xl border border-border bg-card p-1.5">
              <Search size={15} className="ml-2 shrink-0 text-muted-foreground" />
              <input
                aria-label="Search projects" placeholder="Search project or ticker"
                value={query} onChange={e => onQueryChange(e.target.value)}
                className="min-w-0 flex-1 bg-transparent py-2 text-[12px] text-foreground outline-none placeholder:text-muted-foreground"
              />
              {query && (
                <button type="button" aria-label="Clear search" onClick={() => onQueryChange("")} className="rounded-lg p-2 text-muted-foreground hover:text-primary">
                  <X size={14} />
                </button>
              )}
            </form>
          )}

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border">
            <div role="tablist" aria-label="Project views" className="flex gap-5">
              {(["yours", "claimed", "all"] as const).map(tab => (
                <button
                  key={tab} role="tab" aria-selected={activeTab === tab} onClick={() => onTabChange?.(tab)}
                  className={`relative py-3 text-[12px] capitalize ${activeTab === tab ? "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary" : "text-muted-foreground hover:text-foreground"}`}
                >{tab}</button>
              ))}
            </div>
            {onSortToggle && (
              <button onClick={onSortToggle} aria-label="Toggle value sorting" className="flex items-center gap-1.5 text-[9px] text-muted-foreground">
                <ArrowDownUp size={12} />
                <span className={sortMode === "claim" ? "text-foreground" : ""}>At claim</span>
                <span>/</span>
                <span className={sortMode === "ath" ? "text-primary" : ""}>ATH value</span>
              </button>
            )}
          </div>

          <div className="mb-3 flex items-center justify-between text-[9px] text-muted-foreground">
            <span>Sample allocations</span>
            <span>{visible.length} projects</span>
          </div>

          <section aria-label="Project directory">
            {visible.map(p => (
              <article key={p.ticker} data-testid="project-row" className="border-b border-border">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_90px_auto] sm:gap-4">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-display text-[9px] font-bold ${toneClasses[p.tone]}`}>{p.ticker}</span>
                    <div className="min-w-0">
                      <h2 className="truncate text-[15px] font-semibold">{p.name}</h2>
                      <p className="mt-1 truncate text-[11px] text-muted-foreground">{p.round}</p>
                    </div>
                  </div>

                  <div className="hidden sm:block">
                    <div className="h-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary/55" style={{ width: `${p.progress}%` }} />
                    </div>
                    <p className="mt-1.5 text-[8px] text-muted-foreground">{p.progress}% claimed</p>
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <p className="font-display text-[13px] font-medium tabular-nums text-primary">{money(p.claim)}</p>
                    <span className="rounded-lg border border-border px-2 py-1 text-[10px] text-muted-foreground">Sample</span>
                  </div>
                </div>

                <div className="pb-4 text-[10px] leading-5 text-muted-foreground">
                  {p.ticker} is a fictional project. Its {money(p.claim)} at-claim figure and {money(p.ath)} ATH figure are
                  sample numbers, not a wallet check or an eligible allocation.
                </div>
              </article>
            ))}

            {visible.length === 0 && (
              <div className="rounded-xl border border-dashed border-border py-12 text-center">
                <FolderOpen size={25} className="mx-auto mb-3 text-muted-foreground" />
                <h2 className="font-display text-[16px]">{activeTab === "claimed" ? "Nothing claimed yet" : "No projects found"}</h2>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  {activeTab === "claimed"
                    ? "Claiming is switched off in this design preview, so this list stays empty."
                    : "Try another project name or ticker."}
                </p>
              </div>
            )}
          </section>
        </div>

        <div className="my-7 flex items-center justify-center gap-6 text-[9px] text-muted-foreground">
          <span className="flex items-center gap-1.5"><Eye size={12} />Design preview</span>
          <span className="flex items-center gap-1.5"><LockKeyhole size={12} />No wallet connection</span>
        </div>

        <section aria-labelledby="faq-heading" className="border-t border-border pt-6">
          <div className="mb-4 flex items-center gap-2">
            <CircleHelp size={15} className="text-muted-foreground" />
            <h2 id="faq-heading" className="font-display text-[15px] font-medium">A little more clarity.</h2>
          </div>
          {faqs.map((faq, i) => (
            <div key={faq.question} className="border-b border-border">
              <button
                type="button" aria-expanded={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-[12px] text-foreground/85 hover:text-primary"
              >
                <span>{faq.question}</span>
                <ChevronDown size={14} className={`shrink-0 text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && <p className="pb-4 pr-5 text-[12px] leading-6 text-muted-foreground">{faq.answer}</p>}
            </div>
          ))}
        </section>

        <footer className="mt-8 flex items-center justify-between text-[10px] text-muted-foreground/60">
          <span>BAGDROP · Season 01</span>
          <span>Design preview</span>
        </footer>
      </main>
    </div>
  );
}
