import { createFileRoute } from "@tanstack/react-router";
import { GenesisPreview } from "@/components/genesis-preview";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "GENESIS · Season 01 Preview" },
    { name: "description", content: "A design-only preview of the GENESIS Season 01 allocation experience. No wallet connection or transactions." },
    { property: "og:title", content: "GENESIS · Season 01 Preview" },
    { property: "og:description", content: "Explore the GENESIS allocation interface. Design preview with sample data only." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <GenesisPreview />;
}
