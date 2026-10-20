import React, { useState, useContext } from "react";
import assets from "../assets/Myassets";
import { AuthContext } from "../context/AuthContext";

const LoginPage = () => {
  const { login } = useContext(AuthContext);
  const [currState, setCurrState] = useState("Sign Up");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    const state = currState === "Sign Up" ? "signup" : "login";
    await login(state, {
      fullName: currState === "Sign Up" ? fullName : undefined,
      email,
      password,
    });
    setIsSubmitting(false);
  };

  return (
    <>
      <div className="flex backdrop-blur-xl min-h-screen w-full items-center justify-center p-4">
        <div className="flex flex-col md:flex-row items-center justify-center max-w-4xl w-full gap-8 bg-neutral-900/60 p-8 rounded-2xl border border-neutral-800 shadow-2xl">
          <div id="logo" className="flex flex-col items-center justify-center flex-1 text-center">
            <img src={assets.appLogo} alt="Prismora Logo" className="w-36 h-36 object-contain" />
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent mt-4 tracking-wide">
              Prismora
            </h1>
            <p className="text-gray-400 text-sm mt-2 max-w-xs">
              Real-time messaging, seamless connection.
            </p>
          </div>

          <div id="form" className="flex flex-1 justify-center w-full max-w-md">
            <form
              onSubmit={handleFormSubmit}
              className="bg-neutral-800/80 text-white border border-neutral-700/80 p-8 flex flex-col gap-4 rounded-xl shadow-lg w-full"
            >
              <h2 className="text-center text-2xl font-bold mb-2">{currState}</h2>

              {currState === "Sign Up" && (
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="full-name" className="text-xs font-semibold text-gray-300">
                    Full Name
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    className="outline-none border border-neutral-600 focus:border-blue-500 bg-neutral-900/70 text-white rounded-lg p-2.5 text-sm transition-colors"
                    placeholder="Enter your name"
                    required
                    onChange={(e) => setFullName(e.target.value)}
                    value={fullName}
                  />
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-gray-300">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="outline-none border border-neutral-600 focus:border-blue-500 bg-neutral-900/70 text-white rounded-lg p-2.5 text-sm transition-colors"
                  placeholder="name@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="password" className="text-xs font-semibold text-gray-300">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className="outline-none border border-neutral-600 focus:border-blue-500 bg-neutral-900/70 text-white rounded-lg p-2.5 text-sm transition-colors"
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold rounded-lg cursor-pointer transition-colors"
              >
                {isSubmitting ? "Processing..." : currState === "Sign Up" ? "Sign Up" : "Log In"}
              </button>

              <div className="text-center mt-2">
                {currState === "Sign Up" ? (
                  <p className="text-xs text-gray-400">
                    Already have an account?{" "}
                    <span
                      onClick={() => setCurrState("Login")}
                      className="text-blue-400 hover:underline cursor-pointer font-medium"
                    >
                      Log in
                    </span>
                  </p>
                ) : (
                  <p className="text-xs text-gray-400">
                    Don't have an account?{" "}
                    <span
                      onClick={() => setCurrState("Sign Up")}
                      className="text-blue-400 hover:underline cursor-pointer font-medium"
                    >
                      Sign Up
                    </span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;