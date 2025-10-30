// ...existing code...
import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Login() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [role, setRole] = useState<"user" | "admin">("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isLogin = mode === "login";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password || (!isLogin && !name)) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isLogin) {
      navigate(role === "admin" ? "/admin" : "/dashboard");
    } else {
      navigate("/welcome");
    }
  }

  return (
    <motion.div
      className="min-h-screen flex flex-col bg-gradient-to-br from-rose-100 to-pink-300 dark:from-purple-800 dark:via-pink-600 dark:to-rose-800"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* <header className="w-full px-6 py-4 flex justify-between items-center bg-white dark:bg-gray-900 shadow-md">
        <h1 className="text-xl font-bold text-emerald-700 dark:text-emerald-300">
          Login Portal
        </h1>
        <button
          className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm"
          onClick={() => navigate("/")}
        >
          Home
        </button>
      </header> */}
      <main className="flex-grow flex items-center justify-center p-6">
        <motion.div
          className="w-full max-w-md bg-white dark:bg-purple-700 shadow-xl rounded-2xl p-6 border border-pink-700 dark:border-pink-400"
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35 }}
        >
          <h1 className="text-2xl font-bold text-rose-300 dark:text-pink-500 mb-4 text-center">
            {isLogin ? "Welcome Back" : "Create an Account"}
          </h1>

          <div className="relative grid grid-cols-2 bg-lime-200/60 dark:bg-emerald-800/50 rounded-xl mb-4 overflow-hidden">
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-emerald-600"
              style={{ width: "50%" }}
              animate={{ x: isLogin ? "0%" : "100%" }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
            <button
              className={`py-2 font-medium z-10 ${
                isLogin
                  ? "text-white bg-pink-500"
                  : "text-rose-700 dark:text-rose-300"
              }`}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              className={`py-2 font-medium z-10 ${
                !isLogin
                  ? "text-white bg-pink-500"
                  : "text-rose-700 dark:text-rose-300"
              }`}
              onClick={() => setMode("signup")}
            >
              Sign Up
            </button>
          </div>

          <div className="flex justify-center gap-4 mb-4">
            <button
              className={`px-4 py-2 rounded-xl font-medium ${
                role === "user"
                  ? "bg-rose-600 text-white"
                  : "border border-fuchsia-950 text-fuchsia-700 dark:text-pink-300 dark:border-violet-600"
              }`}
              onClick={() => setRole("user")}
            >
              User
            </button>
            <button
              className={`px-4 py-2 rounded-xl font-medium ${
                role === "admin"
                  ? "bg-rose-600 text-white"
                  : "border border-fuchsia-950 text-fuchsia-700 dark:text-pink-300 dark:border-violet-600"
              }`}
              onClick={() => setRole("admin")}
            >
              Admin
            </button>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              {isLogin ? (
                <motion.form
                  key="login-form"
                  className="space-y-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                >
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="Email"
                    className="w-full border border-lime-300 dark:border-emerald-700 bg-white dark:bg-gray-800 text-black dark:text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Password"
                    className="w-full border border-lime-300 dark:border-emerald-700 bg-white dark:bg-gray-800 text-black dark:text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                  {error && <div className="text-sm text-red-600">{error}</div>}
                  <motion.button
                    type="submit"
                    className="w-full bg-rose-400 hover:bg-rose-600 dark:bg-rose-600 dark:hover:bg-rose-400 text-white py-2 rounded-xl shadow"
                    whileTap={{ scale: 0.98 }}
                    whileHover={{ y: -1 }}
                  >
                    Login as {role}
                  </motion.button>
                </motion.form>
              ) : (
                <motion.form
                  key="signup-form"
                  className="space-y-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                >
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="Full Name"
                    className="w-full border border-lime-300 dark:border-emerald-700 bg-white dark:bg-gray-800 text-black dark:text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="Email"
                    className="w-full border border-lime-300 dark:border-emerald-700 bg-white dark:bg-gray-800 text-black dark:text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Password"
                    className="w-full border border-rose-300 dark:border-violet-700 bg-white dark:bg-pink-800 text-black dark:text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                  {error && <div className="text-sm text-red-600">{error}</div>}
                  <motion.button
                    type="submit"
                    className="w-full bg-rose-500 hover:bg-rose-600 text-white py-2 rounded-xl shadow"
                    whileTap={{ scale: 0.98 }}
                    whileHover={{ y: -1 }}
                  >
                    Sign Up as {role}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </main>
    </motion.div>
  );
}
// ...existing code...