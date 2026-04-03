import { useState } from "react"
import { useNavigate } from "react-router"

export default function Login() {
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = () => {
    if (password === import.meta.env.VITE_APP_PASSWORD) {
      localStorage.setItem("isAuthenticated", "true")
      navigate("/dashboard")
    } else {
      setError(true)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">TeamLens</h1>
          <p className="text-sm text-slate-500 mt-1">Sign in to continue</p>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-600">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => {
                setPassword(e.target.value)
                setError(false)
              }}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
            />
          </div>

          {error && (
            <p className="text-xs text-red-500">Incorrect password. Please try again.</p>
          )}

          <button
            onClick={handleSubmit}
            className="rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-900 transition-colors"
          >
            Sign In
          </button>
        </div>

      </div>
    </div>
  )
}