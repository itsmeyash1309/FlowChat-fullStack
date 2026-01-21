import React from "react";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import assets from "./assets/Myassets";
import FadeIn from "./components/FadeIn";

const App = () => {
  return (
    <FadeIn>
      <div className="h-screen w-full bg-[url(./assets/bg-test-2.avif)] bg-contain">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </div>
    </FadeIn>
  );
};

export default App;
