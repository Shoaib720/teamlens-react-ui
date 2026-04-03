import { useEffect, useState } from "react"
import { deleteMember, getMembers } from "../services/members"
import MemberModal from "../components/MemberModal"
import DeleteConfirmationModal from "../components/DeleteConfirmationModal"

const statusColors = {
  Assigned: "bg-emerald-100 text-emerald-700",
  Bench: "bg-amber-100 text-amber-700",
  Training: "bg-blue-100 text-blue-700",
  Shadow: "bg-purple-100 text-purple-700",
  Inactive: "bg-red-100 text-red-700",
}

const toPascalCase = (str) => 
  str.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())

const columns = [
  { label: "Emp ID", key: "employee_id" },
  { label: "Name", key: "name" },
  { label: "Status", key: "status" },
  { label: "Skills", key: "skills" },
  { label: "Location", key: "location" },
  { label: "Work Mode", key: "work_mode" },
  { label: "Bench Since", key: "bench_since" },
  { label: "Committed Till", key: "committed_till" },
]

function formatDate(dateStr) {
  if (!dateStr) return "—"
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export default function Members() {

    const [members, setMembers] = useState([])
    const [loading, setLoading] = useState(true)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isDeleteConfirmationModalOpen, setIsDeleteConfirmationModalOpen] = useState(false)
    const [selectedMember, setSelectedMember] = useState(null)

    const fetchMembers = () => {
      getMembers().then((data) => {
        setMembers(data)
        setLoading(false)
      })
    }

    // useEffect(() => {
    //     getMembers()
    //     .then((data) => {
    //         console.log(data)
    //         setMembers(data)
    //         setLoading(false)
    //     })
    // }, [isModalOpen, isDeleteConfirmationModalOpen])

    useEffect(() => {
      fetchMembers()
    }, [])

    const onDeleteConfirmed = (id) => {
      deleteMember(id)
      .then((data) => {
        console.log(`Deleted member with id ${data.employee_id} successfully`);
      })
      setIsDeleteConfirmationModalOpen(false)
      fetchMembers()
    }

    if (loading) return <p className="p-6 text-slate-500">Loading...</p>

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Members</h1>
          <p className="text-sm text-slate-500">{members.length} total members</p>
        </div>
        <button
          className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          onClick={() => {
            setSelectedMember(null)
            setIsModalOpen(true)
          }}
        >
            + Add Member
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left font-semibold text-slate-600"
                >
                  {col.label}
                </th>
              ))}
              <th
                  className="px-4 py-3 text-left font-semibold text-slate-600"
                >
                  Actions
                </th>
            </tr>
          </thead>
          <tbody>
            {members.map((member, index) => (
              <tr
                key={member.id}
                className={`border-b border-slate-100 transition-colors hover:bg-slate-50 ${
                  index % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                }`}
              >
                <td className="px-4 py-3 font-mono text-xs text-slate-500">
                  {member.employee_id}
                </td>
                <td className="px-4 py-3 font-medium text-slate-800">
                  {member.name}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      statusColors[toPascalCase(member.status)] ?? "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {toPascalCase(member.status)}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">
                  <div className="flex flex-wrap gap-1">
                    {member.skills?.split(",").map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600"
                      >
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600">{member.location ?? "—"}</td>
                <td className="px-4 py-3 capitalize text-slate-600">
                  {member.work_mode ?? "—"}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {formatDate(member.bench_since)}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {formatDate(member.committed_till)}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  <button
                    className="rounded px-2.5 mx-0.5 py-1 text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-100 transition-colors"
                    onClick={() => {
                      setSelectedMember(member)
                      setIsModalOpen(true)
                    }}
                  >
                    Edit
                  </button>
                  {/* <button
                    className="rounded px-2.5 mx-0.5 py-1 text-xs font-medium text-slate-600 border border-slate-200 hover:bg-red-800 hover:text-white transition-colors"
                    onClick={() => {
                      setSelectedMember(member)
                      setIsDeleteConfirmationModalOpen(true)
                    }}
                  >
                    Delete
                  </button> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* <MemberModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        member={selectedMember}
      /> */}
      <MemberModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        member={selectedMember}
        onSuccess={fetchMembers}
      />
      <DeleteConfirmationModal
        isOpen={isDeleteConfirmationModalOpen}
        onClose={() => setIsDeleteConfirmationModalOpen(false)}
        message={`Are you sure you want to delete the user ${selectedMember?.name} with ID ${selectedMember?.employee_id}?`}
        data={selectedMember}
        onConfirm={() => onDeleteConfirmed(selectedMember?.id)}
      />
    </div>
  )
}