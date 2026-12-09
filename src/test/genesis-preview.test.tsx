import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GenesisPreview, filterProjects, sampleProjects } from '@/components/genesis-preview';

describe('Design-only preview', () => {
  it('does not offer wallet checks or claim transactions', () => {
    render(<GenesisPreview />);
    expect(screen.queryByRole('button', { name: /connect wallet|check wallets|claim airdrop/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'View Vaultline details' }));
    expect(screen.getByText('Vaultline is a fictional project.')).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    cleanup();
  });
  it('filters by project name or ticker without case sensitivity', () => {
    expect(filterProjects(sampleProjects, 'vault', 'all', 'claim').map(p => p.ticker)).toEqual(['VLT']);
    expect(filterProjects(sampleProjects, 'prg', 'all', 'claim').map(p => p.name)).toEqual(['Perigee']);
    expect(filterProjects(sampleProjects, 'missing', 'all', 'claim')).toEqual([]);
  });
  it('keeps Yours and All complete and Claimed empty', () => {
    expect(filterProjects(sampleProjects, '', 'yours', 'claim')).toHaveLength(16);
    expect(filterProjects(sampleProjects, '', 'all', 'claim')).toHaveLength(16);
    expect(filterProjects(sampleProjects, '', 'claimed', 'claim')).toEqual([]);
  });
  it('sorts ATH descending without changing default project order', () => {
    expect(filterProjects(sampleProjects, '', 'all', 'ath')[0]?.name).toBe('Perigee');
    expect(filterProjects(sampleProjects, '', 'all', 'claim')[0]?.name).toBe('Vaultline');
  });
});
