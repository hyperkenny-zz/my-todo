import { useState } from 'react';
import type { Priority } from '../types';
import { useLang } from '../context/LangContext';
import s from '../styles/App.module.css';

interface Props {
  onAdd: (text: string, priority: Priority) => void;
}

export function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const { t } = useLang();

  function handleAdd() {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText('');
  }

  return (
    <div className={s.inputArea}>
      <input
        type="text"
        placeholder={t.placeholder}
        maxLength={100}
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter') handleAdd(); }}
      />
      <select
        value={priority}
        onChange={e => setPriority(e.target.value as Priority)}
      >
        <option value="medium">{t.priorityLabel.medium}</option>
        <option value="high">{t.priorityLabel.high}</option>
        <option value="low">{t.priorityLabel.low}</option>
      </select>
      <button onClick={handleAdd}>{t.add}</button>
    </div>
  );
}
