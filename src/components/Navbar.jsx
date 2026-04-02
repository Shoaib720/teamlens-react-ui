import { Link } from "react-router";

export default function Navbar() {
    return (
        <>
            <div className="flex justify-between bg-slate-700 p-2">
                <div>
                    <h1 className="text-white text-3xl">TeamLens</h1>
                </div>
                <div>
                    <Link to="/members" className="text-white text-xl mx-2">Members</Link>
                    <Link to="/bench" className="text-white text-xl mx-2">Bench</Link>
                    <Link to="/requirements" className="text-white text-xl mx-2">Requirements</Link>
                </div>
            </div>
            
        </>
    )
}