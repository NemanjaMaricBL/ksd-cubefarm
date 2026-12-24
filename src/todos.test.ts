import { describe, expect, it } from 'vitest';
import {
  addTodo,
  countLeft,
  deleteTodo,
  editTodo,
  filterTodos,
  leftLabel,
  toggleTodo,
  type Todo,
} from './todos';

const sample: Todo[] = [
  { id: 'a', text: 'Buy milk', done: false },
  { id: 'b', text: 'Walk dog', done: true },
  { id: 'c', text: 'Read book', done: false },
];

describe('addTodo', () => {
  it('adds a new, not-done task at the end', () => {
    const result = addTodo([], 'Buy milk');
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ text: 'Buy milk', done: false });
  });

  it('trims leading and trailing spaces', () => {
    expect(addTodo([], '   Buy milk  ')[0].text).toBe('Buy milk');
  });

  it('ignores empty and whitespace-only text', () => {
    expect(addTodo(sample, '')).toBe(sample);
    expect(addTodo(sample, '   \t ')).toBe(sample);
  });

  it('gives each task a unique id', () => {
    const result = addTodo(addTodo([], 'One'), 'Two');
    expect(result[0].id).not.toBe(result[1].id);
  });
});

describe('toggleTodo', () => {
  it('marks a task done and back to not done', () => {
    const once = toggleTodo(sample, 'a');
    expect(once[0].done).toBe(true);
    expect(toggleTodo(once, 'a')[0].done).toBe(false);
  });

  it('leaves other tasks alone', () => {
    const result = toggleTodo(sample, 'a');
    expect(result[1]).toBe(sample[1]);
    expect(result[2]).toBe(sample[2]);
  });
});

describe('editTodo', () => {
  it('changes the text and trims it', () => {
    expect(editTodo(sample, 'a', '  Buy oat milk ')[0].text).toBe('Buy oat milk');
  });

  it('keeps the old text when the edit is empty', () => {
    expect(editTodo(sample, 'a', '   ')).toBe(sample);
  });

  it('keeps the done state', () => {
    expect(editTodo(sample, 'b', 'Walk cat')[1]).toEqual({ id: 'b', text: 'Walk cat', done: true });
  });
});

describe('deleteTodo', () => {
  it('removes only the given task', () => {
    expect(deleteTodo(sample, 'b').map((t) => t.id)).toEqual(['a', 'c']);
  });
});

describe('filterTodos', () => {
  it('shows every task for "all"', () => {
    expect(filterTodos(sample, 'all')).toEqual(sample);
  });

  it('shows not-done tasks for "active"', () => {
    expect(filterTodos(sample, 'active').map((t) => t.id)).toEqual(['a', 'c']);
  });

  it('shows done tasks for "completed"', () => {
    expect(filterTodos(sample, 'completed').map((t) => t.id)).toEqual(['b']);
  });
});

describe('countLeft and leftLabel', () => {
  it('counts tasks that are not done', () => {
    expect(countLeft(sample)).toBe(2);
    expect(countLeft([])).toBe(0);
  });

  it('uses singular and plural wording', () => {
    expect(leftLabel(0)).toBe('0 tasks left');
    expect(leftLabel(1)).toBe('1 task left');
    expect(leftLabel(3)).toBe('3 tasks left');
  });
});
