import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import SectionHeader from '../SectionHeader';

describe('SectionHeader', () => {
  it('renders the section title', () => {
    render(<SectionHeader title="Special Deals" />);

    expect(screen.getByText('Special Deals')).toBeInTheDocument();
  });

  it('renders "See all" button when onSeeAll is provided', () => {
    render(<SectionHeader title="Best Sellers" onSeeAll={vi.fn()} />);

    expect(screen.getByText(/see all/i)).toBeInTheDocument();
  });

  it('does not render "See all" button when onSeeAll is not provided', () => {
    render(<SectionHeader title="Best Sellers" />);

    expect(screen.queryByText(/see all/i)).not.toBeInTheDocument();
  });

  it('calls onSeeAll when "See all" is clicked', async () => {
    const user = userEvent.setup();
    const onSeeAll = vi.fn();

    render(<SectionHeader title="Order Again" onSeeAll={onSeeAll} />);

    await user.click(screen.getByText(/see all/i));
    expect(onSeeAll).toHaveBeenCalledOnce();
  });
});
