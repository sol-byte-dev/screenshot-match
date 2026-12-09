import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GenesisPreview } from '@/components/genesis-preview';

describe('Design-only preview', () => {
  it('does not allow wallet connection', () => {
    render(<GenesisPreview />);
    const connect = screen.getByRole('button', { name: 'Connect Wallet' });
    expect(connect).toBeDisabled();
    fireEvent.click(connect);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
