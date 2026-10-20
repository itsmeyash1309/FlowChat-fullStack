import React, { useContext } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import FadeIn from "./components/FadeIn";
import { Toaster } from "react-hot-toast";
import { AuthContext } from "./context/AuthContext";

const App = () => {
  const { authUser, isCheckingAuth } = useContext(AuthContext);

  if (isCheckingAuth) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-neutral-950">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <FadeIn>
      <div className="h-screen w-full bg-[url(./assets/bg-test-2.avif)] bg-cover bg-center overflow-hidden">
        <Toaster position="top-center" reverseOrder={false} />
        <Routes>
          <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" replace />} />
          <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" replace />} />
          <Route path="/register" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to={authUser ? "/" : "/login"} replace />} />
        </Routes>
      </div>
    </FadeIn>
  );
};

export default App;
