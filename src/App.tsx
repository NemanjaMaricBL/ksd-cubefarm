import { useEffect, useState } from 'react';
import { AddTodoForm } from './components/AddTodoForm';
import { FilterBar } from './components/FilterBar';
import { TodoItem } from './components/TodoItem';
import { loadTodos, saveTodos } from './storage';
import {
  addTodo,
  countLeft,
  deleteTodo,
  editTodo,
  filterTodos,
  leftLabel,
  toggleTodo,
  type Filter,
  type Todo,
} from './todos';

const EMPTY_MESSAGES: Record<Filter, string> = {
  all: 'No tasks yet. Add one above to get started!',
  active: 'Nothing left to do. Nice work!',
  completed: 'No completed tasks yet.',
};

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => saveTodos(todos), [todos]);

  const visible = filterTodos(todos, filter);

  return (
    <main className="app">
      <h1>ToDo</h1>
      <AddTodoForm onAdd={(text) => setTodos((t) => addTodo(t, text))} />
      <FilterBar filter={filter} onChange={setFilter} />
      {visible.length === 0 ? (
        <p className="empty">{EMPTY_MESSAGES[filter]}</p>
      ) : (
        <ul className="todo-list">
          {visible.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => setTodos((t) => toggleTodo(t, todo.id))}
              onEdit={(text) => setTodos((t) => editTodo(t, todo.id, text))}
              onDelete={() => setTodos((t) => deleteTodo(t, todo.id))}
            />
          ))}
        </ul>
      )}
      <p className="count" aria-live="polite">
        {leftLabel(countLeft(todos))}
      </p>
    </main>
  );
}
