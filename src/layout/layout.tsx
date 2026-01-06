import { Link, Outlet, useLocation } from "react-router-dom"
import { ThemeContext } from "../context/dark"
import { useContext } from "react"
import { Switch } from "antd"

const Layout = () => {
  const { pathname } = useLocation()
  const { theme, toggleTheme } = useContext(ThemeContext)
console.log("5");
 
  const linkClass = (path: string) =>
    `px-4 py-2 rounded-lg transition ${
      pathname === path
        ? "bg-blue-600 text-white"
        : theme === "dark"
        ? "text-blue-200 hover:bg-blue-900/40"
        : "text-gray-600 hover:bg-gray-100"
    }`

  return (
    <div
      className={`min-h-screen transition-colors ${
        theme === "dark"
          ? "bg-gradient-to-br from-[#0a1020] to-[#020617] text-blue-100"
          : "bg-gray-50 text-gray-800"
      }`}
    >
      <header
        className={`border-b ${
          theme === "dark"
            ? "bg-[#020617]/80 border-blue-900 backdrop-blur"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
            <Link to={'/dash'}>
          <h1
            className={`text-xl font-semibold ${
                theme === "dark" ? "text-blue-400" : "text-gray-800"
            }`}
            >
            Agent Dashboard
          </h1>
              </Link>

          <nav className="flex gap-2 items-center">
            <Link to="/" className={linkClass("/")}>Login</Link>
            <Link to="/dash" className={linkClass("/dash")}>Dashboard</Link>
            <Switch
              checked={theme === "dark"}
              onChange={toggleTheme}
              checkedChildren="🌙"
              unCheckedChildren="☀️"
            />
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div
          className={`rounded-2xl p-8 transition-all ${
            theme === "dark"
              ? "bg-[#020617]/80 border border-blue-900 shadow-[0_0_30px_rgba(59,130,246,0.15)]"
              : "bg-white shadow-lg"
          }`}
        >
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Layout
