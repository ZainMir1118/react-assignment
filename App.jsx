import { Routes, Route, Navigate } from "react-router-dom"

import Dashboard from "./components/Dashboard"
import Login from "./components/Login"
import Register from "./components/Register"

function App() {
  return (
    <Routes>

      {/* Default page → Dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

    </Routes>
  )
}

export default App