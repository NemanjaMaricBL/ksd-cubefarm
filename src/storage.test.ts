import { beforeEach, describe, expect, it } from 'vitest';
import { loadTodos, saveTodos, STORAGE_KEY } from './storage';

describe('storage', () => {
  beforeEach(() => localStorage.clear());

  it('returns an empty list when nothing is saved', () => {
    expect(loadTodos()).toEqual([]);
  });

  it('round-trips saved tasks', () => {
    const todos = [{ id: 'a', text: 'Buy milk', done: true }];
    saveTodos(todos);
    expect(loadTodos()).toEqual(todos);
  });

  it('returns an empty list for corrupt data', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadTodos()).toEqual([]);
    localStorage.setItem(STORAGE_KEY, '{"a":1}');
    expect(loadTodos()).toEqual([]);
  });

  it('drops entries with the wrong shape', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([{ id: 'a', text: 'ok', done: false }, { text: 5 }, null]));
    expect(loadTodos()).toEqual([{ id: 'a', text: 'ok', done: false }]);
  });
});
