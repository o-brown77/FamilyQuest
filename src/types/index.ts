// src/types/index.ts

export type Role = "parent" | "child";

export interface User {
  id: string;
  name: string;
  role: Role;
  balance: number;
}

// Новая структура статусов для контроля процесса выполнения
export type TaskStatus = "open" | "review" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  points: number;
  assigneeId: string;
  status: TaskStatus; // Заменили isCompleted на status
  createdAt: string;
}

export interface Reward {
  id: string;
  title: string;
  cost: number;
  icon?: string;
}
