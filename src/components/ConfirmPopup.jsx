import React from "react";

const ConfirmPopup = ({ message, onConfirm, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-[#0B2B26] text-[#DAF1DE] rounded-2xl shadow-2xl w-80 p-6 text-center">
        <h3 className="text-lg font-semibold mb-4">Confirm Deletion</h3>
        <p className="mb-6 text-sm text-[#8EB69B]">{message}</p>
        <div className="flex justify-between gap-4">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-lg border border-[#8EB69B] text-[#8EB69B] hover:bg-[#163832] transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPopup;