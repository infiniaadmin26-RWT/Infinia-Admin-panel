import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import Body from "./components/Body";
import InfiniaLogo from "../src/assets/InfiniaLogo.png";
import { API_BASE } from "./config";

import { AiOutlineMail } from "react-icons/ai";
import { TbLock } from "react-icons/tb";
import { IoLogInOutline } from "react-icons/io5";
import { MdVerifiedUser } from "react-icons/md";
import { FiSun, FiMoon } from "react-icons/fi";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const tokenRef = useRef(sessionStorage.getItem("token"));

  const navigate = useNavigate();
  const baseUrl = API_BASE;

  // Theme management
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Verify existing session
  useEffect(() => {
    const token = tokenRef.current;
    const isUserAuthenticated = localStorage.getItem("isAuthenticated");

    if (token && isUserAuthenticated) {
      axios
        .post(`${baseUrl}/login/verifyToken`, { token })
        .then((res) => {
          if (res.data.valid) {
            setIsAuthenticated(true);
          } else {
            sessionStorage.removeItem("token");
            localStorage.removeItem("isAuthenticated");
            tokenRef.current = null;
          }
        })
        .catch(() => {
          setIsAuthenticated(true);
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, [baseUrl]);

  // Input handling
  const handleChange = (event) => {
    const { name, value } = event.target;

    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Login API
  const handleVerify = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(`${baseUrl}/login/verify`, credentials);

      const { token } = response.data;

      sessionStorage.setItem("token", token);
      tokenRef.current = token;

      localStorage.setItem("isAuthenticated", true);

      toast.success("Logged in Successfully");

      setIsAuthenticated(true);
      navigate("/dashboard");
    } catch (error) {
      toast.error("Invalid Credentials");
      console.error("Login failed", error);
    }
  };

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    tokenRef.current = null;

    setIsAuthenticated(false);
    localStorage.removeItem("isAuthenticated");

    navigate("/");
  };

  // Loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#080f20]">
        <div className="w-12 h-12 border-4 border-slate-600 border-t-orange-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      {isAuthenticated ? (
        <Body
          onLogout={handleLogout}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      ) : (
        <main className="relative min-h-screen overflow-hidden bg-[#f5f7fc] dark:bg-[#080f20] transition-colors duration-300">
          {/* Background decorations */}
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-orange-400/10 blur-3xl pointer-events-none" />

          <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle theme"
            className="absolute top-6 right-6 z-20 p-3 rounded-full bg-white border border-slate-200 text-slate-700 shadow-md hover:scale-105 transition-all dark:bg-slate-800 dark:border-slate-700 dark:text-yellow-400"
          >
            {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>

          {/* Main Layout */}
          <div className="relative z-10 min-h-screen max-w-[1350px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16 px-6 sm:px-10 lg:px-16 py-20">
            {/* LEFT SECTION */}
            <section className="flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Brand Logo */}
              <div className="w-full max-w-[370px] mb-8">
                <img
                  src={InfiniaLogo}
                  alt="Infinia Industries"
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Accent line */}
              <div className="flex w-24 h-1.5 rounded-full overflow-hidden mb-7">
                <div className="w-1/3 bg-orange-500" />
                <div className="flex-1 bg-[#263967] dark:bg-blue-500" />
              </div>

              {/* Welcome heading */}
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white max-w-xl">
                Welcome to
                <span className="text-orange-500"> Infinia</span>
                <br />
                Industries
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                Access your admin portal to manage, monitor and control your
                platform with ease and security.
              </p>

              {/* Features */}
              <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <MdVerifiedUser className="text-orange-500 text-xl" />
                  Secure Login
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Admin Access
                </div>
              </div>

              <p className="mt-16 text-xs text-slate-400 dark:text-slate-600">
                © {new Date().getFullYear()} Infinia Industries. All rights
                reserved.
              </p>
            </section>

            {/* RIGHT SECTION - LOGIN CARD */}
            <section className="flex justify-center lg:justify-end w-full">
              <div className="w-full max-w-[470px] rounded-3xl border border-slate-200 bg-white/95 shadow-[0_25px_70px_rgba(15,35,85,0.10)] px-6 sm:px-10 py-10 sm:py-12 dark:bg-[#111b2e] dark:border-slate-700 dark:shadow-[0_25px_70px_rgba(0,0,0,0.35)] transition-all duration-300">
                {/* Card Logo */}
                <div className="flex flex-col items-center">
                  <img
                    src={InfiniaLogo}
                    alt="Infinia Logo"
                    className="w-36 h-auto object-contain mb-6"
                  />

                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white text-center">
                    Welcome Back!
                  </h2>

                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 text-center">
                    Sign in to access your admin dashboard
                  </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleVerify} className="mt-10 space-y-6">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-200"
                    >
                      Email Address
                    </label>

                    <div className="relative">
                      <AiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={credentials.email}
                        onChange={handleChange}
                        required
                        autoComplete="username"
                        className="w-full h-13 rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 outline-none transition-all focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:bg-[#0b1428] dark:border-slate-700 dark:text-white dark:placeholder:text-slate-500 py-3"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label
                        htmlFor="password"
                        className="text-sm font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Password
                      </label>

                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition"
                      >
                        Forgot password?
                      </a>
                    </div>

                    <div className="relative">
                      <TbLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />

                      <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={credentials.password}
                        onChange={handleChange}
                        required
                        autoComplete="current-password"
                        className="w-full h-13 rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 outline-none transition-all focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:bg-[#0b1428] dark:border-slate-700 dark:text-white dark:placeholder:text-slate-500 py-3"
                      />
                    </div>
                  </div>

                  {/* Sign In Button */}
                  <button
                    type="submit"
                    className="group relative w-full h-13 flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#172c61] via-[#263f83] to-[#172c61] text-white font-semibold shadow-lg shadow-blue-950/20 hover:shadow-xl hover:shadow-blue-950/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 py-2"
                  >
                    <IoLogInOutline className="text-xl group-hover:translate-x-1 transition-transform " />
                    Sign In to Dashboard
                  </button>
                </form>

                {/* Security Section */}
                <div className="mt-8">
                  <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />

                    <MdVerifiedUser className="text-blue-500 text-lg" />

                    <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                  </div>

                  <p className="mt-3 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                    Your account is protected with secure authentication
                  </p>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                  <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                    Powered by{" "}
                    <span className="font-bold text-orange-500">
                      Infinia Industries
                    </span>
                  </p>
                </div>
              </div>
            </section>
          </div>
        </main>
      )}
    </>
  );
}
