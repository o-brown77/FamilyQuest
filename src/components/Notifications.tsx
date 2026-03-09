import { useAppStore } from "../store/useAppStore";

/**
 * Компонент панели системных уведомлений.
 * Отвечает за вывод системных логов и событий (например, приобретение наград).
 * Рендеринг компонента разрешен исключительно для профилей с ролью "parent".
 * Поддерживает функциональность локального удаления (сокрытия) прочитанных уведомлений.
 *
 * @returns {JSX.Element | null} Блок уведомлений или `null` при их отсутствии/несоответствии прав доступа.
 */
export const Notifications = () => {
  const notifications = useAppStore((state) => state.notifications);
  const activeUserId = useAppStore((state) => state.activeUserId);
  const activeUser = useAppStore((state) =>
    state.users.find((u) => u.id === activeUserId),
  );
  const dismissNotification = useAppStore((state) => state.dismissNotification);

  if (activeUser?.role !== "parent" || notifications.length === 0) return null;

  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: "#fff3cd",
        border: "1px solid #ffeeba",
        borderRadius: "8px",
        marginBottom: "20px",
      }}
    >
      <h3 style={{ margin: "0 0 10px 0", color: "#856404" }}>🔔 Уведомления</h3>
      {notifications.map((n) => (
        <div
          key={n.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#fff",
            padding: "10px",
            borderRadius: "6px",
            marginBottom: "10px",
            border: "1px solid #e2e8f0",
          }}
        >
          <span style={{ color: "#333" }}>{n.message}</span>
          <button
            onClick={() => dismissNotification(n.id)}
            style={{
              padding: "5px 15px",
              fontSize: "0.9em",
              backgroundColor: "#ffc107",
              color: "#000",
            }}
          >
            Ок
          </button>
        </div>
      ))}
    </div>
  );
};
