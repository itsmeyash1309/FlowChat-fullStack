import React, { useState } from 'react'
import assets from '../assets/Myassets';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useEffect } from 'react';

const LoginPage = () => {
    const {login,authUser} = useContext(AuthContext);
    const [currState, setCurrState] = useState("Sign Up");
    const [fullName, setFullName] = useState("");
    const[email, setEmail] =useState("");
    const [password, setPassword] = useState("");

    useEffect(()=>{
      if (authUser) {
        return <Navigate to="/" />;
      }
    },[authUser])

    const handleFormSubmit = (e)=>{
      e.preventDefault();
      let state = "login"
      if(currState==="Sign Up") state = "signUp";
      login(state ,{fullName, email, password});
    }
  return (
    <>
      <div className="flex backdrop-blur-xl min-h-screen w-full transition-opacity duration-2000 ease-out">
        <div id="logo" className="flex-1 justify-center items-center h-screen">
          <div className="flex justify-center items-center">
            <img src={assets.appLogo} />
          </div>
        </div>

        <div id="form" className=" flex flex-1 justify-center items-center">
          <form className="border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg w-[60%] ">
            <h2 className="text-center text-xl font-bold">{currState}</h2>

            {currState === "Sign Up" && (
              <>
                <label htmlFor="Full-name">Full Name</label>
                <input
                  id="Full-name"
                  className="outline-none border-gray-500 border rounded-md p-1"
                  placeholder="Enter your name"
                  required
                  onChange={(e) => setFullName(e.target.value)}
                  value={fullName}
                />
              </>
            )}
            <label htmlFor="email">Email</label>
            <input
              id="email"
              className="outline-none border-gray-500 border rounded-md p-1"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="outline-none border-gray-500 border rounded-md p-1"
              placeholder="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="py-3 bg-linear-to-r from-blue-500 to-blue-700 rounded-md cursor-pointer" onClick={handleFormSubmit}>
              {currState === "Sign Up" ? "Sign Up" : "Login"}
            </button>

            {currState === "Sign Up" ? (
              <p className="text-sm">
                Already have an account?{" "}
                <span
                  onClick={() => setCurrState("Login")}
                  id="text-blue"
                  className="cursor-pointer"
                >
                  Log in
                </span>{" "}
                to your existing account
              </p>
            ) : (
              <p className="text-sm">
                Don't have an account?{" "}
                <span
                  onClick={() => setCurrState("Sign Up")}
                  id="text-blue"
                  className="cursor-pointer"
                >
                  Sign Up
                </span>
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

export default LoginPage