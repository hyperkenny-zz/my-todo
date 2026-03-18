import { useState } from 'react';
import { useTodos } from './hooks/useTodos';
import { useLang } from './context/LangContext';
import { TodoInput } from './components/TodoInput';
import { FilterBar } from './components/FilterBar';
import { TodoList } from './components/TodoList';
import { LangToggle } from './components/LangToggle';
import type { Filter } from './types';
import s from './styles/App.module.css';

export function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearDone } = useTodos();
  const { t } = useLang();
  const [filter, setFilter] = useState<Filter>('all');

  const visible = todos.filter(t =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );

  return (
    <>
      <LangToggle />
      <div className="container">
        <h1>{t.title}</h1>
        <TodoInput onAdd={addTodo} />
        <FilterBar filter={filter} onFilter={setFilter} todos={todos} />
        <TodoList todos={visible} onToggle={toggleTodo} onDelete={deleteTodo} />
        <button className={s.clearBtn} onClick={clearDone}>{t.clearDone}</button>
      </div>
    </>
  );
}
