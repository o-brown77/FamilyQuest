import { useAppStore } from "../store/useAppStore";

// Компонент для отображения профиля пользователя и его текущего баланса баллов.
// Извлекает данные конкретного пользователя из глобального хранилища и рендерит их.
export const UserProfile = () => {
  // Получаем массив всех пользователей из глобального состояния Zustand.
  const users = useAppStore((state) => state.users);

  // Поиск объекта конкретного ребенка по уникальному идентификатору.
  // В рамках MVP идентификатор захардкожен ("child-1").
  const child = users.find((u) => u.id === "child-1");

  // Защита от ошибок рендеринга: если пользователь не найден, компонент ничего не отрисовывает.
  if (!child) return null;

  return (
    <div
      style={{
        padding: "15px",
        border: "2px solid #4CAF50",
        borderRadius: "8px",
        marginBottom: "20px",
        backgroundColor: "#e8f5e9",
      }}
    >
      <h2>Профиль: {child.name} 🧑‍🎓</h2>
      <p style={{ fontSize: "1.2em", margin: 0 }}>
        Текущий баланс: <strong>{child.balance} баллов</strong> 💎
      </p>
    </div>
  );
};
