import React from "react";
import { useApp } from "../../context/AppContext.jsx";
import { FamilyShell } from "../../components/FamilyHeader.jsx";

export function FamilyNotifications() {
  const { familyNotifs, setFamilyNotifs, say } = useApp();
  const unread = familyNotifs.filter((n) => !n.read).length;
  return (
    <FamilyShell>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-black text-teal">Notifications {unread > 0 && <span className="bg-orange text-white text-sm font-black px-2.5 py-1 rounded-full align-middle">{unread}</span>}</h1>
        <button className="btn-outline" onClick={() => { setFamilyNotifs(familyNotifs.map((n) => ({ ...n, read: true }))); say("All notifications marked as read"); }}>Mark all as read</button>
      </div>
      <section className="card !p-2">
        {familyNotifs.map((n) => (
          <button key={n.id} className={`w-full text-left px-5 py-4 rounded-2xl border-b border-gray-100 last:border-0 ${n.read ? "bg-white" : "bg-ice"}`}
            onClick={() => setFamilyNotifs(familyNotifs.map((x) => x.id === n.id ? { ...x, read: true } : x))}>
            <span className="font-extrabold">{n.type}</span>
            {!n.read && <span className="ml-2 inline-block w-2.5 h-2.5 rounded-full bg-red-500 align-middle" />}
            <span className="float-right text-sm text-muted">{n.time}</span>
            <p className="text-muted mt-1">{n.msg}</p>
          </button>
        ))}
        {familyNotifs.length === 0 && <p className="text-muted px-5 py-8 text-center">No notifications yet.</p>}
      </section>
    </FamilyShell>
  );
}
