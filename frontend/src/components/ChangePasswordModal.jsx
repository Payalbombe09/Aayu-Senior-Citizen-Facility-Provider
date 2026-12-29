import React, { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import { api } from "../services/api.js";

// Change password popup — connected to PUT /api/v1/me/password.
export function ChangePasswordModal({ open, onClose }) {
  const { say } = useApp();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    if (!current) return setErr("Enter your current password.");
    if (next.length < 8)
      return setErr("New password must be at least 8 characters.");
    if (next !== confirm) return setErr("Passwords do not match.");
    setBusy(true);
    try {
      await api.changePassword({
        currentPassword: current,
        newPassword: next,
        confirmPassword: confirm,
      });
      setCurrent("");
      setNext("");
      setConfirm("");
      onClose();
      say("Password updated successfully");
    } catch (error) {
      setErr(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/45 z-[90] grid place-items-center p-4"
      onClick={onClose}
    >
      <form
        className="bg-white text-ink rounded-2xl p-7 w-full max-w-[480px]"
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
      >
        <div className="flex justify-between items-start">
          <h2 className="text-2xl font-black text-teal">Change Password</h2>
          <button type="button" className="text-2xl" onClick={onClose}>
            ×
          </button>
        </div>
        <label className="label mt-5">Current Password *</label>
        <input
          className="input"
          type="password"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
          placeholder="Enter current password"
        />
        <label className="label mt-4">New Password *</label>
        <input
          className="input"
          type="password"
          value={next}
          onChange={(e) => setNext(e.target.value)}
          placeholder="At least 8 characters"
        />
        <label className="label mt-4">Confirm New Password *</label>
        <input
          className="input"
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Re-enter new password"
        />
        {err && (
          <p className="bg-red-100 text-red-700 font-bold rounded-xl p-3 mt-4">
            {err}
          </p>
        )}
        <div className="flex gap-3 mt-6">
          <button className="btn-orange flex-1" disabled={busy}>
            {busy ? "Saving..." : "Save Password"}
          </button>
          <button type="button" className="btn-outline flex-1" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
