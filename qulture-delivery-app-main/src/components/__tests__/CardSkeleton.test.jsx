import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import CardSkeleton, { SkeletonRow } from '../CardSkeleton';

describe('CardSkeleton', () => {
  it('renders a skeleton card with image, title, desc, and price placeholders', () => {
    const { container } = render(<CardSkeleton />);

    expect(container.querySelector('.card-skeleton')).toBeInTheDocument();
    expect(container.querySelector('.card-skeleton__image')).toBeInTheDocument();
    expect(container.querySelector('.skeleton-line--title')).toBeInTheDocument();
    expect(container.querySelector('.skeleton-line--desc')).toBeInTheDocument();
    expect(container.querySelector('.skeleton-line--price')).toBeInTheDocument();
  });
});

describe('SkeletonRow', () => {
  it('renders exactly 3 skeleton cards', () => {
    const { container } = render(<SkeletonRow />);

    const skeletons = container.querySelectorAll('.card-skeleton');
    expect(skeletons).toHaveLength(3);
  });

  it('renders inside a horizontal-card-list wrapper', () => {
    const { container } = render(<SkeletonRow />);

    expect(container.querySelector('.horizontal-card-list')).toBeInTheDocument();
  });
});
