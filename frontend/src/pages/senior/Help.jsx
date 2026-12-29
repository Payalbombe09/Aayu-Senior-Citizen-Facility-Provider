import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { Shell } from "../../components/SeniorHeader.jsx";

export function Help() {
  const { t, say } = useApp();
  const [role, setRole] = useState("Senior");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);
  const list = FAQ[role].filter((x) =>
    (x[0] + x[1]).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <Shell>
      <div className="flex justify-between gap-4 flex-wrap items-end">
        <div>
          <h1 className="text-4xl font-black text-teal">{t.helpTitle}</h1>
          <p className="text-muted mt-1">Find answers and contact support.</p>
        </div>
        <input
          className="input !rounded-full sm:w-[380px]"
          placeholder="🔍 Search Manual"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className="flex gap-3 flex-wrap">
        {Object.keys(FAQ).map((r) => (
          <button
            key={r}
            onClick={() => {
              setRole(r);
              setOpen(0);
            }}
            className={`btn ${role === r ? "bg-teal text-white" : "bg-white border-2 border-gray-200"}`}
          >
            {r}
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
        <section className="card">
          <h2 className="text-2xl font-black">{t.commonQ}</h2>
          {list.map(([qq, a], i) => (
            <div key={qq} className="border-b last:border-0">
              <button
                className="w-full flex justify-between gap-4 py-4 font-extrabold text-left"
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {qq}
                <span>{open === i ? "⌃" : "⌄"}</span>
              </button>
              {open === i && <p className="text-muted pb-4">{a}</p>}
            </div>
          ))}
          {!list.length && (
            <p className="text-muted text-center py-8">
              No questions found. Try different words or contact support.
            </p>
          )}
        </section>
        <section className="card">
          <h2 className="text-2xl font-black">{t.contactSupport}</h2>
          <p className="text-muted mt-1">
            Send a message to the Aayu admin team. We reply within 1 working
            day.
          </p>
          {sent ? (
            <div className="text-center py-8">
              <div className="text-6xl">✅</div>
              <p className="font-black mt-4">
                Message sent successfully. Admin will reply soon.
              </p>
              <button
                className="btn-outline mt-5"
                onClick={() => setSent(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              className="space-y-4 mt-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                say("Message sent to admin");
              }}
            >
              <div>
                <label className="label">Subject *</label>
                <input
                  required
                  className="input"
                  placeholder="e.g. Problem in booking appointment"
                />
              </div>
              <div>
                <label className="label">Message *</label>
                <textarea
                  required
                  rows="5"
                  className="input py-3"
                  placeholder="Write your problem in simple words…"
                />
              </div>
              <button className="btn-orange w-full">{t.sendMsg}</button>
            </form>
          )}
        </section>
      </div>
    </Shell>
  );
}

