import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from './App';

function addTask(text: string) {
  fireEvent.change(screen.getByLabelText('New task'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
}

describe('App', () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);

  it('shows a friendly message when there are no tasks', () => {
    render(<App />);
    expect(screen.getByText(/No tasks yet/)).toBeTruthy();
    expect(screen.getByText('0 tasks left')).toBeTruthy();
  });

  it('adds a trimmed task and clears the input', () => {
    render(<App />);
    addTask('  Buy milk ');
    expect(screen.getByText('Buy milk')).toBeTruthy();
    expect((screen.getByLabelText('New task') as HTMLInputElement).value).toBe('');
    expect(screen.getByText('1 task left')).toBeTruthy();
  });

  it('ignores whitespace-only input', () => {
    render(<App />);
    addTask('   ');
    expect(screen.getByText(/No tasks yet/)).toBeTruthy();
  });

  it('completes, filters, edits and deletes a task', () => {
    render(<App />);
    addTask('Buy milk');
    addTask('Walk dog');

    fireEvent.click(screen.getByLabelText('Mark Buy milk as done'));
    expect(screen.getByText('1 task left')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Completed' }));
    expect(screen.getByRole('button', { name: 'Completed' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.queryByText('Walk dog')).toBeNull();
    expect(screen.getByText('Buy milk')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Active' }));
    expect(screen.queryByText('Buy milk')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Edit Walk dog' }));
    const input = screen.getByRole('textbox', { name: 'Edit Walk dog' });
    fireEvent.change(input, { target: { value: ' Walk cat ' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('Walk cat')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Delete Walk cat' }));
    expect(screen.getByText(/Nothing left to do/)).toBeTruthy();
  });

  it('cancels an edit with Escape and ignores an empty edit', () => {
    render(<App />);
    addTask('Buy milk');

    fireEvent.click(screen.getByRole('button', { name: 'Edit Buy milk' }));
    let input = screen.getByRole('textbox', { name: 'Edit Buy milk' });
    fireEvent.change(input, { target: { value: 'Changed' } });
    act(() => {
      fireEvent.keyDown(input, { key: 'Escape' });
    });
    expect(screen.getByText('Buy milk')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Edit Buy milk' }));
    input = screen.getByRole('textbox', { name: 'Edit Buy milk' });
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.blur(input);
    expect(screen.getByText('Buy milk')).toBeTruthy();
  });

  it('keeps tasks after a reload', () => {
    const { unmount } = render(<App />);
    addTask('Buy milk');
    fireEvent.click(screen.getByLabelText('Mark Buy milk as done'));
    unmount();

    render(<App />);
    expect(screen.getByText('Buy milk')).toBeTruthy();
    expect((screen.getByLabelText('Mark Buy milk as not done') as HTMLInputElement).checked).toBe(true);
  });
});
