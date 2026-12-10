import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("memori-theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("memori-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  return (
    <Routes>

      <Route
        path="/"
        element={
          <Home
            theme={theme}
            toggleTheme={toggleTheme}
          />
        }
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/dashboard"
        element={
          <Dashboard theme={theme} toggleTheme={toggleTheme} />
        }
      />

      <Route
        path="/gallery"
        element={
          <Dashboard theme={theme} toggleTheme={toggleTheme} />
        }
      />

      <Route
        path="/favorites"
        element={
          <Dashboard theme={theme} toggleTheme={toggleTheme} />
        }
      />

      <Route
        path="/recent"
        element={
          <Dashboard theme={theme} toggleTheme={toggleTheme} />
        }
      />

      <Route
        path="/trash"
        element={
          <Dashboard theme={theme} toggleTheme={toggleTheme} />
        }
      />

    </Routes>
  );
}

export default App;