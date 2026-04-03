import { useState, useEffect } from "react"
import { getRequirements } from "../services/requirements"
import RequirementModal from "../components/RequirementModal"

function formatDate(dateStr) {
  if (!dateStr) return "—"
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export default function Requirements() {

    const [selectedRequirement, setSelectedRequirement] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [requirements, setRequirements] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchRequirements = () => {
        getRequirements().then((data) => {
            setRequirements(data)
            setLoading(false)
        })
    }

    const toPascalCase = (str) => 
        str.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())

    useEffect(() => {
        fetchRequirements()
    }, [])

    const statusColors = {
        OPEN: "bg-emerald-100 text-emerald-700",
        CLOSED: "bg-blue-100 text-blue-700",
        LOST: "bg-red-100 text-red-700",
        "ON HOLD": "bg-amber-100 text-amber-700",
    }

    const columns = [
        { label: "Req ID", key: "requirement_id" },
        { label: "Client", key: "client" },
        { label: "Skills Needed", key: "skills_needed" },
        { label: "Location", key: "location" },
        { label: "Positions", key: "positions" },
        { label: "Opened Date", key: "opened_date" },
        { label: "Status", key: "status" },
    ]

    if (loading) return <p className="p-6 text-slate-500">Loading...</p>

    return (
        <div className="p-6">
            <div className="mb-6 flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Requirements</h1>
                <p className="text-sm text-slate-500">{requirements.length} total requirements</p>
            </div>
            <button
                className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
                onClick={() => {
                setSelectedRequirement(null)
                setIsModalOpen(true)
                }}
            >
                + Add Requirement
            </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-sm">
                <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                    {columns.map((col) => (
                    <th key={col.key} className="px-4 py-3 text-left font-semibold text-slate-600">
                        {col.label}
                    </th>
                    ))}
                    <th className="px-4 py-3 text-left font-semibold text-slate-600">Actions</th>
                </tr>
                </thead>
                <tbody>
                {requirements.map((req, index) => (
                    <tr
                    key={req.id}
                    className={`border-b border-slate-100 transition-colors hover:bg-slate-50 ${
                        index % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                    }`}
                    >
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">{req.requirement_id}</td>
                    <td className="px-4 py-3 font-medium text-slate-800">{req.client}</td>
                    <td className="px-4 py-3 text-slate-600">
                        <div className="flex flex-wrap gap-1">
                        {req.skills_needed?.split(",").map((skill) => (
                            <span key={skill} className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">
                            {skill.trim()}
                            </span>
                        ))}
                        </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{req.location}</td>
                    <td className="px-4 py-3 text-slate-600">{req.positions}</td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(req.opened_date)}</td>
                    <td className="px-4 py-3">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[req.status] ?? "bg-slate-100 text-slate-600"}`}>
                        {req.status}
                        </span>
                    </td>
                    <td className="px-4 py-3">
                        <button
                        className="rounded px-2.5 mx-0.5 py-1 text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-100 transition-colors"
                        onClick={() => {
                            setSelectedRequirement(req)
                            setIsModalOpen(true)
                        }}
                        >
                        Edit
                        </button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
            <RequirementModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                requirement={selectedRequirement}
                onSuccess={fetchRequirements}
            />
        </div>
    )
}