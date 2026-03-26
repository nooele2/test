import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ToastProvider, useToast } from '../ToastContext';

// A test helper component that exposes showToast via a button
function ToastTrigger({ message = 'Hello', type = 'success', duration }) {
  const { showToast } = useToast();
  return (
    <button
      onClick={() => showToast(message, { type, duration })}
    >
      Show Toast
    </button>
  );
}

describe('ToastContext', () => {
  it('renders a toast when showToast is called', async () => {
    const user = userEvent.setup();

    render(
      <ToastProvider>
        <ToastTrigger message="Added to cart" />
      </ToastProvider>
    );

    await user.click(screen.getByText('Show Toast'));

    expect(screen.getByText('Added to cart')).toBeInTheDocument();
  });

  it('auto-dismisses toast after duration', async () => {
    vi.useFakeTimers();

    render(
      <ToastProvider>
        <ToastTrigger message="Temporary" duration={2000} />
      </ToastProvider>
    );

    // Use fireEvent directly to avoid userEvent timer conflicts
    act(() => {
      screen.getByText('Show Toast').click();
    });

    expect(screen.getByText('Temporary')).toBeInTheDocument();

    // Advance past the duration
    act(() => {
      vi.advanceTimersByTime(2100);
    });

    expect(screen.queryByText('Temporary')).not.toBeInTheDocument();

    vi.useRealTimers();
  });

  it('dismisses toast when dismiss button is clicked', async () => {
    const user = userEvent.setup();

    render(
      <ToastProvider>
        <ToastTrigger message="Dismiss me" duration={60000} />
      </ToastProvider>
    );

    await user.click(screen.getByText('Show Toast'));
    expect(screen.getByText('Dismiss me')).toBeInTheDocument();

    await user.click(screen.getByLabelText('Dismiss notification'));
    expect(screen.queryByText('Dismiss me')).not.toBeInTheDocument();
  });

  it('can stack multiple toasts', async () => {
    const user = userEvent.setup();

    function MultiTrigger() {
      const { showToast } = useToast();
      return (
        <>
          <button onClick={() => showToast('First toast')}>First</button>
          <button onClick={() => showToast('Second toast')}>Second</button>
        </>
      );
    }

    render(
      <ToastProvider>
        <MultiTrigger />
      </ToastProvider>
    );

    await user.click(screen.getByText('First'));
    await user.click(screen.getByText('Second'));

    expect(screen.getByText('First toast')).toBeInTheDocument();
    expect(screen.getByText('Second toast')).toBeInTheDocument();
  });

  it('throws when useToast is used outside ToastProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<ToastTrigger />);
    }).toThrow('useToast must be used within a ToastProvider');

    spy.mockRestore();
  });
});
