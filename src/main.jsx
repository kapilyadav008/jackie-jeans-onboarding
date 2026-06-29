import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

import App from "./App";

import { QuizProvider } from "./context/QuizContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QuizProvider>
      <App />
    </QuizProvider>
  </React.StrictMode>
);