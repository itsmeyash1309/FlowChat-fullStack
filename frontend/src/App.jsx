import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import assets from "./assets/Myassets";
import FadeIn from "./components/FadeIn";
import {Toaster} from "react-hot-toast"
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

const App = () => {
  const {authUser} = useContext(AuthContext);
  return (
    <FadeIn>
      <div className="h-screen w-full bg-[url(./assets/bg-test-2.avif)] bg-contain">

      <Toaster />
        <Routes>
          <Route path="/" element={ authUser? <HomePage /> : <Navigate to="/login" />} />
          <Route path="/login" element={ !authUser ?<LoginPage /> : <Navigate to="/"/>} />
          <Route path="/register" element={!authUser? <RegisterPage />: <Navigate to="/" />} />
        </Routes>
      </div>
    </FadeIn>
  );
};

export default App;
