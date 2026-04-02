export default function MemberModal({isOpen, onClose, member}) {

    

    if (!isOpen) return null
    return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
        <h2 className="text-xl font-bold text-slate-800">
          {member ? "Edit Member" : "Add Member"}
        </h2>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  )
}