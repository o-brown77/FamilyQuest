import { useAppStore } from "../store/useAppStore";
import { TaskItem } from "./TaskItem";

/**
 * Компонент для рендеринга списка доступных задач.
 * Подключается к глобальному состоянию для получения актуального массива квестов.
 * При отсутствии задач выводит информационное сообщение, в противном случае
 * делегирует рендеринг каждой отдельной задачи дочернему компоненту `TaskItem`.
 *
 * @returns {JSX.Element} Контейнер со списком задач или уведомлением о его пустоте.
 */
export const TaskList = () => {
  const tasks = useAppStore((state) => state.tasks);

  return (
    <div>
      <h2>Доступные квесты</h2>
      {tasks.length === 0 ? (
        <p>Список квестов пуст. Самое время добавить новые испытания!</p>
      ) : (
        tasks.map((task) => <TaskItem key={task.id} task={task} />)
      )}
    </div>
  );
};
