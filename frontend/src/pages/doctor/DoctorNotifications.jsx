import React from "react";
import { useApp } from "../../context/AppContext.jsx";
import { DoctorShell } from "../../components/DoctorHeader.jsx";

export function DoctorNotifications() {
  const { doctorNotifs, setDoctorNotifs, say } = useApp();
  const unread = doctorNotifs.filter((n) => !n.read).length;
  const markRead = (id) => setDoctorNotifs(doctorNotifs.map((n) => (n.id === id ? { ...n, read: true } : n)));
  const markAll = () => { setDoctorNotifs(doctorNotifs.map((n) => ({ ...n, read: true }))); say("All notifications marked as read"); };
  return (
    <DoctorShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold text-teal">
          Notifications{" "}
          {unread > 0 && <span className="bg-orange text-white text-sm font-black px-2.5 py-0.5 rounded-full align-middle">{unread}</span>}
        </h1>
        <button className="btn-outline" onClick={markAll}>Mark all as read</button>
      </div>
      <section className="card !p-3">
        {doctorNotifs.length === 0 && (
          <div className="text-center py-10">
            <p className="text-xl font-extrabold">No notifications yet</p>
            <p className="text-muted mt-1">New updates about appointments and schedule will appear here</p>
          </div>
        )}
        <div className="divide-y divide-gray-100">
          {doctorNotifs.map((n) => (
            <button key={n.id} onClick={() => markRead(n.id)} className={`w-full text-left rounded-xl px-4 py-4 flex items-start gap-4 ${n.read ? "bg-white" : "bg-ice"}`}>
              <span className="w-11 h-11 rounded-full bg-white border border-gray-100 grid place-items-center shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B5D68" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 3h-15L6 16z" /><path d="M10 21a2.2 2.2 0 0 0 4 0" />
                </svg>
              </span>
              <span className="flex-1">
                <b className="block">{n.type}</b>
                <small className="text-muted">{n.msg}</small>
              </span>
              <small className="text-muted shrink-0">{n.time}</small>
              {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-red-500 mt-2 shrink-0"></span>}
            </button>
          ))}
        </div>
      </section>
    </DoctorShell>
  );
}
