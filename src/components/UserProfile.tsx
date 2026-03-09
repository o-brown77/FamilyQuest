import { useAppStore } from "../store/useAppStore";

/**
 * Компонент отображения профиля пользователя.
 * Извлекает данные целевого пользователя (ребенка) из глобального хранилища состояния
 * и визуализирует его текущий баланс баллов. В случае отсутствия данных пользователя
 * компонент прекращает рендеринг, предотвращая ошибки.
 *
 * @returns {JSX.Element | null} Карточка профиля пользователя или `null`, если данные не найдены.
 */
export const UserProfile = () => {
  const users = useAppStore((state) => state.users);

  const child = users.find((u) => u.id === "child-1");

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
