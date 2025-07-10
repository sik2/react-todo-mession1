import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// 'root'라는 id를 가진 DOM 요소에 App을 렌더링
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
