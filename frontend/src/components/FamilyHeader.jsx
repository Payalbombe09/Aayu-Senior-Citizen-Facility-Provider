import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { LangSwitch } from "./LanguageSwitch.jsx";
import { Logo } from "./Logo.jsx";
import { ChangePasswordModal } from "./ChangePasswordModal.jsx";
import { api } from "../services/api.js";

const L = {
  en: { viewing: "Viewing:", connect: "+ Connect with Senior", home: "Home", healthcare: "Healthcare", nursing: "Nursing", appts: "Dr. Appointments", help: "Help & FAQ", profile: "My Profile", logout: "Logout", mother: "Shobha (Mother)", father: "Ramesh (Father)" },
  hi: { viewing: "देख रहे हैं:", connect: "+ सीनियर से जुड़ें", home: "होम", healthcare: "स्वास्थ्य सेवा", nursing: "नर्सिंग", appts: "डॉ. अपॉइंटमेंट", help: "मदद और सवाल", profile: "मेरी प्रोफ़ाइल", logout: "लॉगआउट", mother: "Shobha (माँ)", father: "Ramesh (पिता)" },
  mr: { viewing: "पाहत आहात:", connect: "+ सीनियरशी जोडा", home: "होम", healthcare: "आरोग्य सेवा", nursing: "नर्सिंग", appts: "डॉ. अपॉइंटमेंट", help: "मदत आणि प्रश्न", profile: "माझी प्रोफाइल", logout: "लॉगआउट", mother: "Shobha (आई)", father: "Ramesh (वडील)" },
};

export function FamilyHeader() {
  const { familyNotifs, user, logout, lang, familySeniors, selectedSenior, chooseSenior, refreshFamilySeniors, say } = useApp();
  const [connectOpen, setConnectOpen] = useState(false);
  const [code, setCode] = useState("");
  const [rel, setRel] = useState("Daughter");
  const [connectBusy, setConnectBusy] = useState(false);
  const approvedSeniors = familySeniors.filter((x) => x.status === "APPROVED");
  const relationLabel = (r) => ({ SON: "Son", DAUGHTER: "Daughter", HUSBAND: "Husband", WIFE: "Wife", DAUGHTER_IN_LAW: "Daughter-in-law", SON_IN_LAW: "Son-in-law", BROTHER: "Brother", SISTER: "Sister", OTHER: "Family" }[r] || r);
  const t = L[lang] || L.en;
  const loc = useLocation();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const initials = (user?.fullName || "Priya Joshi").split(" ").map((x) => x[0]).slice(0, 2).join("").toUpperCase();
  const unread = familyNotifs.filter((n) => !n.read).length;
  const items = [
    ["/family", t.home],
    ["/family/healthcare", t.healthcare],
    ["/family/nursing", t.nursing],
    ["/family/appointments", t.appts],
    ["/help", t.help],
  ];
  return (
    <header className="bg-teal text-white rounded-2xl px-6 pt-5 pb-4 shadow-lg">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Logo white />
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-bold text-white/90">{t.viewing}</span>
          <select className="min-h-[42px] rounded-[10px] px-3 bg-white text-teal font-bold" value={selectedSenior?.seniorId || ""} onChange={(e) => chooseSenior(Number(e.target.value))}>
            {!approvedSeniors.length && <option value="">No senior connected</option>}
            {approvedSeniors.map((x) => (
              <option key={x.relationshipId} value={x.seniorId}>{x.seniorName} ({relationLabel(x.relationship)})</option>
            ))}
          </select>
          <button className="btn-orange !min-h-[42px]" onClick={() => setConnectOpen(true)}>{t.connect}</button>
          <button className="relative w-11 h-11 rounded-full bg-white text-teal grid place-items-center" onClick={() => nav("/family/notifications")} aria-label="Notifications">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {unread > 0 && <span className="absolute -top-1 -right-1 bg-orange text-white text-xs font-black px-1.5 py-0.5 rounded-full">{unread}</span>}
          </button>
          <LangSwitch light />
          <div className="relative">
            <button onClick={() => setOpen(!open)} className="w-11 h-11 rounded-full bg-white text-teal font-black">{initials}</button>
            {open && (
              <div className="absolute right-0 top-[52px] w-48 bg-white text-ink rounded-[18px] shadow-xl p-2 z-50">
                <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-ice font-bold" onClick={() => { setOpen(false); nav("/family/profile"); }}>{t.profile}</button>
                <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-ice font-bold" onClick={() => { setOpen(false); setPwOpen(true); }}>Change Password</button>
                <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-ice font-bold" onClick={async () => { await logout(); nav("/login"); }}>{t.logout}</button>
              </div>
            )}
          </div>
        </div>
      </div>
      {connectOpen && (
        <div className="fixed inset-0 bg-black/45 z-[90] grid place-items-center p-4" onClick={() => setConnectOpen(false)}>
          <div className="bg-white text-ink rounded-2xl p-7 w-full max-w-[480px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start"><h2 className="text-2xl font-black text-teal">Connect with Senior</h2><button className="text-2xl" onClick={() => setConnectOpen(false)}>×</button></div>
            <p className="text-muted mt-2">Enter the 6-digit code from your senior's Family &amp; Access page.</p>
            <label className="font-bold block mt-4">Senior Connection Code *</label>
            <input className="input mt-1" placeholder="6-digit code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
            <label className="font-bold block mt-4">Relationship with senior *</label>
            <select className="input mt-1" value={rel} onChange={(e) => setRel(e.target.value)}>
              {["Son","Daughter","Husband","Wife","Daughter-in-law","Son-in-law"].map((r) => <option key={r}>{r}</option>)}
            </select>
            <div className="flex gap-3 mt-6">
              <button className="btn-orange flex-1" disabled={connectBusy} onClick={async () => {
                if (!/^\d{6}$/.test(code)) return say("Enter the 6-digit code");
                setConnectBusy(true);
                try {
                  const res = await api.connectSenior({ code, relationship: rel });
                  await refreshFamilySeniors();
                  setConnectOpen(false);
                  setCode("");
                  say(res.status === "APPROVED" ? `Connected with ${res.seniorName}` : `Request sent to ${res.seniorName}. Waiting for senior approval.`);
                } catch (error) {
                  say(error.message);
                } finally {
                  setConnectBusy(false);
                }
              }}>{connectBusy ? "Sending..." : "Send Request"}</button>
              <button className="btn-outline flex-1" onClick={() => setConnectOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      <nav className="mt-4 pt-3 border-t border-white/20 flex flex-wrap gap-x-8 gap-y-2 justify-between">
        {items.map(([to, label]) => {
          const active = loc.pathname === to;
          return (
            <Link key={to} to={to} className={`text-[19px] font-extrabold pb-2 border-b-4 ${active ? "text-sky-100 border-orange" : "text-white border-transparent hover:text-sky-100"}`}>
              {label}
            </Link>
          );
        })}
      </nav>
      <ChangePasswordModal open={pwOpen} onClose={() => setPwOpen(false)} />
    </header>
  );
}

export function FamilyShell({ children }) {
  const { sos, selectedSenior } = useApp();
  const name = selectedSenior?.seniorName || "Your senior";
  return (
    <div className="max-w-[1140px] mx-auto px-4 py-6">
      <FamilyHeader />
      {sos && (
        <div className="mt-5 rounded-2xl px-6 py-5 text-white shadow-lg" style={{ background: "linear-gradient(120deg,#D64545,#B71C1C)" }}>
          <p className="text-xl font-black">SOS Alert — {name} needs help</p>
          <p className="text-white/90 mt-1">Location: Pune (GPS) · Family and Aayu admin have been notified.</p>
        </div>
      )}
      <main className="mt-6 space-y-6">{children}</main>
    </div>
  );
}
