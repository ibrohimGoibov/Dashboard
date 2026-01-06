import { useState } from "react"
import { Navigate } from "react-router-dom"
import useBearStore from "../store/store"

const Login = () => {
  const login = useBearStore((state:any) => state.login)
  const isLoggedIn = useBearStore((state:any) => state.isLoggedIn)
  const [name, setName] = useState("")
console.log("3");
  if (isLoggedIn) {
    return <Navigate to="/dash" replace />
  }

  const handleLogin = async () => {
    await login(name)
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-[420px] p-8 rounded-2xl shadow-lg flex flex-col gap-6">
        <h2 className="text-2xl font-semibold text-center">
          Agent Login
        </h2>

        <input
          type="text"
          placeholder="Agent name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleLogin}
          className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
        >
          Login
        </button>
      </div>
    </div>
  )
}

export default Login
