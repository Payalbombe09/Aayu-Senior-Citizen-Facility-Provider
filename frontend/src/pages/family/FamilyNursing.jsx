import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { FamilyShell } from "../../components/FamilyHeader.jsx";

// Nursing listings are added by Admin. We do not provide direct calling —
// the phone number is plain text, the family dials it themselves.
export function FamilyNursing() {
  const { nursing } = useApp();
  const [q, setQ] = useState("");
  const shown = nursing.filter((n) => n.city.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <FamilyShell>
      <div>
        <h1 className="text-3xl font-black text-teal">Nursing Community</h1>
        <p className="text-muted mt-1">Nursing services near Shobha ji, added and verified by Aayu admin.</p>
      </div>
      <div className="bg-ice rounded-2xl px-5 py-4 font-bold text-teal">
        Note: Nursing services are listed for information. Please contact providers directly. Bookings are not made here.
      </div>
      <input className="input" placeholder="Search by city" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="grid md:grid-cols-3 gap-5">
        {shown.map((n) => (
          <section key={n.id} className="card">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl font-extrabold">{n.name}</h2>
              <span className={`text-xs font-black px-2.5 py-1 rounded-full ${n.avail ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                {n.avail ? "AVAILABLE" : "UNAVAILABLE"}
              </span>
            </div>
            <p className="text-muted mt-2">{n.desc}</p>
            <p className="mt-4"><span className="text-teal font-black">⌖</span> {n.city}</p>
            <p className="mt-1"><span className="text-teal font-black">◉</span> {n.person}</p>
            <p className="mt-1"><span className="text-teal font-black">✆</span> <b>{n.phone}</b></p>
          </section>
        ))}
      </div>
      {shown.length === 0 && <p className="text-muted text-center">No nursing services found in this city.</p>}
      <p className="text-sm text-muted text-center">Nursing listings are added and managed by Aayu admin. Please dial the number yourself to contact the provider.</p>
    </FamilyShell>
  );
}
