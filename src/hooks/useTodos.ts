import { useState, useEffect } from 'react';
import type { Todo, Priority } from '../types';

const STORAGE_KEY = 'my_todos';

function load(): Todo[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') ?? [];
  } catch {
    return [];
  }
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(text: string, priority: Priority) {
    const todo: Todo = {
      id: Date.now(),
      text,
      done: false,
      priority,
      date: new Date().toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }),
    };
    setTodos(prev => [todo, ...prev]);
  }

  function toggleTodo(id: number) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  function deleteTodo(id: number) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  function clearDone() {
    setTodos(prev => prev.filter(t => !t.done));
  }

  return { todos, addTodo, toggleTodo, deleteTodo, clearDone };
}
