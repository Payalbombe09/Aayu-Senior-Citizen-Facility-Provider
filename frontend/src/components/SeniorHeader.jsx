import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { LangSwitch } from "./LanguageSwitch.jsx";
import { Logo } from "./Logo.jsx";
import { ChangePasswordModal } from "./ChangePasswordModal.jsx";

export function Header() {
  const { t, user, logout } = useApp();
  const loc = useLocation();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const initials = (user?.fullName || "Shobha Joshi").split(" ").map((x) => x[0]).slice(0, 2).join("").toUpperCase();
  const items = [
    ["/senior", t.home],
    ["/healthcare", t.health],
    ["/nursing", t.nursing],
    ["/doctors", t.doc],
    ["/profile", t.family],
    ["/help", t.help],
  ];
  return (
    <header className="bg-teal text-white rounded-2xl px-6 pt-5 pb-4 shadow-lg">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Logo white />
        <div className="flex items-center gap-3">
          <LangSwitch light />
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="w-11 h-11 rounded-full bg-white text-teal font-black"
            >
              {initials}
            </button>
            {open && (
              <div className="absolute right-0 top-[52px] w-48 bg-white text-ink rounded-[18px] shadow-xl p-2 z-50">
                <button
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-ice font-bold"
                  onClick={() => {
                    setOpen(false);
                    nav("/profile");
                  }}
                >
                  My Profile
                </button>
                <button
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-ice font-bold"
                  onClick={() => {
                    setOpen(false);
                    setPwOpen(true);
                  }}
                >
                  Change Password
                </button>
                <button
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-ice font-bold"
                  onClick={async () => {
                    await logout();
                    nav("/login");
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <nav className="mt-4 pt-3 border-t border-white/20 flex flex-wrap gap-x-8 gap-y-2 justify-between">
        {items.map(([to, label]) => {
          const active =
            loc.pathname === to ||
            (to === "/doctors" && loc.pathname === "/appointments");
          return (
            <Link
              key={to}
              to={to}
              className={`text-[19px] font-extrabold pb-2 border-b-4 ${active ? "text-sky-100 border-orange" : "text-white border-transparent hover:text-sky-100"}`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <ChangePasswordModal open={pwOpen} onClose={() => setPwOpen(false)} />
    </header>
  );
}
export function Shell({ children }) {
  return (
    <div className="max-w-[1140px] mx-auto px-4 py-6">
      <Header />
      <main className="mt-6 space-y-6">{children}</main>
    </div>
  );
}
