import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Tasks from "./pages/Tasks";

const App = () => {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/tasks"
          element={token ? <Tasks /> : <Navigate to="/login" replace />}
        />

        <Route
          path="*"
          element={<Navigate to={token ? "/tasks" : "/login"} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
