import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { Shell } from "../../components/SeniorHeader.jsx";
import { Modal, statusPill } from "../../components/Modal.jsx";

export function Doctors() {
  const { t, doctors, appts, setAppts, doctorRequests, setDoctorRequests, doctorNotifs, setDoctorNotifs, say } = useApp();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("All Specialists");
  const [profile, setProfile] = useState(null);
  const [book, setBook] = useState(null);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const specs = ["All Specialists", ...new Set(doctors.map((d) => d.spec))];
  const list = doctors.filter(
    (d) =>
      (spec === "All Specialists" || d.spec === spec) &&
      d.name.toLowerCase().includes(q.toLowerCase()),
  );
  const confirmBook = () => {
    if (!date || !slot) return say("Please select a date and time");
    const bookingId = Date.now();
    setAppts([
      {
        id: bookingId,
        doc: book.name,
        spec: book.spec,
        when: date + " · " + slot,
        reason: "Consultation",
        status: "Pending",
        upcoming: true,
      },
      ...appts,
    ]);
    // Same booking, doctor side: one shared id links the senior and doctor views,
    // so approving in the Doctor zone confirms it in the Senior zone.
    setDoctorRequests([
      {
        id: bookingId,
        name: "Shobha Joshi",
        age: 73,
        reason: "Consultation",
        when: date + " · " + slot,
        comment: "",
        status: "Pending",
      },
      ...doctorRequests,
    ]);
    setDoctorNotifs([
      {
        id: bookingId,
        type: "Appointment",
        msg: "New appointment request from Shobha Joshi for " + date + ", " + slot,
        time: "Just now",
        read: false,
      },
      ...doctorNotifs,
    ]);
    setBook(null);
    say("Appointment requested — waiting for doctor confirmation");
    nav("/appointments");
  };
  return (
    <Shell>
      <div className="flex gap-3 flex-wrap">
        <button className="btn bg-teal text-white">🔍 {t.findDoc}</button>
        <Link
          className="btn bg-white border-2 border-gray-200"
          to="/appointments"
        >
          📅 {t.myAppt}{" "}
          <span className="ml-2 bg-orange text-white rounded-full px-2">
            {appts.filter((a) => a.upcoming).length}
          </span>
        </Link>
      </div>
      <div className="flex gap-4 flex-wrap">
        <input
          className="input !rounded-full flex-1 min-w-[240px]"
          placeholder="🔍 Search Doctor"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          className="input !rounded-full sm:w-64"
          value={spec}
          onChange={(e) => setSpec(e.target.value)}
        >
          {specs.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((d) => (
          <article key={d.id} className="card">
            <div className="flex gap-3">
              <span className="w-14 h-14 rounded-full bg-ice text-teal grid place-items-center font-black">
                {d.name
                  .replace("Dr. ", "")
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
              </span>
              <div className="flex-1">
                <h3 className="font-black">{d.name}</h3>
                <p className="text-teal font-extrabold">{d.spec}</p>
              </div>
              <span
                className={`pill h-fit ${statusPill(d.avail ? "Available" : "Unavailable")}`}
              >
                {d.avail ? "Available" : "Unavailable"}
              </span>
            </div>
            <p className="mt-4 text-muted">
              Consultation fee <b className="text-ink">₹{d.fee}</b>
            </p>
            <p className="text-muted mt-1">🕐 {d.time}</p>
            <p className="text-muted mt-1">📍 {d.clinic}</p>
            <div className="flex gap-3 mt-5">
              <button
                className="btn-outline flex-1 !px-3"
                onClick={() => setProfile(d)}
              >
                View Full Profile
              </button>
              <button
                disabled={!d.avail}
                className={`btn flex-1 !px-3 ${d.avail ? "bg-orange text-white" : "bg-gray-200 text-gray-500"}`}
                onClick={() => {
                  setBook(d);
                  setDate("");
                  setSlot("");
                }}
              >
                Book Appointment
              </button>
            </div>
          </article>
        ))}
        {!list.length && (
          <p className="text-muted text-center py-10 lg:col-span-3">
            No doctors found
          </p>
        )}
      </div>
      {profile && (
        <Modal title={profile.name} onClose={() => setProfile(null)}>
          <p className="text-teal font-black">{profile.spec}</p>
          <div className="space-y-2 mt-4 text-muted">
            <p>
              <b className="text-ink">Qualification:</b> {profile.qual}
            </p>
            <p>
              <b className="text-ink">Experience:</b> {profile.exp}
            </p>
            <p>
              <b className="text-ink">Registration:</b> {profile.reg}
            </p>
            <p>
              <b className="text-ink">Clinic:</b> {profile.clinic}
            </p>
            <p>
              <b className="text-ink">Fee:</b> ₹{profile.fee}
            </p>
            <p>
              <b className="text-ink">Timings:</b> {profile.time}
            </p>
          </div>
          <div className="flex gap-3 mt-6">
            <button
              className="btn-orange flex-1"
              disabled={!profile.avail}
              onClick={() => {
                setBook(profile);
                setProfile(null);
              }}
            >
              Book Appointment
            </button>
            <button
              className="btn-outline flex-1"
              onClick={() => setProfile(null)}
            >
              Close
            </button>
          </div>
        </Modal>
      )}
      {book && (
        <Modal title={"Book Appointment"} onClose={() => setBook(null)}>
          <p className="font-black">
            {book.name} · <span className="text-teal">{book.spec}</span>
          </p>
          <p className="label mt-5">Select date</p>
          <div className="flex gap-2 flex-wrap">
            {[
              "Fri 26 Dec",
              "Sat 27 Dec",
              "Sun 28 Dec",
              "Mon 29 Dec",
              "Tue 30 Dec",
              "Wed 31 Dec",
            ].map((d) => (
              <button
                key={d}
                onClick={() => setDate(d)}
                className={`btn !min-h-[46px] ${date === d ? "bg-teal text-white" : "bg-ice"}`}
              >
                {d}
              </button>
            ))}
          </div>
          <p className="label mt-5">Select time</p>
          <div className="flex gap-2 flex-wrap">
            {[
              "10:00 AM",
              "10:30 AM",
              "11:00 AM",
              "11:30 AM",
              "12:00 PM",
              "5:00 PM",
              "5:30 PM",
              "6:00 PM",
            ].map((s) => (
              <button
                key={s}
                disabled={s === "11:00 AM"}
                onClick={() => setSlot(s)}
                className={`btn !min-h-[46px] ${slot === s ? "bg-orange text-white" : s === "11:00 AM" ? "bg-gray-100 text-gray-400 line-through" : "bg-ice"}`}
              >
                {s}
              </button>
            ))}
          </div>
          <label className="label mt-5">Reason for visit</label>
          <textarea
            className="input py-3"
            placeholder="e.g. Chest discomfort follow-up"
          />
          <div className="flex gap-3 mt-6">
            <button className="btn-orange flex-1" onClick={confirmBook}>
              Confirm Booking
            </button>
            <button
              className="btn-outline flex-1"
              onClick={() => setBook(null)}
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </Shell>
  );
}

