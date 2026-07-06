// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css";          // optional, if you have styles
import App from "./App";       // your Counter App component

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);