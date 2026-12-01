import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import Body from "./components/Body";
import { API_BASE } from "./config";

import { AiOutlineMail } from "react-icons/ai";
import { TbLock } from "react-icons/tb";
import { IoLogInOutline } from "react-icons/io5";
import { MdVerifiedUser } from "react-icons/md";
import { FiSun, FiMoon } from "react-icons/fi";

function App() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const tokenRef = useRef(sessionStorage.getItem("token"));
  const navigate = useNavigate();
  const baseUrl = API_BASE;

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

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  // Backend Login

  // Backend Login
  const handleVerify = async (event) => {
    event.preventDefault();

    try {
      console.log("login function call", `${baseUrl}/login/verify`);

      const response = await axios.post(`${baseUrl}/login/verify`, credentials);

      const { token } = response.data;

      console.log("Token received:", token);

      sessionStorage.setItem("token", token);
      tokenRef.current = token;

      localStorage.setItem("isAuthenticated", true);

      toast.success("Logged in Successfully");
      setIsAuthenticated(true);

      navigate("/dashboard");
    } catch (error) {
      toast.error("Invalid Credentials");
      console.log("Error ", error);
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

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isAuthenticated) {
    return (
      <Body
        onLogout={handleLogout}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-[#fffdfb] dark:bg-[#080f20] transition-colors duration-300">
      {/* Theme Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-[18px] right-[18px] z-50 rounded-full p-3
        bg-gray-200 text-gray-800 hover:bg-gray-300
        dark:bg-slate-800 dark:text-yellow-400 dark:hover:bg-slate-700
        transition-all duration-300"
        aria-label="Toggle theme"
      >
        {darkMode ? <FiSun size={22} /> : <FiMoon size={22} />}
      </button>

      {/* Main Layout */}
      <div
        className="mx-auto grid min-h-screen max-w-[1232px]
grid-cols-1 items-center gap-8 px-6 py-4
lg:h-screen lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_440px]
lg:gap-10 lg:px-0 lg:py-0 lg:overflow-hidden"
      >
        {/* LEFT SECTION */}
        <div
          className="flex w-full flex-col justify-center
        items-start lg:pr-4"
        >
          {/* Main Logo */}
          <img
            src="/InfiniaLogo.png"
            alt="INFINIA Logo"
            className="ml-0 mb-5 mt-4 w-[250px] h-auto
            object-contain sm:ml-[65px] sm:w-[290px] lg:mt-0"
          />

          {/* Orange and Blue Divider */}
          <div
            className="ml-0 flex h-[5px] w-[250px]
          overflow-hidden sm:ml-[65px] sm:w-[293px]"
          >
            <div className="w-1/4 bg-orange-500"></div>
            <div className="flex-1 bg-[#263967]"></div>
          </div>

          {/* Welcome Heading */}
          <h1
            className="mt-7 text-[38px] leading-[1.08]
          font-bold text-gray-900 dark:text-white
          sm:text-[44px] lg:text-[48px]"
          >
            Welcome to <span className="text-orange-500">Infinia</span>
            <br />
            Industries
          </h1>

          {/* Description */}
          <p
            className="mt-6 text-[18px] leading-[1.4]
          font-semibold text-gray-800 dark:text-white
          sm:text-[20px]"
          >
            Access your admin portal to manage
            <br />
            and monitor your platform.
          </p>
        </div>

        {/* RIGHT SECTION - LOGIN CARD */}
        <div
          className="w-full max-w-[440px] justify-self-center
        rounded-[23px] border border-slate-200
        bg-white px-7 py-8
        shadow-[0_12px_35px_rgba(15,35,85,0.13)]
        dark:border-slate-700 dark:bg-[#111827]
        dark:shadow-[0_15px_45px_rgba(0,0,0,0.4)]
        transition-colors duration-300
        lg:min-h-[664px] lg:px-[34px] lg:py-[26px]"
        >
          {/* Login Logo and Heading */}
          <div className="mx-auto w-full max-w-sm">
            <img
              src="/InfiniaLogo.png"
              alt="Infinia Logo"
              className="mx-auto h-[105px] w-auto object-contain"
            />

            <h2
              className="mt-4 text-center text-[25px]
            font-bold text-gray-900 dark:text-white"
            >
              Sign in to your account
            </h2>
          </div>

          {/* Login Form */}
          <div className="mx-auto mt-11 w-full max-w-sm">
            <form onSubmit={handleVerify} className="space-y-7">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium
                  text-gray-900 dark:text-slate-200"
                >
                  Email Address
                </label>

                <div className="relative mt-2">
                  <AiOutlineMail
                    className="absolute left-3 top-1/2
                    -translate-y-1/2 text-gray-500
                    dark:text-slate-400 text-lg"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={credentials.email}
                    onChange={handleChange}
                    required
                    className="block h-[47px] w-full rounded-lg
                    border border-gray-300 bg-[#e8f0fe]
                    py-2.5 pl-10 pr-3 text-gray-900
                    placeholder:text-gray-400 outline-none
                    focus:border-indigo-600
                    dark:border-slate-600 dark:bg-[#0b1428]
                    dark:text-white dark:placeholder:text-slate-500
                    dark:focus:border-blue-500 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium
                    text-gray-900 dark:text-slate-200"
                  >
                    Password
                  </label>

                  <a
                    href="#"
                    className="text-sm font-semibold
                    text-indigo-600 hover:text-indigo-500
                    dark:text-orange-400 dark:hover:text-orange-300"
                  >
                    Forgot password?
                  </a>
                </div>

                <div className="relative mt-2">
                  <TbLock
                    className="absolute left-3 top-1/2
                    -translate-y-1/2 text-gray-500
                    dark:text-slate-400 text-lg"
                  />

                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={credentials.password}
                    onChange={handleChange}
                    required
                    className="block h-[47px] w-full rounded-lg
                    border border-gray-300 bg-[#e8f0fe]
                    py-2.5 pl-10 pr-3 text-gray-900
                    placeholder:text-gray-400 outline-none
                    focus:border-indigo-600
                    dark:border-slate-600 dark:bg-[#0b1428]
                    dark:text-white dark:placeholder:text-slate-500
                    dark:focus:border-blue-500 transition"
                  />
                </div>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                className="relative h-[48px] w-full
                overflow-hidden rounded-xl
                bg-gradient-to-r from-[#071943]
                via-[#102c70] to-[#071943]
                text-sm font-semibold text-white
                shadow-lg hover:shadow-xl
                hover:brightness-110 active:scale-[0.98]
                transition-all"
              >
                <span
                  className="relative z-10 flex
                items-center justify-center gap-2"
                >
                  <IoLogInOutline className="text-lg" />
                  Sign in
                </span>

                <span
                  className="absolute -right-3 -top-5
                h-20 w-12 rotate-45 bg-orange-400/90"
                ></span>

                <span
                  className="absolute -right-1 -top-5
                h-20 w-5 rotate-45 bg-blue-500/70"
                ></span>
              </button>
            </form>

            {/* Secure Access */}
            <div className="mt-5 flex flex-col items-center">
              <div className="flex w-full items-center gap-2">
                <div
                  className="h-px flex-1 bg-slate-200
                dark:bg-slate-700"
                ></div>

                <MdVerifiedUser
                  className="text-sm text-[#10275e]
                  dark:text-blue-400"
                />

                <div
                  className="h-px flex-1 bg-slate-200
                dark:bg-slate-700"
                ></div>
              </div>

              <p
                className="mt-1 text-[11px] font-medium
              text-slate-500 dark:text-slate-400"
              >
                Secure access
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
