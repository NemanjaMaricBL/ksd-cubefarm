import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Todo } from '../todos';

interface Props {
  todo: Todo;
  onToggle: () => void;
  onEdit: (text: string) => void;
  onDelete: () => void;
}

export function TodoItem({ todo, onToggle, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);
  const editButtonRef = useRef<HTMLButtonElement>(null);
  const wasEditing = useRef(false);
  const closing = useRef(false);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
    else if (wasEditing.current) editButtonRef.current?.focus();
    wasEditing.current = editing;
  }, [editing]);

  function startEditing() {
    closing.current = false;
    setDraft(todo.text);
    setEditing(true);
  }

  // `closing` stops the blur that follows Enter/Escape from saving a second time.
  function finish(saveDraft: boolean) {
    if (closing.current) return;
    closing.current = true;
    if (saveDraft) onEdit(draft);
    setEditing(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') finish(true);
    if (e.key === 'Escape') finish(false);
  }

  if (editing) {
    return (
      <li className="todo editing">
        <input
          ref={inputRef}
          className="edit-input"
          type="text"
          aria-label={`Edit ${todo.text}`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => finish(true)}
        />
      </li>
    );
  }

  return (
    <li className={todo.done ? 'todo done' : 'todo'}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={onToggle}
        aria-label={`Mark ${todo.text} as ${todo.done ? 'not done' : 'done'}`}
      />
      <span className="todo-text" onDoubleClick={startEditing}>
        {todo.text}
      </span>
      <button ref={editButtonRef} type="button" onClick={startEditing} aria-label={`Edit ${todo.text}`}>
        Edit
      </button>
      <button type="button" className="delete" onClick={onDelete} aria-label={`Delete ${todo.text}`}>
        Delete
      </button>
    </li>
  );
}
