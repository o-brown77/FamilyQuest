import "./App.css";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { UserProfile } from "./components/UserProfile";
import { RewardStore } from "./components/RewardStore";
import { Notifications } from "./components/Notifications";
import { useAppStore } from "./store/useAppStore";

/**
 * Корневой компонент приложения FamilyQuest.
 * Отвечает за общую компоновку интерфейса и симуляцию маршрутизации на основе ролей (переключение профилей).
 * Объединяет в себе профиль пользователя, уведомления, форму создания задач, список квестов и магазин наград.
 *
 * @returns {JSX.Element} Главный контейнер приложения.
 */
function App() {
  const activeUserId = useAppStore((state) => state.activeUserId);
  const setActiveUser = useAppStore((state) => state.setActiveUser);
  const activeUser = useAppStore((state) =>
    state.users.find((u) => u.id === activeUserId),
  );

  return (
    <div className="app-container">
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          padding: "15px",
          background: "#e2e8f0",
          borderRadius: "8px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <span style={{ fontWeight: "bold", color: "#334155" }}>
          Симулятор профиля:
        </span>
        <button
          onClick={() => setActiveUser("parent-1")}
          style={{
            backgroundColor:
              activeUserId === "parent-1" ? "#3b82f6" : "#94a3b8",
          }}
        >
          👨‍👩‍👧 Родитель
        </button>
        <button
          onClick={() => setActiveUser("child-1")}
          style={{
            backgroundColor: activeUserId === "child-1" ? "#10b981" : "#94a3b8",
          }}
        >
          🎮 Ребенок
        </button>
      </div>

      <h1 style={{ textAlign: "center" }}>FamilyQuest 🏰</h1>

      <UserProfile />

      <Notifications />

      {activeUser?.role === "parent" && <TaskForm />}

      <TaskList />

      <RewardStore />
    </div>
  );
}

export default App;
