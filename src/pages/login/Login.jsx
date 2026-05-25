import React, { useState } from "react";
import assets from "../../assets/assets.js";
import { signin, signup } from "../../config/firebase.js";
function Login() {
  const [currentState, setCurrentState] = useState("login");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  async function submitHandler(e) {
    e.preventDefault();
    if (currentState === "login") {
      await signin(email, password);
      setEmail("");
      setPassword("");
    } else {
      await signup(userName, email, password);
      setCurrentState("login");
      setEmail("");
      setPassword("");
      setUserName("");
    }
  }
  return (
    <div className="min-h-screen bg-radial from-[#1e2030] via-[#0d0e15] to-[#040406] text-slate-100 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 p-6 select-none">
      <img 
        className="max-w-[160px] md:max-w-[220px] filter drop-shadow-[0_8px_32px_rgba(99,102,241,0.25)] animate-pulse" 
        src={assets.logo_big} 
        alt="chat logo" 
      />

      <form
        onSubmit={submitHandler}
        className="w-full max-w-[400px] bg-slate-950/45 backdrop-blur-2xl border border-white/5 rounded-3xl p-8 flex flex-col gap-5 shadow-[0_24px_70px_rgba(0,0,0,0.6)] animate-fade-in-up"
      >
        <h2 className="capitalize text-2xl font-bold bg-linear-to-r from-slate-100 via-indigo-200 to-indigo-100 bg-clip-text text-transparent mb-1">
          {currentState === "signup" ? "Create Account" : "Welcome Back"}
        </h2>

        {currentState === "signup" ? (
          <input
            className="w-full bg-slate-900/60 border border-white/5 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15 text-slate-100 p-3.5 rounded-2xl text-sm outline-none placeholder:text-slate-500 transition-all"
            type="text"
            placeholder="Username"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        ) : null}

        <input
          className="w-full bg-slate-900/60 border border-white/5 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15 text-slate-100 p-3.5 rounded-2xl text-sm outline-none placeholder:text-slate-500 transition-all"
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        
        <input
          className="w-full bg-slate-900/60 border border-white/5 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/15 text-slate-100 p-3.5 rounded-2xl text-sm outline-none placeholder:text-slate-500 transition-all"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
        <button
          className="w-full p-4 bg-indigo-600 hover:bg-indigo-500 hover:scale-[1.01] active:scale-[0.99] text-white font-semibold rounded-2xl cursor-pointer transition-all duration-200 shadow-[0_4px_24px_rgba(99,102,241,0.35)] mt-2"
          type="submit"
        >
          {currentState === "signup" ? "Sign Up" : "Login"}
        </button>

        <div className="login-term flex items-start gap-2.5 text-xs text-slate-400 mt-1 leading-normal">
          <input 
            className="accent-indigo-500 mt-0.5 rounded border-white/10 bg-slate-900/60 cursor-pointer" 
            type="checkbox" 
            id="terms"
          />
          <label htmlFor="terms" className="cursor-pointer select-none">
            Agree to the terms of use & privacy policy.
          </label>
        </div>

        <div className="text-xs text-slate-400 space-y-2 mt-2 pt-4 border-t border-white/5">
          {currentState === "login" ? (
            <p className="font-poppins">
              Create an account?{" "}
              <span
                onClick={() => {
                  setCurrentState("signup");
                }}
                className="cursor-pointer text-indigo-400 hover:text-indigo-300 font-medium transition-colors hover:underline"
              >
                Click Here
              </span>
            </p>
          ) : (
            <p className="font-poppins">
              Already have an account?{" "}
              <span
                onClick={() => {
                  setCurrentState("login");
                }}
                className="cursor-pointer text-indigo-400 hover:text-indigo-300 font-medium transition-colors hover:underline"
              >
                Click Here
              </span>
            </p>
          )}
          {currentState === "login" ? (
            <p className="font-poppins">
              Forgot your password?{" "}
              <span
                onClick={() => {
                  resetPassword(email);
                }}
                className="cursor-pointer text-indigo-400 hover:text-indigo-300 font-medium transition-colors hover:underline"
              >
                Reset Here
              </span>
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}

export default Login;
