// Import React core library
import React from "react";

// Import ReactDOM for rendering the app
import ReactDOM from "react-dom/client";

// Import root App component
import App from "./App";

// Import global styles (Tailwind)
import "./index.css";

/**
 * React 18 root rendering
 * StrictMode helps catch errors in development
 */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
