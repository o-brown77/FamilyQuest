import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

/**
 * Главная точка входа в приложение (Entry Point).
 * Инициализирует React-дерево и монтирует корневой компонент `App` в DOM-элемент браузера.
 * Использует `StrictMode` для подсветки потенциальных проблем в приложении на этапе разработки.
 */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
