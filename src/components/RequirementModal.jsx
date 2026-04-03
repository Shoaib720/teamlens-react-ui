import { useEffect, useState } from "react"
import { addRequirement, updateRequirement } from "../services/requirements"

export default function RequirementModal({isOpen, onClose, onSuccess, requirement}) {

    const [formData, setFormData] = useState({})

    useEffect(() => {
      setFormData(requirement ?? {})
    }, [requirement])

    const onSubmit = async () => {
      if (requirement) {
        await updateRequirement(requirement.id, formData)
      } else {
        await addRequirement(formData)
      }
      onSuccess()
      onClose()
    }

    if (!isOpen) return null

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800">
              {requirement ? "Edit Requirement" : "Add Requirement"}
            </h2>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 text-2xl leading-none"
            >
              &times;
            </button>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-3 gap-4">

            {/* Requirement ID */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-600">Requirement ID</label>
              <input
                disabled={!!requirement}
                value={formData?.requirement_id ?? ""}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:bg-slate-100 disabled:text-slate-400"
                onChange={e => setFormData({...formData, requirement_id: e.target.value})}
              />
            </div>

            {/* Client */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-600">Client</label>
              <input
                value={formData?.client ?? ""}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, client: e.target.value})}
              />
            </div>

            {/* Role */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-600">Role</label>
              <input
                value={formData?.role ?? ""}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, role: e.target.value})}
              />
            </div>

            {/* Skills Needed - full width */}
            <div className="flex flex-col gap-1 col-span-3">
              <label className="text-sm font-medium text-slate-600">Skills Needed</label>
              <input
                value={formData?.skills_needed ?? ""}
                placeholder="e.g. Azure, Kubernetes, Terraform"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, skills_needed: e.target.value})}
              />
            </div>

            {/* Experience Range */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-600">Experience Range</label>
              <input
                value={formData?.experience_range ?? ""}
                placeholder="e.g. 3-5"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, experience_range: e.target.value})}
              />
            </div>

            {/* Positions */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-600">Positions</label>
              <input
                type="number"
                min="1"
                value={formData?.positions ?? 1}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, positions: parseInt(e.target.value)})}
              />
            </div>

            {/* Location */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-600">Location</label>
              <input
                value={formData?.location ?? "REMOTE"}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
            </div>

            {/* Opened Date */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-600">Opened Date</label>
              <input
                type="date"
                value={formData?.opened_date ?? ""}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, opened_date: e.target.value})}
              />
            </div>

            {/* Status */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-600">Status</label>
              <select
                value={formData?.status ?? "OPEN"}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, status: e.target.value})}
              >
                <option value="OPEN">Open</option>
                <option value="CLOSED">Closed</option>
                <option value="LOST">Lost</option>
                <option value="ON HOLD">On Hold</option>
                <option value="VOID">Void</option>
              </select>
            </div>

            {/* Lost Reason - only relevant when status is LOST */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-600">Lost Reason</label>
              <input
                value={formData?.lost_reason ?? ""}
                placeholder="e.g. Better candidate elsewhere"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, lost_reason: e.target.value})}
              />
            </div>

            {/* Remarks - full width */}
            <div className="flex flex-col gap-1 col-span-3">
              <label className="text-sm font-medium text-slate-600">Remarks</label>
              <input
                value={formData?.remarks ?? ""}
                placeholder="Any additional notes"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
                onChange={e => setFormData({...formData, remarks: e.target.value})}
              />
            </div>

          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onSubmit}
              className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
            >
              {requirement ? "Update" : "Add Requirement"}
            </button>
          </div>

        </div>
      </div>
    )
}