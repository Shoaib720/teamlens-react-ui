import { useEffect, useState } from "react"
import { addMember, updateMember } from "../services/members"

export default function MemberModal({isOpen, onClose, onSuccess, member}) {

    const [formData, setFormData] = useState({})

    useEffect(() => {
      setFormData(member ?? {})
    }, [member])

    const onSubmit = () => {
      if (member) {
        updateMember(member.id, formData)
        .then((data) => {
          console.log(`Updated member with id ${data.employee_id} successfully`);
        })
      }
      else {
        addMember(formData)
        .then((data) => {
          console.log(`Inserted member with id ${data.employee_id} successfully`);
        })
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
            {member ? "Edit Member" : "Add Member"}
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

          {/* Employee ID */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Employee ID</label>
            <input
              disabled={!!member}
              value={formData?.employee_id ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:bg-slate-100 disabled:text-slate-400"
              onChange={e => setFormData({...formData, employee_id: e.target.value})}
            />
          </div>

          {/* Name */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Name</label>
            <input
              value={formData?.name ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          {/* Gender */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Gender</label>
            <select
              value={formData?.gender ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, gender: e.target.value})}
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* DOB */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Date of Birth</label>
            <input
              type="date"
              value={formData?.dob ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, dob: e.target.value})}
            />
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Contact</label>
            <input
              value={formData?.contact ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, contact: e.target.value})}
            />
          </div>

          {/* Location */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Location</label>
            <input
              value={formData?.location ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, location: e.target.value})}
            />
          </div>

          {/* DOJ */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Date of Joining</label>
            <input
              type="date"
              value={formData?.doj ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, doj: e.target.value})}
            />
          </div>

          {/* Work Mode */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Work Mode</label>
            <select
              value={formData?.work_mode ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, work_mode: e.target.value})}
            >
              <option value="">Select</option>
              <option value="OFFICE">Office</option>
              <option value="WFH">WFH</option>
              <option value="HYBRID">Hybrid</option>
              <option value="ONSITE">Onsite</option>
            </select>
          </div>

          {/* Shift */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Shift</label>
            <select
              value={formData?.shift ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, shift: e.target.value})}
            >
              <option value="">Select</option>
              <option value="GENERAL">General</option>
              <option value="AFTERNOON">Afternoon</option>
              <option value="EVENING">Evening</option>
              <option value="NIGHT">Night</option>
            </select>
          </div>

          {/* Skills - full width */}
          <div className="flex flex-col gap-1 col-span-3">
            <label className="text-sm font-medium text-slate-600">Skills</label>
            <input
              value={formData?.skills ?? ""}
              placeholder="e.g. Azure, Kubernetes, Terraform"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, skills: e.target.value})}
            />
          </div>

          {/* Certifications - full width */}
          <div className="flex flex-col gap-1 col-span-3">
            <label className="text-sm font-medium text-slate-600">Certifications</label>
            <input
              value={formData?.certifications ?? ""}
              placeholder="e.g. AZ-104, CKA"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, certifications: e.target.value})}
            />
          </div>

          {/* Onsite Preferences */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Onsite Preference</label>
            <input
              value={formData?.onsite_preference ?? ""}
              placeholder="e.g. Mumbai, Bangalore"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, onsite_preference: e.target.value})}
            />
          </div>

          {/* Appraisal Month */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Appraisal Month</label>
            <select
              value={formData?.appraisal_month ?? ""}
              onChange={e => setFormData({...formData, appraisal_month: e.target.value})}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              <option value="">Select</option>
              <option value="JANUARY">January</option>
              <option value="FEBRUARY">February</option>
              <option value="MARCH">March</option>
              <option value="APRIL">April</option>
              <option value="MAY">May</option>
              <option value="JUNE">June</option>
              <option value="JULY">July</option>
              <option value="AUGUST">August</option>
              <option value="SEPTEMBER">September</option>
              <option value="OCTOBER">October</option>
              <option value="NOVEMBER">November</option>
              <option value="DECEMBER">December</option>
            </select>
          </div>

          {/* Committed Till */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Committed Till</label>
            <input
              type="date"
              value={formData?.committed_till ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, committed_till: e.target.value})}
            />
          </div>

          {/* Commitment Mode */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Commitment Mode</label>
            <select
              value={formData?.commitment_mode ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, commitment_mode: e.target.value})}
            >
              <option value="BOND">Bond</option>
              <option value="PLI">PLI</option>
            </select>
          </div>

          {/* Status */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Status</label>
            <select
              value={formData?.status ?? "Bench"}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, status: e.target.value})}
            >
              <option value="BENCH">Bench</option>
              <option value="ASSIGNED">Assigned</option>
              <option value="TRAINING">Training</option>
              <option value="SHADOW">Shadow</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>

          {/* Bench Since */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Bench Since</label>
            <input
              type="date"
              disabled={!member}
              value={formData?.bench_since ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, bench_since: e.target.value})}
            />
          </div>

          {/* Resigned On */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Resigned On</label>
            <input
              type="date"
              value={formData?.resigned_on ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, resigned_on: e.target.value})}
            />
          </div>

          {/* Offboarded On */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-600">Offboarded On</label>
            <input
              type="date"
              value={formData?.offboarded_on ?? ""}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, offboarded_on: e.target.value})}
            />
          </div>

          {/* Offboarding Reason - full width */}
          <div className="flex flex-col gap-1 col-span-3">
            <label className="text-sm font-medium text-slate-600">Offboarding Reason</label>
            <input
              value={formData?.offboarding_reason ?? ""}
              placeholder="e.g. Better Opportunity"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
              onChange={e => setFormData({...formData, offboarding_reason: e.target.value})}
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
            className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
            onClick={onSubmit}
          >
            {member ? "Update" : "Add Member"}
          </button>
        </div>

      </div>
    </div>
  )
}