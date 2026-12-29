import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { Shell } from "../../components/SeniorHeader.jsx";
import { Modal, statusPill } from "../../components/Modal.jsx";

export function Appointments() {
  const { t, appts, setAppts, say } = useApp();
  const [cancel, setCancel] = useState(null);
  const up = appts.filter((a) => a.upcoming),
    past = appts.filter((a) => !a.upcoming);
  const Row = ({ a }) => (
    <div className="bg-ice rounded-[18px] p-5">
      <h3 className="font-black text-lg">{a.doc}</h3>
      <p className="text-muted">
        {a.spec} · {a.when}
      </p>
      <p className="text-muted">{a.reason}</p>
      <div className="flex justify-between items-center mt-4">
        <span className={`pill ${statusPill(a.status)}`}>
          {a.status.toUpperCase()}
        </span>
        {a.upcoming && (
          <button
            className="btn-red-outline !min-h-[44px]"
            onClick={() => setCancel(a)}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
  return (
    <Shell>
      <div className="flex gap-3 flex-wrap">
        <Link className="btn bg-white border-2 border-gray-200" to="/doctors">
          🔍 {t.findDoc}
        </Link>
        <button className="btn bg-teal text-white">
          📅 {t.myAppt}{" "}
          <span className="ml-2 bg-orange rounded-full px-2">{up.length}</span>
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <section className="card">
          <h2 className="text-3xl font-black">
            {t.upcoming}{" "}
            <span className="pill bg-orange text-white align-middle">
              {up.length}
            </span>
          </h2>
          <div className="space-y-4 mt-5">
            {up.map((a) => (
              <Row key={a.id} a={a} />
            ))}
            {!up.length && (
              <div className="text-center py-8">
                <p className="text-muted">No upcoming appointments</p>
                <Link className="btn-orange mt-4" to="/doctors">
                  Find a Doctor
                </Link>
              </div>
            )}
          </div>
        </section>
        <section className="card">
          <h2 className="text-3xl font-black">
            {t.pastCancel}{" "}
            <span className="pill bg-gray-100 text-gray-600 align-middle">
              {past.length}
            </span>
          </h2>
          <div className="space-y-4 mt-5">
            {past.map((a) => (
              <Row key={a.id} a={a} />
            ))}
          </div>
        </section>
      </div>
      {cancel && (
        <Modal title="Cancel this appointment?" onClose={() => setCancel(null)}>
          <p className="text-muted">
            {cancel.doc} · {cancel.when}
          </p>
          <div className="flex gap-3 mt-6">
            <button
              className="btn flex-1 bg-red-600 text-white"
              onClick={() => {
                setAppts(
                  appts.map((a) =>
                    a.id === cancel.id
                      ? { ...a, status: "Cancelled", upcoming: false }
                      : a,
                  ),
                );
                setCancel(null);
                say("Appointment cancelled");
              }}
            >
              Yes, Cancel
            </button>
            <button
              className="btn-outline flex-1"
              onClick={() => setCancel(null)}
            >
              Keep Appointment
            </button>
          </div>
        </Modal>
      )}
    </Shell>
  );
}

