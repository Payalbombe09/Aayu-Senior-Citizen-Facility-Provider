import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { DoctorShell } from "../../components/DoctorHeader.jsx";

const initialProfile = {
  name: "Dr. Meera Sharma", email: "meera.sharma@email.com", mobile: "+91 98220 54321",
  spec: "Cardiologist", qual: "MBBS, MD", exp: "12", reg: "MMC-2014-48291",
  clinic: "Sharma Heart Clinic", fee: "600", address: "MG Road, Nashik, Maharashtra 422001",
};
const initialDays = [
  { day: "Monday", on: true, slots: [["10:00", "13:00"], ["17:00", "20:00"]] },
  { day: "Tuesday", on: true, slots: [["10:00", "13:00"], ["17:00", "20:00"]] },
  { day: "Wednesday", on: true, slots: [["10:00", "13:00"]] },
  { day: "Thursday", on: true, slots: [["10:00", "13:00"], ["17:00", "20:00"]] },
  { day: "Friday", on: true, slots: [["10:00", "13:00"], ["17:00", "20:00"]] },
  { day: "Saturday", on: true, slots: [["10:00", "13:00"]] },
  { day: "Sunday", on: false, slots: [] },
];

export function DoctorProfile() {
  const { say } = useApp();
  const [tab, setTab] = useState("Profile");
  const [saved, setSaved] = useState(initialProfile);
  const [form, setForm] = useState(initialProfile);
  const [err, setErr] = useState("");
  const [savedDays, setSavedDays] = useState(initialDays);
  const [days, setDays] = useState(initialDays);
  const [dayErr, setDayErr] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const saveProfile = () => {
    if (!form.name || !form.email || !form.mobile || !form.spec || !form.qual) {
      setErr("This field is required — please fill all mandatory fields.");
      return;
    }
    setErr("");
    setSaved(form);
    say("Profile updated successfully");
  };
  const saveDays = () => {
    for (const d of days) {
      if (!d.on) continue;
      const sorted = [...d.slots].sort();
      for (let i = 0; i < sorted.length; i++) {
        if (sorted[i][1] <= sorted[i][0]) { setDayErr(`End time must be after start time on ${d.day}.`); return; }
        if (i > 0 && sorted[i][0] < sorted[i - 1][1]) { setDayErr(`Slots overlap on ${d.day}. Please fix the timings.`); return; }
      }
    }
    setDayErr("");
    setSavedDays(days);
    say("Availability updated. Seniors will now see these booking slots.");
  };
  const updateDay = (i, next) => setDays(days.map((d, j) => (j === i ? next : d)));

  return (
    <DoctorShell>
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5 flex flex-wrap items-center gap-4">
        <span className="w-14 h-14 rounded-full bg-teal text-white grid place-items-center font-black text-lg">MS</span>
        <div className="flex-1">
          <b className="text-teal text-xl">{saved.name}</b>
          <span className="text-muted"> · {saved.spec} · {saved.qual}</span>
        </div>
        <span className="bg-green-100 text-green-800 font-extrabold px-4 py-2 rounded-full">✓ Approved</span>
      </section>

      <div className="flex gap-3">
        {["Profile", "Availability"].map((k) => (
          <button key={k} onClick={() => setTab(k)} className={`btn px-8 ${tab === k ? "bg-teal text-white" : "bg-white border-2 border-gray-200 text-teal"}`}>{k}</button>
        ))}
      </div>

      {tab === "Profile" ? (
        <section className="card space-y-7">
          <div>
            <h2 className="text-xl font-extrabold mb-4">Personal</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div><label className="label">Full Name</label><input className="input" value={form.name} onChange={set("name")} /></div>
              <div><label className="label">Email</label><input className="input" value={form.email} onChange={set("email")} /></div>
              <div><label className="label">Mobile Number</label><input className="input" value={form.mobile} onChange={set("mobile")} /></div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-extrabold mb-4">Professional</h2>
            <div className="grid md:grid-cols-4 gap-4">
              <div><label className="label">Specialization</label><input className="input" value={form.spec} onChange={set("spec")} /></div>
              <div><label className="label">Qualification</label><input className="input" value={form.qual} onChange={set("qual")} /></div>
              <div><label className="label">Experience (years)</label><input className="input" type="number" value={form.exp} onChange={set("exp")} /></div>
              <div>
                <label className="label">Registration Number</label>
                <input className="input bg-gray-100 text-muted" value={form.reg} readOnly />
                <small className="text-muted">Registration number cannot be changed</small>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-extrabold mb-4">Clinic</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div><label className="label">Clinic Name</label><input className="input" value={form.clinic} onChange={set("clinic")} /></div>
              <div><label className="label">Consultation Fee (₹)</label><input className="input" type="number" value={form.fee} onChange={set("fee")} /></div>
              <div className="md:col-span-2"><label className="label">Clinic Address</label><input className="input" value={form.address} onChange={set("address")} /></div>
            </div>
          </div>
          {err && <p className="text-red-600 font-bold">{err}</p>}
          <div className="flex justify-end gap-3">
            <button className="btn-outline" onClick={() => { setForm(saved); setErr(""); say("Changes cancelled"); }}>Cancel</button>
            <button className="btn-orange" onClick={saveProfile}>Save Changes</button>
          </div>
        </section>
      ) : (
        <section className="card">
          <h2 className="text-2xl font-extrabold">Weekly Availability</h2>
          <p className="text-muted mt-1">Seniors can book appointments only in these time slots</p>
          <div className="mt-5 divide-y divide-gray-100">
            {days.map((d, i) => (
              <div key={d.day} className="py-4 flex flex-wrap items-start gap-4">
                <b className="w-[120px] pt-2">{d.day}</b>
                <button
                  onClick={() => updateDay(i, { ...d, on: !d.on, slots: !d.on && d.slots.length === 0 ? [["10:00", "13:00"]] : d.slots })}
                  className={`w-14 h-8 rounded-full p-1 transition-colors ${d.on ? "bg-teal" : "bg-gray-300"}`}
                  aria-label={"Toggle " + d.day}
                >
                  <span className={`block w-6 h-6 rounded-full bg-white transition-transform ${d.on ? "translate-x-6" : ""}`}></span>
                </button>
                <div className="flex-1 space-y-2">
                  {!d.on && <p className="text-muted font-bold pt-1.5">Not available</p>}
                  {d.on && d.slots.map((s, j) => (
                    <div key={j} className="flex flex-wrap items-center gap-2 bg-ice rounded-xl px-3 py-2 w-fit">
                      <input type="time" className="bg-white rounded-lg px-2 py-1.5 font-bold" value={s[0]}
                        onChange={(e) => updateDay(i, { ...d, slots: d.slots.map((x, k) => (k === j ? [e.target.value, x[1]] : x)) })} />
                      <span className="font-bold text-muted">–</span>
                      <input type="time" className="bg-white rounded-lg px-2 py-1.5 font-bold" value={s[1]}
                        onChange={(e) => updateDay(i, { ...d, slots: d.slots.map((x, k) => (k === j ? [x[0], e.target.value] : x)) })} />
                      <button className="text-red-600 font-black px-2" onClick={() => updateDay(i, { ...d, slots: d.slots.filter((_, k) => k !== j) })}>×</button>
                    </div>
                  ))}
                  {d.on && (
                    <button className="text-teal font-black" onClick={() => updateDay(i, { ...d, slots: [...d.slots, ["17:00", "20:00"]] })}>+ Add Slot</button>
                  )}
                </div>
              </div>
            ))}
          </div>
          {dayErr && <p className="text-red-600 font-bold mt-3">{dayErr}</p>}
          <div className="flex justify-end gap-3 mt-5">
            <button className="btn-outline" onClick={() => { setDays(savedDays); setDayErr(""); say("Changes cancelled"); }}>Cancel</button>
            <button className="btn-orange" onClick={saveDays}>Save Availability</button>
          </div>
        </section>
      )}
    </DoctorShell>
  );
}
