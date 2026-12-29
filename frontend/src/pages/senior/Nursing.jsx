import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { Shell } from "../../components/SeniorHeader.jsx";
import { Modal, statusPill } from "../../components/Modal.jsx";

export function Nursing() {
  const { t, nursing, say } = useApp();
  const [q, setQ] = useState("");
  const [call, setCall] = useState(null);
  const list = nursing.filter((n) =>
    n.city.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <Shell>
      <div>
        <h1 className="text-4xl font-black text-teal">{t.nursingTitle}</h1>
        <p className="text-muted mt-1">
          Nursing services near you, added and verified by Aayu admin.
        </p>
      </div>
      <div className="bg-ice rounded-[18px] p-5 font-bold">
        ℹ️ Note: Nursing services are listed for information. Please contact
        providers directly. Bookings are not made here.
      </div>
      <input
        className="input !rounded-full"
        placeholder="🔍 Search by city"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((n) => (
          <article key={n.id} className="card">
            <div className="flex justify-between gap-3">
              <h3 className="font-black text-lg">{n.name}</h3>
              <span
                className={`pill h-fit ${statusPill(n.avail ? "Available" : "Unavailable")}`}
              >
                {n.avail ? "AVAILABLE" : "UNAVAILABLE"}
              </span>
            </div>
            <p className="text-muted mt-3">{n.desc}</p>
            <p className="mt-4">
              📍 <b>{n.city}</b>
            </p>
            <p className="mt-2">👤 {n.person}</p>
            <button
              className="text-teal font-black underline mt-3"
              onClick={() =>
                n.avail
                  ? setCall(n)
                  : say("This service is currently unavailable")
              }
            >
              📞 {n.phone} · Call provider
            </button>
          </article>
        ))}
        {!list.length && (
          <p className="text-muted text-center py-10 md:col-span-3">
            No nursing services found in this city
          </p>
        )}
      </div>
      {call && (
        <Modal title={call.name} onClose={() => setCall(null)}>
          <p className="text-muted">
            {call.person} · {call.city}
          </p>
          <p className="text-3xl font-black text-teal mt-3">{call.phone}</p>
          <div className="flex gap-3 mt-6">
            <button
              className="btn-orange flex-1"
              onClick={() => {
                say("Calling " + call.name + "…");
                setCall(null);
              }}
            >
              Call Now
            </button>
            <button
              className="btn-outline flex-1"
              onClick={() => setCall(null)}
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </Shell>
  );
}

