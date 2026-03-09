import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type { User, Task, Reward } from "../types";

/**
 * Интерфейс системного уведомления.
 * @property {string} id - Уникальный идентификатор уведомления.
 * @property {string} message - Текстовое содержимое уведомления.
 */
interface Notification {
  id: string;
  message: string;
}

/**
 * Интерфейс глобального состояния приложения.
 * Описывает структуру данных и доступные методы для мутации состояния.
 */
interface AppState {
  activeUserId: string;
  setActiveUser: (id: string) => void;
  users: User[];
  tasks: Task[];
  rewards: Reward[];
  notifications: Notification[];

  /** Создает новую задачу и назначает ее пользователю. */
  addTask: (
    title: string,
    description: string,
    points: number,
    assigneeId: string,
  ) => void;
  /** Переводит задачу в статус ожидания проверки родителем. */
  sendForReview: (taskId: string) => void;
  /** Подтверждает выполнение задачи, переводит в статус завершенной и начисляет баллы. */
  approveTask: (taskId: string) => void;
  /** Выполняет безвозвратное удаление задачи из системы. */
  deleteTask: (taskId: string) => void;

  /** Обрабатывает транзакцию покупки награды: списывает баллы и генерирует уведомление. */
  purchaseReward: (rewardId: string, childId: string) => void;
  /** Добавляет новую позицию (награду) в глобальный ассортимент магазина. */
  addReward: (title: string, cost: number) => void;
  /** Удаляет уведомление из массива после его прочтения. */
  dismissNotification: (id: string) => void;
}

/**
 * Глобальное хранилище состояния приложения (Zustand).
 * Централизованно управляет сущностями системы: пользователями, задачами,
 * ассортиментом магазина и уведомлениями. Предоставляет бизнес-логику
 * для мутации состояния.
 * Интегрировано с middleware `persist` для автоматической синхронизации
 * состояния с `localStorage` браузера.
 */
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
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

      dismissNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),
    }),
    {
      name: "family-quest-storage",
    },
  ),
);
