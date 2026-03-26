import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import ProductCard from '../ProductCard';

const mockItem = {
  id: 'item-001',
  name: 'Oatmeal Bowl',
  description: 'Fresh mixed berries blend with yogurt',
  price: 180,
  image_url: '/oatmeal.png',
};

describe('ProductCard', () => {
  it('renders item name, description, and price', () => {
    render(<ProductCard item={mockItem} onTap={vi.fn()} />);

    expect(screen.getByText('Oatmeal Bowl')).toBeInTheDocument();
    expect(screen.getByText('Fresh mixed berries blend with yogurt')).toBeInTheDocument();
    expect(screen.getByText('฿180')).toBeInTheDocument();
  });

  it('renders item image with lazy loading', () => {
    render(<ProductCard item={mockItem} onTap={vi.fn()} />);

    const img = screen.getByAltText('Oatmeal Bowl');
    expect(img).toHaveAttribute('src', '/oatmeal.png');
    expect(img).toHaveAttribute('loading', 'lazy');
  });

  it('calls onTap with item id when card is clicked', async () => {
    const user = userEvent.setup();
    const onTap = vi.fn();

    render(<ProductCard item={mockItem} onTap={onTap} />);
    await user.click(screen.getByText('Oatmeal Bowl'));

    expect(onTap).toHaveBeenCalledWith('item-001');
  });

  it('renders heart button when onToggleFav is provided', () => {
    render(
      <ProductCard
        item={mockItem}
        onToggleFav={vi.fn()}
        onTap={vi.fn()}
      />
    );

    expect(screen.getByLabelText('Add to favorites')).toBeInTheDocument();
  });

  it('hides heart button when onToggleFav is not provided', () => {
    render(<ProductCard item={mockItem} onTap={vi.fn()} />);

    expect(screen.queryByLabelText('Add to favorites')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Remove from favorites')).not.toBeInTheDocument();
  });

  it('shows filled heart and correct aria-label when isFavorite is true', () => {
    render(
      <ProductCard
        item={mockItem}
        isFavorite={true}
        onToggleFav={vi.fn()}
        onTap={vi.fn()}
      />
    );

    expect(screen.getByLabelText('Remove from favorites')).toBeInTheDocument();
  });

  it('calls onToggleFav with item id when heart is clicked', async () => {
    const user = userEvent.setup();
    const onToggleFav = vi.fn();
    const onTap = vi.fn();

    render(
      <ProductCard
        item={mockItem}
        onToggleFav={onToggleFav}
        onTap={onTap}
      />
    );

    await user.click(screen.getByLabelText('Add to favorites'));

    expect(onToggleFav).toHaveBeenCalledWith('item-001');
    // Should NOT trigger onTap (stopPropagation)
    expect(onTap).not.toHaveBeenCalled();
  });

  it('renders add-to-cart button when onAdd is provided', () => {
    render(
      <ProductCard item={mockItem} onAdd={vi.fn()} onTap={vi.fn()} />
    );

    expect(screen.getByLabelText('Add to cart')).toBeInTheDocument();
  });

  it('hides add-to-cart button when onAdd is not provided', () => {
    render(<ProductCard item={mockItem} onTap={vi.fn()} />);

    expect(screen.queryByLabelText('Add to cart')).not.toBeInTheDocument();
  });

  it('calls onAdd with item id when + button is clicked', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    const onTap = vi.fn();

    render(
      <ProductCard item={mockItem} onAdd={onAdd} onTap={onTap} />
    );

    await user.click(screen.getByLabelText('Add to cart'));

    expect(onAdd).toHaveBeenCalledWith('item-001');
    // Should NOT trigger onTap (stopPropagation)
    expect(onTap).not.toHaveBeenCalled();
  });
});
