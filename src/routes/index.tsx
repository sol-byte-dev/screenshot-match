import { createFileRoute } from "@tanstack/react-router";
import { GenesisPreview } from "@/components/genesis-preview";
import { z } from "zod";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: z.object({
    q: z.string().default("").catch(""),
    tab: z.string().default("yours").catch("yours"),
    sort: z.string().default("claim").catch("claim"),
  }),
  head: () => ({ meta: [
    { title: "BAGDROP · Project Directory Preview" },
    { name: "description", content: "Browse 16 fictional projects in the BAGDROP directory concept. Sample data only; no wallet checks or transactions." },
    { property: "og:title", content: "BAGDROP · Project Directory Preview" },
    { property: "og:description", content: "A fictional project directory with searchable sample data. No wallet connection or claims." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});

function Index() {
  const { q, tab, sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeTab = tab === "claimed" || tab === "all" ? tab : "yours";
  const sortMode = sort === "ath" ? "ath" : "claim";
  return <GenesisPreview query={q} activeTab={activeTab} sortMode={sortMode}
    onQueryChange={value => { void navigate({ search: prev => ({ ...prev, q: value }), replace: true }); }}
    onTabChange={value => { void navigate({ search: prev => ({ ...prev, tab: value }) }); }}
    onSortToggle={() => { void navigate({ search: prev => ({ ...prev, sort: sortMode === "claim" ? "ath" : "claim" }) }); }}
  />;
}
