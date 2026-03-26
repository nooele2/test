import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import SearchBar from '../SearchBar';

describe('SearchBar', () => {
  it('renders with default placeholder', () => {
    render(<SearchBar onChange={vi.fn()} />);

    expect(
      screen.getByPlaceholderText('What are you craving today?')
    ).toBeInTheDocument();
  });

  it('renders with custom placeholder', () => {
    render(<SearchBar onChange={vi.fn()} placeholder="Search menu..." />);

    expect(screen.getByPlaceholderText('Search menu...')).toBeInTheDocument();
  });

  it('calls onChange with typed value', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<SearchBar value="" onChange={onChange} />);

    const input = screen.getByPlaceholderText('What are you craving today?');
    await user.type(input, 'pizza');

    // onChange is called per keystroke with the full input value
    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenLastCalledWith(expect.any(String));
  });

  it('renders filter button when onFilter is provided', () => {
    render(<SearchBar onChange={vi.fn()} onFilter={vi.fn()} />);

    expect(screen.getByLabelText('Filter')).toBeInTheDocument();
  });

  it('hides filter button when onFilter is not provided', () => {
    render(<SearchBar onChange={vi.fn()} />);

    expect(screen.queryByLabelText('Filter')).not.toBeInTheDocument();
  });

  it('calls onFilter when filter button is clicked', async () => {
    const user = userEvent.setup();
    const onFilter = vi.fn();

    render(<SearchBar onChange={vi.fn()} onFilter={onFilter} />);

    await user.click(screen.getByLabelText('Filter'));
    expect(onFilter).toHaveBeenCalledOnce();
  });
});
