import { useState } from "react";
import { useAppStore } from "../store/useAppStore";

/**
 * Компонент формы для инициализации новых задач (квестов).
 * Обеспечивает пользовательский интерфейс для ввода названия, описания и стоимости задачи.
 * Осуществляет валидацию введенных данных и их последующую передачу в метод глобального хранилища.
 *
 * @returns {JSX.Element} Форма создания задачи.
 */

export const TaskForm = () => {
  const addTask = useAppStore((state) => state.addTask);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [points, setPoints] = useState<number>(10);

  const [assigneeId] = useState("child-1");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || points <= 0) {
      alert("Пожалуйста, введите название квеста и укажите награду больше 0.");
      return;
    }

    addTask(title, description, points, assigneeId);

    setTitle("");
    setDescription("");
    setPoints(10);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        marginBottom: "20px",
        padding: "15px",
        border: "1px solid #eee",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h3>Добавить новый квест</h3>

      <input
        type="text"
        placeholder="Название квеста (например: Убрать в комнате)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Подробное описание задачи"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{
          resize: "vertical",
          minHeight: "80px",
          padding: "8px",
          fontFamily: "inherit",
        }}
      />

      <label>
        Награда (баллы):{" "}
        <input
          type="text"
          inputMode="numeric"
          value={points}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "");

            if (val === "") {
              setPoints(0);
            } else {
              setPoints(parseInt(val, 10));
            }
          }}
        />
      </label>

      <button type="submit">Создать квест</button>
    </form>
  );
};
