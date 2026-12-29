import React from "react";

export function Modal({ title, onClose, children }) {
  return (
    <div
      className="fixed inset-0 bg-black/45 z-[90] grid place-items-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[24px] p-7 w-full max-w-[560px] max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start gap-4">
          <h2 className="text-2xl font-black">{title}</h2>
          <button onClick={onClose} className="text-2xl leading-none">
            ×
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
export const statusPill = (raw) => {
  const s = String(raw || "").charAt(0).toUpperCase() + String(raw || "").slice(1).toLowerCase();
  return s === "Taken" || s === "Confirmed" || s === "Available"
    ? "bg-green-100 text-green-800"
    : s === "Pending"
      ? "bg-amber-100 text-amber-800"
      : s === "Missed" ||
          s === "Cancelled" ||
          s === "Rejected" ||
          s === "Unavailable"
        ? "bg-red-100 text-red-700"
        : "bg-gray-100 text-gray-700";
};
