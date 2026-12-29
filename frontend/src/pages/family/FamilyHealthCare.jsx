import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { FamilyShell } from "../../components/FamilyHeader.jsx";
import { Modal, statusPill } from "../../components/Modal.jsx";

const Pill = ({ s }) => (
  <span className={`text-xs font-black px-2.5 py-1 rounded-full ${statusPill(s)}`}>{s}</span>
);

// Family Healthcare — exactly like GK's Stitch reference screenshot.
export function FamilyHealthCare() {
  const { doses, records, say } = useApp();
  const [tab, setTab] = useState("meds");
  const [q, setQ] = useState("");
  const [viewing, setViewing] = useState(null);
  const [reminders, setReminders] = useState([
    { id: 1, title: "Blood pressure check", when: "Tomorrow, 9:00 AM", done: false },
  ]);
  const [newReminder, setNewReminder] = useState("");
  const taken = doses.filter((d) => d.status === "Taken").length;
  const shown = records.filter((r) => r.title.toLowerCase().includes(q.toLowerCase()));
  const myMeds = [
    { id: 1, name: "Amlodipine", detail: "5 mg · Once daily · Morning", reminders: "Reminders: 9:00 AM" },
    { id: 2, name: "Atorvastatin", detail: "10 mg · Once daily · Night", reminders: "Reminders: 9:00 PM" },
  ];

  return (
    <FamilyShell>
      <div className="flex gap-3 flex-wrap">
        {[["meds", "Medicines & Reminder"], ["records", "Health Records"]].map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)} className={`${tab === k ? "btn-teal" : "btn-outline"} flex-1`}>{label}</button>
        ))}
      </div>
      <div className="bg-ice rounded-2xl px-5 py-3.5 font-bold text-teal">
        ◉ View only. Ask Senior to allow editing in Family &amp; Access.
      </div>

      {tab === "meds" ? (
        <>
          <div className="grid md:grid-cols-2 gap-6">
            <section className="card">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-extrabold">Day's Schedule</h2>
                <span className="bg-green-100 text-green-700 text-xs font-black px-2.5 py-1 rounded-full">{taken}/{doses.length} taken</span>
              </div>
              <p className="text-muted">Today's daily medicine schedule</p>
              <div className="mt-2">
                {doses.map((d) => (
                  <div key={d.id} className="flex items-center justify-between gap-3 py-3 border-b border-gray-100 last:border-0">
                    <span><b className="text-teal">{d.time}</b> <span className="ml-2 font-bold">{d.name} · {d.qty.split(" ·")[0]}</span></span>
                    <Pill s={d.status} />
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-extrabold">My Medicines</h2>
                <button disabled className="bg-gray-100 text-muted font-bold px-4 min-h-[42px] rounded-[10px] cursor-not-allowed">+ Add Medicine</button>
              </div>
              {myMeds.map((m) => (
                <div key={m.id} className="py-4 border-b border-gray-100 last:border-0">
                  <p className="font-extrabold text-lg">{m.name} <span className="bg-green-100 text-green-700 text-xs font-black px-2 py-0.5 rounded-full align-middle">Active</span></p>
                  <p className="text-muted">{m.detail}</p>
                  <p className="text-muted">{m.reminders}</p>
                  <div className="flex gap-2 mt-3">
                    {["Edit", "Mark Inactive", "Delete"].map((b) => (
                      <button key={b} disabled className={`px-4 min-h-[40px] rounded-[10px] border-2 font-bold cursor-not-allowed ${b === "Delete" ? "border-red-200 text-red-300" : "border-gray-200 text-muted"}`}>{b}</button>
                    ))}
                  </div>
                </div>
              ))}
              <p className="bg-ice rounded-xl px-4 py-3 text-sm font-bold text-teal mt-2">🔒 Editing is allowed only when the senior gives Edit access.</p>
            </section>
          </div>

          <section className="card">
            <h2 className="text-2xl font-extrabold">Personal Reminders</h2>
            <div className="mt-2">
              {reminders.map((r) => (
                <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-gray-100 last:border-0">
                  <div>
                    <p className={`font-extrabold ${r.done ? "line-through text-muted" : ""}`}>{r.title}</p>
                    <p className="text-sm text-muted">{r.when}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-outline !min-h-[44px]" onClick={() => setReminders(reminders.map((x) => x.id === r.id ? { ...x, done: !x.done } : x))}>{r.done ? "Undo" : "Mark Done"}</button>
                    <button className="btn-red-outline !min-h-[44px]" onClick={() => { setReminders(reminders.filter((x) => x.id !== r.id)); say("Reminder deleted"); }}>Delete</button>
                  </div>
                </div>
              ))}
              {reminders.length === 0 && <p className="text-muted py-3">No personal reminders.</p>}
            </div>
            <div className="flex gap-3 mt-4">
              <input className="input flex-1" placeholder="Add a reminder…" value={newReminder} onChange={(e) => setNewReminder(e.target.value)} />
              <button className="btn-orange" onClick={() => {
                if (!newReminder.trim()) return say("Please write a reminder");
                setReminders([{ id: Date.now(), title: newReminder.trim(), when: "Tomorrow, 9:00 AM", done: false }, ...reminders]);
                setNewReminder(""); say("Reminder added");
              }}>Add</button>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="card">
            <h2 className="text-2xl font-extrabold">🔒 Health Records</h2>
            <p className="text-muted mt-1">Can be read only when access is given by the senior.</p>
          </section>
          <section className="card">
            <h2 className="text-2xl font-extrabold">Health Records</h2>
            <input className="input mt-4" placeholder="Search records…" value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="mt-2">
              {shown.map((r) => (
                <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-4 border-b border-gray-100 last:border-0">
                  <div><p className="font-extrabold">{r.title}</p><p className="text-sm text-muted">{r.meta}</p></div>
                  <div className="flex gap-2">
                    <button className="btn-outline !min-h-[44px]" onClick={() => setViewing(r)}>View</button>
                    <button disabled className="px-5 min-h-[44px] rounded-[10px] border-2 border-red-200 text-red-300 font-bold cursor-not-allowed">Delete</button>
                  </div>
                </div>
              ))}
              {shown.length === 0 && <p className="text-muted py-3">No records match your search.</p>}
            </div>
            <p className="text-sm text-muted mt-3">Files are stored securely; only authorised family can open them. Delete is allowed only when the senior gives Edit access.</p>
          </section>
        </>
      )}

      {viewing && (
        <Modal title={viewing.title} onClose={() => setViewing(null)}>
          <div className="bg-ice rounded-2xl h-52 grid place-items-center text-muted font-bold">Document preview</div>
          <p className="text-muted mt-3">{viewing.meta}</p>
          <button className="btn-orange w-full mt-4" onClick={() => say("Downloading " + viewing.title + "…")}>Download</button>
        </Modal>
      )}
    </FamilyShell>
  );
}
