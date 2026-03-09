import type { Task } from "../types";
import { useAppStore } from "../store/useAppStore";

interface TaskItemProps {
  task: Task;
}

/**
 * Компонент отдельной задачи (квеста).
 * Визуализирует метаданные задачи (название, описание, стоимость) и предоставляет
 * контекстные элементы управления в зависимости от статуса жизненного цикла задачи
 * (open -> review -> completed) и прав доступа текущего пользователя.
 *
 * @param {TaskItemProps} props - Свойства компонента.
 * @param {Task} props.task - Объект данных задачи.
 * @returns {JSX.Element} Интерактивная карточка задачи.
 */
export const TaskItem = ({ task }: TaskItemProps) => {
  const activeUserId = useAppStore((state) => state.activeUserId);
  const activeUser = useAppStore((state) =>
    state.users.find((u) => u.id === activeUserId),
  );

  const sendForReview = useAppStore((state) => state.sendForReview);
  const approveTask = useAppStore((state) => state.approveTask);
  const deleteTask = useAppStore((state) => state.deleteTask);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px 0",
        borderRadius: "8px",
        backgroundColor: "#fff",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <h3 style={{ margin: "0 0 10px 0" }}>{task.title}</h3>
          <p style={{ margin: "0 0 10px 0" }}>{task.description}</p>
          <p style={{ margin: "0 0 15px 0" }}>
            <strong>Награда:</strong> {task.points} баллов
          </p>
        </div>

        {activeUser?.role === "parent" && (
          <button
            onClick={() => deleteTask(task.id)}
            style={{
              backgroundColor: "#f44336",
              padding: "5px 10px",
              fontSize: "0.9em",
            }}
          >
            Удалить
          </button>
        )}
      </div>

      <div>
        {task.status === "open" && activeUser?.role === "child" && (
          <button
            onClick={() => sendForReview(task.id)}
            style={{ backgroundColor: "#2196F3" }}
          >
            Отправить на проверку
          </button>
        )}

        {task.status === "open" && activeUser?.role === "parent" && (
          <span style={{ color: "#888" }}>⏳ Ожидает выполнения ребенком</span>
        )}

        {task.status === "review" && activeUser?.role === "child" && (
          <span style={{ color: "#ff9800", fontWeight: "bold" }}>
            👀 На проверке у родителя
          </span>
        )}

        {task.status === "review" && activeUser?.role === "parent" && (
          <button
            onClick={() => approveTask(task.id)}
            style={{ backgroundColor: "#4CAF50" }}
          >
            Подтвердить выполнение
          </button>
        )}

        {task.status === "completed" && (
          <span style={{ color: "green", fontWeight: "bold" }}>
            ✓ Выполнено и оплачено
          </span>
        )}
      </div>
    </div>
  );
};
