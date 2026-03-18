export type Priority = 'high' | 'medium' | 'low';

export interface Todo {
  id: number;
  text: string;
  done: boolean;
  priority: Priority;
  date: string;
}

export type Filter = 'all' | 'active' | 'done';
