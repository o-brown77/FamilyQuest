import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import type { User, Task, Reward } from "../types";

interface Notification {
  id: string;
  message: string;
}

interface AppState {
  activeUserId: string;
  setActiveUser: (id: string) => void;
  users: User[];
  tasks: Task[];
  rewards: Reward[];
  notifications: Notification[]; // Массив уведомлений для родителя

  addTask: (
    title: string,
    description: string,
    points: number,
    assigneeId: string,
  ) => void;
  sendForReview: (taskId: string) => void;
  approveTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void; // Метод удаления задачи

  purchaseReward: (rewardId: string, childId: string) => void;
  addReward: (title: string, cost: number) => void;
  dismissNotification: (id: string) => void; // Метод скрытия уведомления
}

export const useAppStore = create<AppState>((set) => ({
  activeUserId: "parent-1",
  setActiveUser: (id) => set({ activeUserId: id }),

  users: [
    { id: "parent-1", name: "Родитель", role: "parent", balance: 0 },
    { id: "child-1", name: "Ребенок", role: "child", balance: 0 },
  ],
  tasks: [],
  rewards: [
    { id: "reward-1", title: "30 минут видеоигр", cost: 50 },
    { id: "reward-2", title: "Новая книга", cost: 150 },
  ],
  notifications: [],

  addTask: (title, description, points, assigneeId) =>
    set((state) => {
      const newTask: Task = {
        id: uuidv4(),
        title,
        description,
        points,
        assigneeId,
        status: "open",
        createdAt: new Date().toISOString(),
      };
      return { tasks: [...state.tasks, newTask] };
    }),

  sendForReview: (taskId) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId ? { ...t, status: "review" } : t,
      ),
    })),

  approveTask: (taskId) =>
    set((state) => {
      const task = state.tasks.find((t) => t.id === taskId);
      if (!task || task.status === "completed") return state;

      return {
        tasks: state.tasks.map((t) =>
          t.id === taskId ? { ...t, status: "completed" } : t,
        ),
        users: state.users.map((u) =>
          u.id === task.assigneeId
            ? { ...u, balance: u.balance + task.points }
            : u,
        ),
      };
    }),

  // Логика удаления задачи из массива
  deleteTask: (taskId) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== taskId),
    })),

  purchaseReward: (rewardId, childId) =>
    set((state) => {
      const reward = state.rewards.find((r) => r.id === rewardId);
      const child = state.users.find((u) => u.id === childId);

      if (!reward || !child || child.balance < reward.cost) return state;

      const newNotification: Notification = {
        id: uuidv4(),
        message: `Ребенок приобрел награду: "${reward.title}" за ${reward.cost} баллов.`,
      };

      return {
        users: state.users.map((u) =>
          u.id === childId ? { ...u, balance: u.balance - reward.cost } : u,
        ),
        // Добавляем новое уведомление в начало списка
        notifications: [newNotification, ...state.notifications],
      };
    }),

  addReward: (title, cost) =>
    set((state) => {
      const newReward: Reward = {
        id: uuidv4(),
        title,
        cost,
      };
      return { rewards: [...state.rewards, newReward] };
    }),

  // Удаление уведомления после прочтения
  dismissNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));
