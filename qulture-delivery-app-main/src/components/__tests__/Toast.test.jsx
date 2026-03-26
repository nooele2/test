import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Toast from '../Toast';

const mockToasts = [
  { id: 1, message: 'Added to cart', type: 'success' },
  { id: 2, message: 'Network error', type: 'error' },
];

describe('Toast', () => {
  it('renders nothing when toasts array is empty', () => {
    const { container } = render(<Toast toasts={[]} onDismiss={vi.fn()} />);

    expect(container.innerHTML).toBe('');
  });

  it('renders each toast message', () => {
    render(<Toast toasts={mockToasts} onDismiss={vi.fn()} />);

    expect(screen.getByText('Added to cart')).toBeInTheDocument();
    expect(screen.getByText('Network error')).toBeInTheDocument();
  });

  it('applies correct type class to toasts', () => {
    const { container } = render(
      <Toast toasts={mockToasts} onDismiss={vi.fn()} />
    );

    const toastEls = container.querySelectorAll('.toast');
    expect(toastEls[0]).toHaveClass('toast--success');
    expect(toastEls[1]).toHaveClass('toast--error');
  });

  it('calls onDismiss with toast id when dismiss button is clicked', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();

    render(<Toast toasts={mockToasts} onDismiss={onDismiss} />);

    const dismissButtons = screen.getAllByLabelText('Dismiss notification');
    await user.click(dismissButtons[0]);

    expect(onDismiss).toHaveBeenCalledWith(1);
  });

  it('renders with aria-live for accessibility', () => {
    render(<Toast toasts={mockToasts} onDismiss={vi.fn()} />);

    const container = screen.getByRole('status');
    expect(container).toHaveAttribute('aria-live', 'polite');
  });
});
