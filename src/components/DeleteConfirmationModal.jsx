export default function DeleteConfirmationModal({isOpen, onClose, onConfirm, message, data}) {
    if (!isOpen) return null
    
    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-800">
                            Confirm delete?
                        </h2>
                    </div>
                    <div>
                        {message}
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
                            className="rounded-lg bg-red-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
                            onClick={onConfirm}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}