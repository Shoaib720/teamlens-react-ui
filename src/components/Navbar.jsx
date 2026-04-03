import { Link, useNavigate } from "react-router";

export default function Navbar() {
    const navigate = useNavigate()
    const handleLogout = () => {
        localStorage.removeItem("isAuthenticated")
        navigate("/login")
    }
    return (
        <>
            <div className="flex justify-between bg-slate-700 p-2">
                <div>
                    <h1 className="text-white text-3xl">TeamLens</h1>
                </div>
                <div>
                    <Link to="/dashboard" className="text-white text-xl mx-2">Dashboard</Link>
                    <Link to="/members" className="text-white text-xl mx-2">Members</Link>
                    <Link to="/requirements" className="text-white text-xl mx-2">Requirements</Link>
                    <button
                        onClick={handleLogout}
                        className="rounded-lg border border-slate-500 px-3 py-1.5 text-sm text-white hover:bg-slate-600 transition-colors"
                    >
                        Logout
                    </button>
                </div>
            </div>
            
        </>
    )
}