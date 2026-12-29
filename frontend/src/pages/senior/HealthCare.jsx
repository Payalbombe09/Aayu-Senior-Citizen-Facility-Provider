import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { Shell } from "../../components/SeniorHeader.jsx";
import { Modal, statusPill } from "../../components/Modal.jsx";

export function Healthcare() {
  const { t, doses, meds, setMeds, setDoses, records, setRecords, say } =
    useApp();
  const [tab, setTab] = useState("med");
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");
  const taken = doses.filter((d) => d.status === "Taken").length;
  const saveMed = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const data = {
      name: f.get("name"),
      qty: f.get("qty"),
      times: [f.get("time")],
      freq: "Daily",
    };
    if (modal?.id) {
      setMeds(meds.map((m) => (m.id === modal.id ? { ...m, ...data } : m)));
      say("Medicine updated");
    } else {
      setMeds([...meds, { id: Date.now(), ...data }]);
      setDoses([
        ...doses,
        {
          id: Date.now() + 1,
          time: f.get("time"),
          name: data.name,
          qty: data.qty,
          status: "Pending",
        },
      ]);
      say("Medicine added");
    }
    setModal(null);
  };
  return (
    <Shell>
      <div className="flex gap-3 flex-wrap">
        {[
          ["med", "💊 " + t.medRem],
          ["rec", "📁 " + t.healthRec],
        ].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`btn ${tab === k ? "bg-teal text-white" : "bg-white border-2 border-gray-200"}`}
          >
            {l}
          </button>
        ))}
      </div>
      {tab === "med" ? (
        <div className="grid md:grid-cols-2 gap-6">
          <section className="card">
            <div className="flex justify-between gap-3">
              <h2 className="text-2xl font-black">{t.medSchedule}</h2>
              <span className="pill bg-green-100 text-green-800 h-fit">
                {taken}/{doses.length} taken
              </span>
            </div>
            <p className="text-muted">Today's daily medicine schedule</p>
            {doses.map((d) => (
              <div
                key={d.id}
                className="flex items-center gap-4 py-4 border-b last:border-0"
              >
                <b className="text-teal w-20">{d.time}</b>
                <span className="flex-1">
                  <b>{d.name}</b>
                  <span className="text-muted"> · {d.qty}</span>
                </span>
                <span className={`pill ${statusPill(d.status)}`}>
                  {d.status === "Taken"
                    ? "✓ "
                    : d.status === "Missed"
                      ? "✕ "
                      : ""}
                  {d.status}
                </span>
              </div>
            ))}
          </section>
          <section className="card">
            <div className="flex justify-between gap-3">
              <h2 className="text-2xl font-black">{t.myMed}</h2>
              <button
                className="btn-orange !min-h-[46px]"
                onClick={() => setModal({})}
              >
                {t.addMed}
              </button>
            </div>
            {meds.map((m) => (
              <div key={m.id} className="py-5 border-b last:border-0">
                <h3 className="font-black text-lg">{m.name}</h3>
                <p className="text-muted">
                  {m.qty} · {m.times.join(", ")} · {m.freq}
                </p>
                <div className="flex gap-3 mt-3">
                  <button
                    className="btn-outline flex-1"
                    onClick={() => setModal(m)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-red-outline flex-1"
                    onClick={() => {
                      if (confirm("Delete this medicine?")) {
                        setMeds(meds.filter((x) => x.id !== m.id));
                        say("Medicine deleted");
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </section>
        </div>
      ) : (
        <section className="card">
          <div className="flex justify-between gap-3 flex-wrap">
            <h2 className="text-2xl font-black">📄 {t.healthRec}</h2>
            <button
              className="btn-orange !min-h-[46px]"
              onClick={() => setModal({ upload: true })}
            >
              {t.uploadRec}
            </button>
          </div>
          <input
            className="input !rounded-full mt-5"
            placeholder="🔍 Search records…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="space-y-4 mt-5">
            {records
              .filter((r) =>
                r.title.toLowerCase().includes(search.toLowerCase()),
              )
              .map((r) => (
                <div
                  key={r.id}
                  className="bg-ice rounded-[18px] p-5 flex items-center gap-4 flex-wrap"
                >
                  <span className="w-11 h-11 rounded-full bg-white grid place-items-center">
                    {r.type === "Image" ? "🖼️" : "📄"}
                  </span>
                  <div className="flex-1">
                    <b>{r.title}</b>
                    <p className="text-muted text-sm">{r.meta}</p>
                  </div>
                  <button
                    className="btn-outline !min-h-[44px]"
                    onClick={() => setModal({ view: r })}
                  >
                    View
                  </button>
                  <button
                    className="btn-outline !min-h-[44px] !border-gray-300 !text-ink"
                    onClick={() => say("Downloading " + r.title + "…")}
                  >
                    Download
                  </button>
                  <button
                    className="btn-red-outline !min-h-[44px]"
                    onClick={() => {
                      if (confirm("Delete this record?")) {
                        setRecords(records.filter((x) => x.id !== r.id));
                        say("Record deleted");
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            {!records.filter((r) =>
              r.title.toLowerCase().includes(search.toLowerCase()),
            ).length && (
              <p className="text-center text-muted py-8">No records found</p>
            )}
          </div>
        </section>
      )}
      {modal && !modal.upload && !modal.view && (
        <Modal
          title={modal.id ? "Edit Medicine" : "Add Medicine"}
          onClose={() => setModal(null)}
        >
          <form onSubmit={saveMed} className="space-y-4">
            <div>
              <label className="label">Medicine name *</label>
              <input
                name="name"
                required
                defaultValue={modal.name || ""}
                className="input"
              />
            </div>
            <div>
              <label className="label">Quantity *</label>
              <input
                name="qty"
                required
                defaultValue={modal.qty || ""}
                placeholder="1 tablet"
                className="input"
              />
            </div>
            <div>
              <label className="label">Reminder time *</label>
              <input
                name="time"
                required
                defaultValue={modal.times?.[0] || "8:00 AM"}
                className="input"
              />
            </div>
            <div className="flex gap-3">
              <button className="btn-orange flex-1">Save Medicine</button>
              <button
                type="button"
                className="btn-outline flex-1"
                onClick={() => setModal(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
      {modal?.upload && (
        <Modal title="Upload Health Record" onClose={() => setModal(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.target);
              setRecords([
                {
                  id: Date.now(),
                  title: f.get("title"),
                  meta: "Today · PDF",
                  type: "PDF",
                },
                ...records,
              ]);
              setModal(null);
              say("Record uploaded successfully");
            }}
            className="space-y-4"
          >
            <div className="border-2 border-dashed border-teal/40 rounded-[18px] p-8 text-center text-muted">
              ⬆️ Tap to choose a file (PDF or image)
              <input type="file" className="block mx-auto mt-3" />
            </div>
            <div>
              <label className="label">Title *</label>
              <input
                name="title"
                required
                className="input"
                placeholder="e.g. Blood Test Report"
              />
            </div>
            <div className="flex gap-3">
              <button className="btn-orange flex-1">Upload</button>
              <button
                type="button"
                className="btn-outline flex-1"
                onClick={() => setModal(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
      {modal?.view && (
        <Modal title={modal.view.title} onClose={() => setModal(null)}>
          <p className="text-muted">{modal.view.meta}</p>
          <div className="bg-ice rounded-[18px] p-12 text-center mt-4">
            <div className="text-6xl">
              {modal.view.type === "Image" ? "🖼️" : "📄"}
            </div>
            <p className="font-bold mt-3">Preview of {modal.view.title}</p>
          </div>
          <button
            className="btn-outline w-full mt-5"
            onClick={() => setModal(null)}
          >
            Close
          </button>
        </Modal>
      )}
    </Shell>
  );
}

