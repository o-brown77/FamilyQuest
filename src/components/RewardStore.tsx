import { useState } from "react";
import { useAppStore } from "../store/useAppStore";

// Компонент для отображения магазина наград и формы их добавления.
// Осуществляет проверку роли пользователя для условного рендеринга элементов управления.
export const RewardStore = () => {
  const rewards = useAppStore((state) => state.rewards);
  const users = useAppStore((state) => state.users);
  const purchaseReward = useAppStore((state) => state.purchaseReward);
  const addReward = useAppStore((state) => state.addReward);
  const activeUserId = useAppStore((state) => state.activeUserId);

  // Идентификация текущего активного пользователя и данных ребенка.
  const activeUser = users.find((u) => u.id === activeUserId);
  const child = users.find((u) => u.id === "child-1");

  // Локальное состояние для управления полями ввода новой награды.
  const [newTitle, setNewTitle] = useState("");
  const [newCost, setNewCost] = useState<number>(50);

  // Обработчик события покупки награды.
  const handlePurchase = (rewardId: string, cost: number) => {
    if (!child || child.balance < cost) {
      alert("Недостаточно баллов для покупки этой награды.");
      return;
    }
    purchaseReward(rewardId, child.id);
    alert("Товар успешно приобретен.");
  };

  // Обработчик события отправки формы добавления товара.
  // Валидирует введенные данные перед вызовом метода хранилища.
  const handleAddReward = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || newCost <= 0) {
      alert("Пожалуйста, введите корректное название и стоимость больше 0.");
      return;
    }
    addReward(newTitle, newCost);
    setNewTitle("");
    setNewCost(50);
  };

  return (
    <div
      style={{
        marginTop: "30px",
        borderTop: "2px solid #ccc",
        paddingTop: "20px",
      }}
    >
      <h2>Магазин наград 🎁</h2>

      {/* Условный рендеринг: форма отображается только для профиля родителя */}
      {activeUser?.role === "parent" && (
        <form
          onSubmit={handleAddReward}
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
            padding: "15px",
            backgroundColor: "#f0f8ff",
            borderRadius: "8px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Название товара (например: Поход в кино)"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={{ flex: "1", minWidth: "200px" }}
          />
          <input
            type="text"
            inputMode="numeric"
            value={newCost}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, "");
              setNewCost(val === "" ? 0 : parseInt(val, 10));
            }}
            style={{ width: "120px" }}
          />
          <button type="submit" style={{ backgroundColor: "#4CAF50" }}>
            Добавить товар
          </button>
        </form>
      )}

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {rewards.map((reward) => (
          <div
            key={reward.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              backgroundColor: "#fff",
              flex: "1 1 calc(50% - 15px)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h3 style={{ margin: "0 0 10px 0" }}>{reward.title}</h3>
            <p style={{ margin: "0 0 15px 0" }}>
              <strong>Стоимость:</strong> {reward.cost} баллов
            </p>

            {/* Кнопка покупки отображается только для профиля ребенка */}
            {activeUser?.role === "child" && child && (
              <button
                onClick={() => handlePurchase(reward.id, reward.cost)}
                disabled={child.balance < reward.cost}
                style={{
                  backgroundColor:
                    child.balance >= reward.cost ? "#4CAF50" : "#ccc",
                  color: "#fff",
                  cursor:
                    child.balance >= reward.cost ? "pointer" : "not-allowed",
                  marginTop: "auto",
                }}
              >
                {child.balance >= reward.cost ? "Купить" : "Не хватает баллов"}
              </button>
            )}

            {/* Заглушка для родителя */}
            {activeUser?.role === "parent" && (
              <span
                style={{
                  color: "#888",
                  marginTop: "auto",
                  textAlign: "center",
                  padding: "10px",
                }}
              >
                Доступно для покупки ребенком
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
