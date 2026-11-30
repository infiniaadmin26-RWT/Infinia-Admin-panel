
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import Body from "./components/Body";
import InfiniaLogo from "./assets/InfiniaLogo.png";
import { API_BASE } from "./config";

import { AiOutlineMail } from "react-icons/ai";
import { TbLock } from "react-icons/tb";
import { IoLogInOutline } from "react-icons/io5";
import { MdVerifiedUser } from "react-icons/md";
import { FiSun, FiMoon } from "react-icons/fi";

export default function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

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
    const authenticated = localStorage.getItem("isAuthenticated");

    if (token && authenticated) {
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

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Login
  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${baseUrl}/login/verify`,
        credentials
      );

      const { token } = response.data;

      sessionStorage.setItem("token", token);
      tokenRef.current = token;

      localStorage.setItem("isAuthenticated", "true");

      toast.success("Logged in Successfully");

      setIsAuthenticated(true);
      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid Credentials"
      );
      console.error("Login failed:", error);
    }
  };

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    localStorage.removeItem("isAuthenticated");

    tokenRef.current = null;
    setIsAuthenticated(false);

    navigate("/");
  };

  // Loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#080f20]">
        <div className="h-12 w-12 rounded-full border-4 border-slate-600 border-t-orange-500 animate-spin" />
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
        <main className="relative min-h-screen overflow-hidden bg-[#f4f6fb] dark:bg-[#080f20] transition-colors duration-300">

          {/* Background decoration */}
          <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

          <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle theme"
            className="absolute top-6 right-6 z-20 rounded-full p-3 bg-white border border-slate-200 text-slate-700 shadow-md hover:scale-105 transition dark:bg-slate-800 dark:border-slate-700 dark:text-yellow-400"
          >
            {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>

          {/* Main Layout */}
          <div className="relative z-10 mx-auto grid min-h-screen max-w-[1350px] grid-cols-1 items-center gap-12 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">

            {/* LEFT SECTION */}
            <section className="flex flex-col items-center text-center lg:items-start lg:text-left">

              {/* Main Logo */}
              <div className="mb-8 w-full max-w-[370px]">
                <img
                  src={InfiniaLogo}
                  alt="Infinia Industries"
                  className="h-auto w-full object-contain"
                />
              </div>

              {/* Accent */}
              <div className="mb-7 flex h-1.5 w-24 overflow-hidden rounded-full">
                <div className="w-1/3 bg-orange-500" />
                <div className="flex-1 bg-[#263967] dark:bg-blue-500" />
              </div>

              {/* Welcome Heading */}
              <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                Welcome to
                <span className="text-orange-500"> Infinia</span>
                <br />
                Industries
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
                Access your admin portal to manage,
                monitor and control your platform
                with ease and security.
              </p>

              {/* Features */}
              <div className="mt-9 flex flex-wrap justify-center gap-6 lg:justify-start">

                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <MdVerifiedUser className="text-xl text-orange-500" />
                  Secure Login
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  Admin Access
                </div>

              </div>

              <p className="mt-16 text-xs text-slate-400 dark:text-slate-600">
                © {new Date().getFullYear()} Infinia Industries. All rights reserved.
              </p>

            </section>

            {/* RIGHT SECTION */}
            <section className="flex w-full justify-center lg:justify-end">

              <div className="w-full max-w-[470px] rounded-3xl border border-slate-200 bg-white px-6 py-10 shadow-[0_25px_70px_rgba(15,35,85,0.10)] transition-all duration-300 dark:border-slate-700 dark:bg-[#111b2e] dark:shadow-[0_25px_70px_rgba(0,0,0,0.35)] sm:px-10 sm:py-12">

                {/* Card Header */}
                <div className="flex flex-col items-center">

                  <img
                    src={InfiniaLogo}
                    alt="Infinia Logo"
                    className="mb-6 h-auto w-36 object-contain"
                  />

                  <h2 className="text-center text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    Welcome Back!
                  </h2>

                  <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">
                    Sign in to access your admin dashboard
                  </p>

                </div>

                {/* Login Form */}
                <form onSubmit={handleVerify} className="mt-10 space-y-6">

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Email Address
                    </label>

                    <div className="relative">
                      <AiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400" />

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={credentials.email}
                        onChange={handleChange}
                        required
                        autoComplete="username"
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-700 dark:bg-[#0b1428] dark:text-white dark:placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="password"
                        className="text-sm font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Password
                      </label>

                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        className="text-sm font-semibold text-orange-500 hover:text-orange-600"
                      >
                        Forgot password?
                      </a>
                    </div>

                    <div className="relative">
                      <TbLock className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400" />

                      <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={credentials.password}
                        onChange={handleChange}
                        required
                        autoComplete="current-password"
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-700 dark:bg-[#0b1428] dark:text-white dark:placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="group flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#172c61] via-[#263f83] to-[#172c61] font-semibold text-white shadow-lg shadow-blue-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
                  >
                    <IoLogInOutline className="text-xl transition-transform group-hover:translate-x-1" />
                    Sign In to Dashboard
                  </button>

                </form>

                {/* Secure Access */}
                <div className="mt-8">

                  <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                    <MdVerifiedUser className="text-lg text-blue-500" />
                    <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                  </div>

                  <p className="mt-3 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                    Your account is protected with secure authentication
                  </p>

                </div>

                {/* Footer */}
                <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-700">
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
