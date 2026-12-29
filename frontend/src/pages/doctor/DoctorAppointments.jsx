import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { DoctorShell } from "../../components/DoctorHeader.jsx";
import { Modal } from "../../components/Modal.jsx";

export function DoctorAppointments() {
  const { doctorRequests, setDoctorRequests, appts, setAppts, say } = useApp();
  const [tab, setTab] = useState("Requested");
  const [search, setSearch] = useState("");
  const [day, setDay] = useState("All");
  const [rejectId, setRejectId] = useState(null);
  const [notes, setNotes] = useState(null);
  const groups = {
    Requested: doctorRequests.filter((r) => r.status === "Pending"),
    Completed: doctorRequests.filter((r) => r.status === "Completed" || r.status === "Confirmed"),
    "Rejected/Cancelled": doctorRequests.filter((r) => r.status === "Rejected" || r.status === "Cancelled"),
  };
  const visible = groups[tab].filter((r) =>
    (r.name + " " + r.reason).toLowerCase().includes(search.toLowerCase()) &&
    (day === "All" ? true : day === "Today" ? r.when.startsWith("Today") : true)
  );
  const approve = (id) => { setDoctorRequests(doctorRequests.map((r) => (r.id === id ? { ...r, status: "Confirmed" } : r))); setAppts(appts.map((a) => (a.id === id ? { ...a, status: "Confirmed" } : a))); say("Appointment approved"); };
  const reject = () => { setDoctorRequests(doctorRequests.map((r) => (r.id === rejectId ? { ...r, status: "Rejected" } : r))); setAppts(appts.map((a) => (a.id === rejectId ? { ...a, status: "Cancelled" } : a))); setRejectId(null); say("Request rejected"); };
  return (
    <DoctorShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-teal">Appointments</h1>
          <p className="text-muted mt-1">Manage your appointment requests and visits</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <input className="input !w-[260px]" placeholder="Search senior or reason" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="input !w-[160px]" value={day} onChange={(e) => setDay(e.target.value)}>
            <option>All</option><option>Today</option><option>Tomorrow</option><option>Yesterday</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {Object.keys(groups).map((k) => (
          <button key={k} onClick={() => setTab(k)} className={`btn ${tab === k ? "bg-teal text-white" : "bg-white border-2 border-gray-200 text-teal"}`}>
            {k} <span className="ml-2 bg-orange text-white text-xs font-black px-2 py-0.5 rounded-full">{groups[k].length}</span>
          </button>
        ))}
      </div>

      <section className="card">
        {visible.length === 0 && (
          <div className="text-center py-10">
            <p className="text-xl font-extrabold">No appointments found</p>
            <p className="text-muted mt-1">Try a different search or date</p>
          </div>
        )}
        <div className="divide-y divide-gray-100">
          {visible.map((r) => (
            <div key={r.id} className="py-4 flex flex-wrap items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-teal text-white grid place-items-center font-black shrink-0">{r.name.split(" ").map((w) => w[0]).join("")}</span>
              <div className="flex-1 min-w-[220px]">
                <b className="block">{r.name}</b>
                <small className="text-muted">{r.age} years · {r.reason} · {r.when}</small>
                {r.comment && <small className="block italic text-muted">"{r.comment}"</small>}
                {r.status === "Rejected" && <small className="block text-muted">Rejected by you</small>}
                {r.status === "Cancelled" && <small className="block text-muted">Cancelled by senior</small>}
              </div>
              <span className={`pill ${r.status === "Pending" ? "bg-amber-100 text-amber-800" : r.status === "Rejected" ? "bg-red-100 text-red-700" : r.status === "Cancelled" ? "bg-gray-100 text-gray-700" : "bg-green-100 text-green-800"}`}>{r.status}</span>
              {tab === "Requested" && (
                <div className="flex gap-2">
                  <button className="btn-teal !min-h-[46px]" onClick={() => approve(r.id)}>Approve</button>
                  <button className="btn-red-outline !min-h-[46px]" onClick={() => setRejectId(r.id)}>Reject</button>
                </div>
              )}
              {tab === "Completed" && r.notes && (
                <button className="btn-outline !min-h-[46px]" onClick={() => setNotes(r)}>View Notes</button>
              )}
            </div>
          ))}
        </div>
      </section>

      {rejectId && (
        <Modal title="Reject this request?" onClose={() => setRejectId(null)}>
          <p className="text-muted">The senior will be informed that this appointment request was rejected.</p>
          <div className="flex gap-3 mt-6">
            <button className="btn bg-red-600 text-white flex-1" onClick={reject}>Yes, Reject</button>
            <button className="btn-outline flex-1" onClick={() => setRejectId(null)}>Cancel</button>
          </div>
        </Modal>
      )}
      {notes && (
        <Modal title={"Consultation Notes — " + notes.name} onClose={() => setNotes(null)}>
          <p className="text-muted">{notes.reason} · {notes.when}</p>
          <p className="mt-3">{notes.notes}</p>
          <button className="btn-teal w-full mt-6" onClick={() => setNotes(null)}>Close</button>
        </Modal>
      )}
    </DoctorShell>
  );
}
