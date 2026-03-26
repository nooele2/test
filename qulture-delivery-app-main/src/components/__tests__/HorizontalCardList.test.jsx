import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import HorizontalCardList from '../HorizontalCardList';

const mockItems = [
  { id: 'a', name: 'Item A', description: 'Desc A', price: 100, image_url: '/a.png' },
  { id: 'b', name: 'Item B', description: 'Desc B', price: 200, image_url: '/b.png' },
];

describe('HorizontalCardList', () => {
  it('renders a ProductCard for each item', () => {
    render(
      <HorizontalCardList
        items={mockItems}
        onTap={vi.fn()}
      />
    );

    expect(screen.getByText('Item A')).toBeInTheDocument();
    expect(screen.getByText('Item B')).toBeInTheDocument();
  });

  it('marks favorited items correctly', () => {
    render(
      <HorizontalCardList
        items={mockItems}
        favoriteIds={new Set(['a'])}
        onToggleFav={vi.fn()}
        onTap={vi.fn()}
      />
    );

    const favButtons = screen.getAllByLabelText(/favorites/i);
    expect(favButtons[0]).toHaveAttribute('aria-label', 'Remove from favorites');
    expect(favButtons[1]).toHaveAttribute('aria-label', 'Add to favorites');
  });

  it('shows empty state text when items is empty', () => {
    render(
      <HorizontalCardList
        items={[]}
        emptyText="Nothing to show"
        onTap={vi.fn()}
      />
    );

    expect(screen.getByText('Nothing to show')).toBeInTheDocument();
  });

  it('uses default empty text when no emptyText prop given', () => {
    render(
      <HorizontalCardList
        items={[]}
        onTap={vi.fn()}
      />
    );

    expect(screen.getByText('Nothing here yet')).toBeInTheDocument();
  });
});
