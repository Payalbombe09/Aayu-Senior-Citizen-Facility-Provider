import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { ChangePasswordModal } from "../../components/ChangePasswordModal.jsx";
import { Logo } from "../../components/Logo.jsx";
import { LangSwitch } from "../../components/LanguageSwitch.jsx";

// Admin section placeholder — admin pages will be added here next.
// For now admin login lands here so the route is ready.
export function AdminDashboard() {
  const { user, logout } = useApp();
  const nav = useNavigate();
  const [pwOpen, setPwOpen] = useState(false);
  return (
    <div className="max-w-[1140px] mx-auto px-4 py-6">
      <header className="bg-teal text-white rounded-2xl px-6 py-5 shadow-lg flex items-center justify-between flex-wrap gap-4">
        <Logo white />
        <LangSwitch light />
      </header>
      <section className="card mt-6 text-center py-14">
        <h1 className="text-3xl font-extrabold text-teal">Admin Panel</h1>
        {user?.fullName && <p className="text-muted mt-2 font-bold">Welcome, {user.fullName}</p>}
        <p className="text-muted mt-3 max-w-[520px] mx-auto">
          Admin pages are coming next. This section is ready in the project structure —
          new admin pages will be added in <b>src/pages/admin/</b>.
        </p>
        <div className="flex justify-center gap-3 mt-7 flex-wrap">
          <Link className="btn-teal" to="/doctor">View Doctor Zone</Link>
          <Link className="btn-outline" to="/help">Help & FAQ</Link>
          <button className="btn-outline" onClick={() => setPwOpen(true)}>Change Password</button>
          <button className="btn-outline" onClick={async () => { await logout(); nav("/login"); }}>Logout</button>
        </div>
      </section>
      <ChangePasswordModal open={pwOpen} onClose={() => setPwOpen(false)} />
    </div>
  );
}
