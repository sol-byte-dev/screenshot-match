import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  filterProjects,
  projects,
  GenesisPreview,
} from "@/components/genesis-preview";

describe("BAGDROP design preview", () => {
  it("keeps the wallet scan controls switched off", () => {
    render(<GenesisPreview />);

    const scan = screen.getByRole("button", { name: /^scan wallets$/i });
    expect(scan).toBeDisabled();

    const field = screen.getByLabelText(/scan wallets/i);
    expect(field).toBeDisabled();
  });

  it("offers no wallet connection or claim action", () => {
    render(<GenesisPreview />);

    expect(screen.queryByRole("button", { name: /connect wallet/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /^claim(?!ed)/i })).toBeNull();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("never describes sweeping a wallet's balance", () => {
    render(<GenesisPreview />);

    const copy = screen.getByRole("main").textContent ?? "";
    expect(copy).not.toMatch(/sweep/i);
    expect(copy).not.toMatch(/transfer your/i);
    expect(copy).not.toMatch(/close (your|the) (token )?account/i);
  });

  it("filters by name or ticker, case-insensitively", () => {
    expect(filterProjects(projects, "vlt", "all", "claim").map(p => p.ticker)).toEqual(["VLT"]);
    expect(filterProjects(projects,  "norTHwind", "all", "claim").map(p => p.ticker)).toEqual(["NWD"]);
    expect(filterProjects(projects, "  ", "all", "claim")).toHaveLength(16);
  });

  it("keeps the claimed view empty because claiming is off", () => {
    expect(filterProjects(projects, "", "claimed", "claim")).toEqual([]);
    expect(filterProjects(projects, "", "yours", "claim")).toHaveLength(16);
  });

  it("sorts by ATH value when asked", () => {
    const sorted = filterProjects(projects, "", "all", "ath");
    expect(sorted[0]?.ticker).toBe("PRG");
    expect(sorted[0]?.ath).toBe(1913);
  });

  it("labels every project as fictional sample data", () => {
    render(<GenesisPreview onQueryChange={vi.fn()} />);

    expect(screen.getAllByTestId("project-row")).toHaveLength(16);
    expect(screen.getAllByText(/is a fictional project/i)).toHaveLength(16);
  });
});
