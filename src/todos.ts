export interface Todo {
  id: string;
  text: string;
  done: boolean;
}

export type Filter = 'all' | 'active' | 'completed';

export const FILTERS: Filter[] = ['all', 'active', 'completed'];

let counter = 0;
function newId(): string {
  counter += 1;
  return `${Date.now().toString(36)}-${counter}`;
}

/** Adds a task. Empty or whitespace-only text is ignored. */
export function addTodo(todos: Todo[], text: string): Todo[] {
  const trimmed = text.trim();
  if (!trimmed) return todos;
  return [...todos, { id: newId(), text: trimmed, done: false }];
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

/** Changes a task's text. An edit that is empty after trimming is ignored. */
export function editTodo(todos: Todo[], id: string, text: string): Todo[] {
  const trimmed = text.trim();
  if (!trimmed) return todos;
  return todos.map((t) => (t.id === id ? { ...t, text: trimmed } : t));
}

export function deleteTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((t) => t.id !== id);
}

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  if (filter === 'active') return todos.filter((t) => !t.done);
  if (filter === 'completed') return todos.filter((t) => t.done);
  return todos;
}

export function countLeft(todos: Todo[]): number {
  return todos.filter((t) => !t.done).length;
}

export function leftLabel(count: number): string {
  return `${count} ${count === 1 ? 'task' : 'tasks'} left`;
}
