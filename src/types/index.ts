/**
 * Определяет доступные роли пользователей в системе.
 * "parent" - имеет права на создание задач, проверку и добавление наград.
 * "child" - может брать задачи в работу, отправлять на проверку и покупать награды.
 */
export type Role = "parent" | "child";

/**
 * Модель данных пользователя приложения.
 *
 * @property {string} id - Уникальный идентификатор пользователя.
 * @property {string} name - Отображаемое имя пользователя.
 * @property {Role} role - Уровень доступа в системе (родитель или ребенок).
 * @property {number} balance - Текущий счет (количество заработанных баллов).
 */
export interface User {
  id: string;
  name: string;
  role: Role;
  balance: number;
}

/**
 * Жизненный цикл (статус) задачи.
 * "open" - доступна для выполнения.
 * "review" - ожидает подтверждения от родителя.
 * "completed" - выполнена, баллы начислены.
 */
export type TaskStatus = "open" | "review" | "completed";

/**
 * Модель данных задачи (квеста).
 *
 * @property {string} id - Уникальный идентификатор задачи.
 * @property {string} title - Краткое название задачи.
 * @property {string} description - Подробное описание того, что нужно сделать.
 * @property {number} points - Вознаграждение за успешное выполнение.
 * @property {string} assigneeId - ID пользователя (ребенка), которому назначена задача.
 * @property {TaskStatus} status - Текущий статус выполнения.
 * @property {string} createdAt - Дата и время создания задачи (в формате ISO).
 */

export interface Task {
  id: string;
  title: string;
  description: string;
  points: number;
  assigneeId: string;
  status: TaskStatus;
  createdAt: string;
}

/**
 * Модель данных награды в магазине.
 *
 * @property {string} id - Уникальный идентификатор награды.
 * @property {string} title - Название товара/награды.
 * @property {number} cost - Стоимость в баллах.
 * @property {string} [icon] - Опциональная иконка или эмодзи для визуализации.
 */

export interface Reward {
  id: string;
  title: string;
  cost: number;
  icon?: string;
}
