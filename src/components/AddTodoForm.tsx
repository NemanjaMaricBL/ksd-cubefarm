import { useState, type FormEvent } from 'react';

interface Props {
  onAdd: (text: string) => void;
}

export function AddTodoForm({ onAdd }: Props) {
  const [text, setText] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onAdd(text);
    setText('');
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label htmlFor="new-todo" className="visually-hidden">
        New task
      </label>
      <input
        id="new-todo"
        type="text"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoComplete="off"
      />
      <button type="submit">Add</button>
    </form>
  );
}
