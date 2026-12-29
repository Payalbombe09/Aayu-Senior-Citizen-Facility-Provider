import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { FamilyShell } from "../../components/FamilyHeader.jsx";
import { Modal, statusPill } from "../../components/Modal.jsx";

const Pill = ({ s }) => (
  <span className={`text-xs font-black px-2.5 py-1 rounded-full ${statusPill(s)}`}>{s}</span>
);

// Family Dr. Appointments — Find a Doctor / Book / My Appointments,
// exactly like GK's Stitch reference screenshots.
export function FamilyAppointments() {
  const { appts, setAppts, doctors, say, doctorRequests, setDoctorRequests, viewingSenior } = useApp();
  const first = viewingSenior.startsWith("Ramesh") ? "Ramesh" : "Shobha";
  const [view, setView] = useState("find"); // find | book | mine
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("All Specialists");
  const [doctor, setDoctor] = useState(null);
  const [profile, setProfile] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [cancelId, setCancelId] = useState(null);

  const upcoming = appts.filter((a) => a.upcoming);
  const past = appts.filter((a) => !a.upcoming);
  const shownDoctors = doctors.filter((d) =>
    d.name.toLowerCase().includes(q.toLowerCase()) &&
    (spec === "All Specialists" || d.spec === spec));
  const dates = ["Sat 27", "Sun 28", "Mon 29", "Tue 30", "Wed 31", "Thu 1"];
  const slots = ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "5:00 PM", "5:30 PM", "6:00 PM"];
  const initials = (name) => name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  const confirmBooking = () => {
    if (!date || !time) return say("Please select a date and time");
    const id = Date.now();
    setAppts([{ id, doc: doctor.name, spec: doctor.spec, when: `${date} Dec · ${time}`, reason: reason || "Consultation", status: "Pending", upcoming: true }, ...appts]);
    setDoctorRequests([{ id, name: first + " Joshi", age: 73, reason: reason || "Consultation", when: `Today · ${time}`, comment: "Booked by Priya (daughter)", status: "Pending" }, ...doctorRequests]);
    setDate(""); setTime(""); setReason("");
    setView("mine");
    say("Appointment requested for " + first + " ji — the doctor will confirm");
  };

  const apptRow = (a) => (
    <div key={a.id} className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
      <div className="bg-ice rounded-xl px-3 py-2 text-center min-w-[64px]">
        <p className="text-xs font-black text-teal">{a.when.split("·")[0].trim().split(",")[0].toUpperCase()}</p>
        <p className="font-black">{a.when.split("·")[0].trim().split(",")[1]?.trim() || ""}</p>
      </div>
      <div className="flex-1">
        <p className="font-extrabold">{a.doc}</p>
        <p className="text-sm text-muted">{a.spec} · {a.when}</p>
        <p className="text-sm text-muted">{a.reason}</p>
      </div>
      <Pill s={a.status.toUpperCase()} />
      {a.upcoming && <button className="btn-red-outline !min-h-[44px]" onClick={() => setCancelId(a.id)}>Cancel</button>}
    </div>
  );

  return (
    <FamilyShell>
      <div className="flex gap-3 flex-wrap">
        <button onClick={() => setView("find")} className={`${view !== "mine" ? "btn-teal" : "btn-outline"} flex-1`}>Find a Doctor</button>
        <button onClick={() => setView("mine")} className={`${view === "mine" ? "btn-teal" : "btn-outline"} flex-1`}>
          My Appointments <span className="ml-2 bg-orange text-white text-xs font-black px-2 py-0.5 rounded-full">{upcoming.length}</span>
        </button>
      </div>
      <div className="bg-ice rounded-2xl px-5 py-3.5 font-bold text-teal">
        You have Edit access for appointments — you can book and cancel for {first} ji.
      </div>

      {view === "find" && (
        <>
          <h1 className="text-3xl font-black text-teal">Find a Doctor for {first} ji</h1>
          <div className="flex gap-3 flex-wrap">
            <input className="input flex-1 min-w-[240px]" placeholder="Search Doctor" value={q} onChange={(e) => setQ(e.target.value)} />
            <select className="input max-w-[260px]" value={spec} onChange={(e) => setSpec(e.target.value)}>
              {["All Specialists", "Cardiologist", "General Physician", "Orthopaedic", "Neurologist", "Diabetologist", "Eye Specialist"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {shownDoctors.map((d) => (
              <section key={d.id} className="card flex flex-col">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full bg-ice text-teal font-black grid place-items-center">{initials(d.name)}</div>
                  <div className="flex-1">
                    <p className="font-extrabold leading-tight">{d.name}</p>
                    <p className="text-sm text-teal font-bold">{d.spec}</p>
                  </div>
                  <span className={`text-xs font-black px-2.5 py-1 rounded-full ${d.avail ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>{d.avail ? "Available" : "Unavailable"}</span>
                </div>
                <p className="font-extrabold mt-3">₹{d.fee}</p>
                <p className="text-sm text-muted mt-1">◷ {d.time}</p>
                <p className="text-sm text-muted">⌖ {d.clinic}</p>
                <button className="btn-outline w-full mt-4" onClick={() => setProfile(d)}>View Full Profile</button>
                <button disabled={!d.avail} className={`${d.avail ? "btn-orange" : "bg-gray-200 text-muted font-bold rounded-[10px] min-h-[50px] cursor-not-allowed"} w-full mt-2`}
                  onClick={() => { setDoctor(d); setView("book"); }}>
                  {d.avail ? "Book Appointment" : "Unavailable"}
                </button>
              </section>
            ))}
          </div>
          {shownDoctors.length === 0 && <p className="text-muted text-center">No doctors found.</p>}
        </>
      )}

      {view === "book" && doctor && (
        <>
          <button className="font-extrabold text-teal" onClick={() => setView("find")}>← Back to doctors</button>
          <h1 className="text-3xl font-black text-teal">Book Appointment for {first} ji</h1>
          <div className="grid md:grid-cols-2 gap-6">
            <section className="card">
              <h2 className="text-xl font-extrabold text-teal">Selected Doctor Info</h2>
              <div className="w-16 h-16 rounded-full bg-ice text-teal text-xl font-black grid place-items-center mt-4">{initials(doctor.name)}</div>
              <p className="text-2xl font-extrabold mt-3">{doctor.name}</p>
              <p className="text-teal font-bold">{doctor.spec}</p>
              <div className="mt-4 space-y-2 text-muted">
                <p><b className="text-ink">Qualification:</b> {doctor.qual}</p>
                <p><b className="text-ink">Experience:</b> {doctor.exp}</p>
                <p><b className="text-ink">Consultation Fee:</b> ₹{doctor.fee}</p>
                <p><b className="text-ink">Clinic:</b> {doctor.clinic}</p>
                <p><b className="text-ink">Timings:</b> {doctor.time}</p>
              </div>
            </section>
            <section className="card">
              <h2 className="text-xl font-extrabold">1. Select Date</h2>
              <div className="flex flex-wrap gap-2 mt-3">
                {dates.map((d) => (
                  <button key={d} onClick={() => setDate(d)} className={`px-4 min-h-[48px] rounded-[10px] font-bold border-2 ${date === d ? "bg-teal text-white border-teal" : "bg-white text-teal border-teal"}`}>{d}</button>
                ))}
              </div>
              <h2 className="text-xl font-extrabold mt-6">2. Select Time</h2>
              <div className="flex flex-wrap gap-2 mt-3">
                {slots.map((s) => (
                  <button key={s} disabled={s === "11:00 AM"} onClick={() => setTime(s)}
                    className={`px-4 min-h-[48px] rounded-[10px] font-bold border-2 ${s === "11:00 AM" ? "bg-gray-100 text-muted border-gray-200 line-through cursor-not-allowed" : time === s ? "bg-teal text-white border-teal" : "bg-white text-teal border-teal"}`}>{s}</button>
                ))}
              </div>
              <h2 className="text-xl font-extrabold mt-6">3. Reason for Consultation</h2>
              <textarea className="input mt-3 !min-h-[90px] py-3" placeholder="e.g. BP check-up, knee pain…" value={reason} onChange={(e) => setReason(e.target.value)} />
              <button className="btn-orange w-full mt-5" onClick={confirmBooking}>Confirm Booking</button>
              <button className="btn-outline w-full mt-2" onClick={() => setView("find")}>Cancel</button>
            </section>
          </div>
        </>
      )}

      {view === "mine" && (
        <>
          <h1 className="text-3xl font-black text-teal">{first} ji's Appointments</h1>
          <div className="grid md:grid-cols-2 gap-6">
            <section className="card">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-extrabold">Upcoming</h2>
                <span className="bg-ice text-teal text-xs font-black px-2.5 py-1 rounded-full">{upcoming.length}</span>
              </div>
              {upcoming.map(apptRow)}
              {upcoming.length === 0 && (
                <div className="py-4">
                  <p className="text-muted">No upcoming appointments.</p>
                  <button className="btn-orange mt-3" onClick={() => setView("find")}>Find a Doctor</button>
                </div>
              )}
            </section>
            <section className="card">
              <h2 className="text-2xl font-extrabold">Past &amp; Cancelled</h2>
              {past.map(apptRow)}
              {past.length === 0 && <p className="text-muted py-4">No past appointments.</p>}
            </section>
          </div>
        </>
      )}

      {profile && (
        <Modal title={profile.name} onClose={() => setProfile(null)}>
          <p className="text-teal font-bold">{profile.spec}</p>
          <div className="mt-3 space-y-2 text-muted">
            <p><b className="text-ink">Qualification:</b> {profile.qual}</p>
            <p><b className="text-ink">Experience:</b> {profile.exp}</p>
            <p><b className="text-ink">Registration No:</b> {profile.reg}</p>
            <p><b className="text-ink">Clinic:</b> {profile.clinic}</p>
            <p><b className="text-ink">Consultation Fee:</b> ₹{profile.fee}</p>
            <p><b className="text-ink">Timings:</b> {profile.time}</p>
          </div>
          {profile.avail && <button className="btn-orange w-full mt-5" onClick={() => { setDoctor(profile); setProfile(null); setView("book"); }}>Book Appointment</button>}
        </Modal>
      )}

      {cancelId && (
        <Modal title="Cancel this appointment?" onClose={() => setCancelId(null)}>
          <p className="text-muted">The appointment will move to Past &amp; Cancelled.</p>
          <div className="flex gap-3 mt-5">
            <button className="btn-orange flex-1" onClick={() => {
              setAppts(appts.map((a) => a.id === cancelId ? { ...a, status: "Cancelled", upcoming: false } : a));
              setCancelId(null); say("Appointment cancelled");
            }}>Yes, Cancel</button>
            <button className="btn-outline flex-1" onClick={() => setCancelId(null)}>Keep Appointment</button>
          </div>
        </Modal>
      )}
    </FamilyShell>
  );
}
