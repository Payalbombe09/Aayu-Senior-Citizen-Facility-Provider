import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { DoctorShell } from "../../components/DoctorHeader.jsx";
import { Modal } from "../../components/Modal.jsx";

export function DoctorDashboard() {
  const { doctorRequests, setDoctorRequests, doctorNotifs, setDoctorNotifs, appts, setAppts, say } = useApp();
  const [rejectId, setRejectId] = useState(null);
  const pending = doctorRequests.filter((r) => r.status === "Pending");
  const schedule = doctorRequests.filter((r) => ["Completed", "Confirmed", "Pending"].includes(r.status));
  const approve = (id) => {
    setDoctorRequests(doctorRequests.map((r) => (r.id === id ? { ...r, status: "Confirmed" } : r)));
    setAppts(appts.map((a) => (a.id === id ? { ...a, status: "Confirmed" } : a)));
    say("Appointment approved");
  };
  const reject = () => {
    setDoctorRequests(doctorRequests.map((r) => (r.id === rejectId ? { ...r, status: "Rejected" } : r)));
    setAppts(appts.map((a) => (a.id === rejectId ? { ...a, status: "Cancelled" } : a)));
    setRejectId(null);
    say("Request rejected");
  };
  const markRead = (id) => setDoctorNotifs(doctorNotifs.map((n) => (n.id === id ? { ...n, read: true } : n)));
  return (
    <DoctorShell>
      <section className="bg-teal text-white rounded-2xl p-7 border-b-[5px] border-orange flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Namaste, Dr. Meera Sharma</h1>
          <p className="text-white/85 mt-1">Friday, 25 December 2026</p>
        </div>
        <span className="bg-green-100 text-green-800 font-extrabold px-4 py-2 rounded-full">✓ Approved</span>
      </section>

      <div className="grid lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
        <div className="space-y-6">
          <section className="card">
            <h2 className="text-2xl font-extrabold">Appointment Requests{" "}
              <span className="bg-orange text-white text-sm font-black px-2.5 py-0.5 rounded-full align-middle">{pending.length}</span>
            </h2>
            <div className="mt-4 divide-y divide-gray-100">
              {pending.length === 0 && <p className="py-6 text-muted font-bold">✓ No pending requests. You are all caught up.</p>}
              {pending.map((r) => (
                <div key={r.id} className="py-4 flex flex-wrap items-center gap-4">
                  <span className="w-12 h-12 rounded-full bg-teal text-white grid place-items-center font-black shrink-0">{r.name.split(" ").map((w) => w[0]).join("")}</span>
                  <div className="flex-1 min-w-[200px]">
                    <b className="block">{r.name}</b>
                    <small className="text-muted">{r.age} years · {r.reason} · {r.when}</small>
                    {r.comment && <small className="block italic text-muted">"{r.comment}"</small>}
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-teal !min-h-[46px]" onClick={() => approve(r.id)}>Approve</button>
                    <button className="btn-red-outline !min-h-[46px]" onClick={() => setRejectId(r.id)}>Reject</button>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/doctor/appointments" className="inline-block mt-3 text-teal font-black">View All →</Link>
          </section>

          <section className="card">
            <h2 className="text-2xl font-extrabold">Profile Summary</h2>
            <div className="flex items-center gap-4 mt-4">
              <span className="w-14 h-14 rounded-full bg-teal text-white grid place-items-center font-black text-lg">MS</span>
              <div>
                <b className="block text-lg">Dr. Meera Sharma</b>
                <span className="bg-green-100 text-green-800 text-xs font-extrabold px-2.5 py-1 rounded-full">✓ Approved</span>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mt-5 text-[15px]">
              <p><span className="text-muted">Specialization:</span> <b>Cardiologist</b></p>
              <p><span className="text-muted">Qualification:</span> <b>MBBS, MD</b></p>
              <p><span className="text-muted">Experience:</span> <b>12 years</b></p>
              <p><span className="text-muted">Clinic:</span> <b>Sharma Heart Clinic, Nashik</b></p>
              <p><span className="text-muted">Consultation Fee:</span> <b>₹600</b></p>
              <p><span className="text-muted">Registration No.:</span> <b>MMC-2014-48291</b></p>
            </div>
            <Link to="/doctor/profile" className="btn-outline mt-5">Edit Profile</Link>
          </section>
        </div>

        <div className="space-y-6">
          <section className="card">
            <h2 className="text-2xl font-extrabold">Today's Schedule</h2>
            <div className="mt-4 divide-y divide-gray-100">
              {schedule.map((r) => (
                <div key={r.id} className="py-3.5 flex items-center gap-4">
                  <b className="text-teal w-[86px] shrink-0">{r.when.split("· ")[1] || r.when}</b>
                  <div className="flex-1">
                    <b className="block">{r.name}</b>
                    <small className="text-muted">{r.reason}</small>
                  </div>
                  <span className={`pill ${r.status === "Pending" ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}`}>{r.status}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold">Recent Notifications</h2>
              <Link to="/doctor/notifications" className="text-teal font-black">View all</Link>
            </div>
            <div className="mt-4 space-y-2">
              {doctorNotifs.slice(0, 3).map((n) => (
                <button key={n.id} onClick={() => markRead(n.id)} className={`w-full text-left rounded-xl px-4 py-3 flex items-start gap-3 ${n.read ? "bg-white" : "bg-ice"}`}>
                  <span className="flex-1">
                    <b className="block text-[15px]">{n.type}</b>
                    <small className="text-muted">{n.msg} · {n.time}</small>
                  </span>
                  {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-red-500 mt-2 shrink-0"></span>}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {rejectId && (
        <Modal title="Reject this request?" onClose={() => setRejectId(null)}>
          <p className="text-muted">The senior will be informed that this appointment request was rejected.</p>
          <div className="flex gap-3 mt-6">
            <button className="btn bg-red-600 text-white flex-1" onClick={reject}>Yes, Reject</button>
            <button className="btn-outline flex-1" onClick={() => setRejectId(null)}>Cancel</button>
          </div>
        </Modal>
      )}
    </DoctorShell>
  );
}
