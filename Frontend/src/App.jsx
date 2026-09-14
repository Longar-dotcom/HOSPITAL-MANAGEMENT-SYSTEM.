import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./Auth/Login";
import Register from "./Auth/Register";
import TestDashboard from "./pages/TestDashboard";
import "./App.css"; // You can keep your existing CSS file

function App() {
  return (
    <Router>
      <Routes>
        {/* Add the missing route */}
        <Route path="/otp-verification" element={<OtpVerificationPage />} />

        {/* Optional: Add a catch-all route to handle 404s */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {/* Default route redirects to Login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected/Test Page Route */}
      <Route path="/dashboard" element={<TestDashboard />} />
    </Router>
  );
}

export default App;
