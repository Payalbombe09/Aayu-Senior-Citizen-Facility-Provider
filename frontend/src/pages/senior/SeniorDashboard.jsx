import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { Shell } from "../../components/SeniorHeader.jsx";
import { Modal, statusPill } from "../../components/Modal.jsx";

export function SeniorHome() {
  const { t, doses, setDoses, sos, setSos, say } = useApp();
  const [confirm, setConfirm] = useState(false);
  const [openQ, setOpenQ] = useState(-1);
  const next = doses.find((d) => d.status === "Pending");
  const act = (st) => {
    if (!next) return;
    setDoses(doses.map((d) => (d.id === next.id ? { ...d, status: st } : d)));
    say(st === "Taken" ? "Medicine marked as taken" : "Dose skipped");
  };
  const days = [
    ["Mon", 1],
    ["Tue", 1],
    ["Wed", 0],
    ["Thu", 1],
    ["Fri", 1],
    ["Sat", 1],
    ["Sun", -1],
  ];
  return (
    <Shell>
      <div>
        <h1 className="text-4xl font-black">{t.welcome}</h1>
        <p className="text-muted mt-1">Thursday, 24 December 2026</p>
      </div>
      {sos ? (
        <div className="bg-green-100 text-green-800 font-black rounded-full p-5 text-center">
          ✓ SOS sent — Family and Admin notified. Ambulance requested.
        </div>
      ) : (
        <button
          onClick={() => setConfirm(true)}
          className="w-full min-h-[64px] rounded-full text-white font-black text-lg shadow-lg"
          style={{ background: "linear-gradient(120deg,#D64545,#B71C1C)" }}
        >
          ⚠ {t.sos}
        </button>
      )}
      <section className="bg-teal text-white rounded-2xl p-7 border-b-[5px] border-orange flex justify-between gap-6 flex-wrap items-center">
        <div>
          <h2 className="text-2xl font-black">{t.week}</h2>
          <p className="text-white/85">{t.checked}</p>
        </div>
        <div className="flex gap-4">
          {days.map(([d, s]) => (
            <div key={d} className="text-center">
              <div className="font-bold text-sm">{d}</div>
              <div
                className={`w-11 h-11 rounded-full grid place-items-center border-2 mt-1 ${s === 1 ? "border-green-400" : s === 0 ? "border-red-300" : "border-dashed border-white/70 text-[10px]"}`}
              >
                {s === 1 ? "😊" : s === 0 ? "😟" : "Today"}
              </div>
              <div>{s === 1 ? "✓" : s === 0 ? "✕" : "–"}</div>
            </div>
          ))}
        </div>
      </section>
      <div className="grid md:grid-cols-2 gap-6">
        <section className="card">
          <h2 className="text-xl font-black">💊 Medicine reminders</h2>
          <div className="bg-ice rounded-[18px] p-5 mt-4">
            {next ? (
              <>
                <p className="text-teal font-black text-sm">
                  NEXT DOSE · {next.time}
                </p>
                <h3 className="text-2xl font-black mt-1">{next.name}</h3>
                <p className="text-muted">{next.qty}</p>
              </>
            ) : (
              <p className="font-black">All doses done for today ✓</p>
            )}
          </div>
          {next && (
            <div className="flex gap-3 mt-4">
              <button
                className="btn-orange flex-1"
                onClick={() => act("Taken")}
              >
                ✓ Mark as Taken
              </button>
              <button
                className="btn-outline flex-1"
                onClick={() => act("Skipped")}
              >
                Skip
              </button>
            </div>
          )}
          <Link
            className="inline-block text-teal font-black mt-5"
            to="/healthcare"
          >
            See all medicines →
          </Link>
        </section>
        <section className="card">
          <h2 className="text-xl font-black">📅 Upcoming Appointment</h2>
          <div className="bg-ice rounded-[18px] p-5 mt-4 flex gap-4">
            <div className="bg-white rounded-2xl px-4 py-3 text-center">
              <b className="text-teal text-2xl block">26</b>
              <small>Dec, Fri</small>
            </div>
            <div className="flex-1">
              <b>Dr. Meera Sharma</b>
              <p className="text-muted">
                Cardiologist
                <br />
                10:30 AM · Sharma Heart Clinic, Nashik
              </p>
            </div>
            <span className={`pill ${statusPill("Confirmed")} h-fit`}>
              Confirmed
            </span>
          </div>
          <Link className="btn-orange w-full mt-5" to="/appointments">
            View Appointments
          </Link>
        </section>
      </div>
      <section className="bg-teal text-white rounded-2xl p-8 text-center border-b-[5px] border-orange">
        <h2 className="text-3xl font-black">Care that fits your concerns</h2>
        <p className="text-white/85 mt-2">
          Doctors, medicines, family and nursing help, all in one place.
        </p>
      </section>
      <section className="card">
        <h2 className="text-xl font-black">❓ Help & FAQ</h2>
        {[
          "How do I mark my medicine as taken?",
          "How do I book a doctor appointment?",
          "How does the SOS button work?",
        ].map((q, i) => (
          <div key={q} className="border-b last:border-0">
            <button
              className="w-full flex justify-between py-4 font-bold text-left"
              onClick={() => setOpenQ(openQ === i ? -1 : i)}
            >
              {q}
              <span>{openQ === i ? "⌃" : "⌄"}</span>
            </button>
            {openQ === i && (
              <p className="text-muted pb-4">
                Follow the simple steps on the related page, or open the user
                manual for full guidance.
              </p>
            )}
          </div>
        ))}
        <Link className="inline-block text-teal font-black mt-4" to="/help">
          Open user manual →
        </Link>
      </section>
      {confirm && (
        <Modal title="Send SOS alert?" onClose={() => setConfirm(false)}>
          <p className="text-muted">
            Your family members and admin will be notified immediately. An
            ambulance will also be requested.
          </p>
          <div className="flex gap-3 mt-6">
            <button
              className="btn flex-1 text-white"
              style={{ background: "linear-gradient(120deg,#D64545,#B71C1C)" }}
              onClick={() => {
                setSos(true);
                setConfirm(false);
                say("SOS sent");
              }}
            >
              Yes, Send SOS
            </button>
            <button
              className="btn-outline flex-1"
              onClick={() => setConfirm(false)}
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </Shell>
  );
}

