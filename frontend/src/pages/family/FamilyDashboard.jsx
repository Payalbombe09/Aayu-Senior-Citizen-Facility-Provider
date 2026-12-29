import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { FamilyShell } from "../../components/FamilyHeader.jsx";
import { statusPill } from "../../components/Modal.jsx";

const Pill = ({ s }) => (
  <span className={`text-xs font-black px-2.5 py-1 rounded-full ${statusPill(s)}`}>{s}</span>
);

// Family Home — built exactly like GK's Stitch reference screenshot.
export function FamilyDashboard() {
  const { doses, appts, familySeniors, selectedSenior, say } = useApp();
  const relationLabel = (r) => ({ SON: "Son", DAUGHTER: "Daughter", HUSBAND: "Husband", WIFE: "Wife", DAUGHTER_IN_LAW: "Daughter-in-law", SON_IN_LAW: "Son-in-law", BROTHER: "Brother", SISTER: "Sister", OTHER: "Family" }[r] || "Family");
  const pendingSenior = familySeniors.find((x) => x.status === "PENDING");

  if (!selectedSenior) {
    return (
      <FamilyShell>
        <section className="card text-center py-12">
          <h2 className="text-3xl font-black text-teal">No senior connected yet</h2>
          {pendingSenior ? (
            <p className="text-muted mt-3 max-w-[560px] mx-auto">
              Your request to connect with <b>{pendingSenior.seniorName}</b> is
              waiting for senior approval. Ask your senior to open
              Family &amp; Access and tap Approve. Then refresh this page.
            </p>
          ) : (
            <p className="text-muted mt-3 max-w-[560px] mx-auto">
              Ask your senior to generate a connection code from
              Family &amp; Access, then tap <b>+ Connect with Senior</b> above
              and enter that 6-digit code.
            </p>
          )}
        </section>
      </FamilyShell>
    );
  }

  const first = selectedSenior.seniorName.split(" ")[0];
  const relation = relationLabel(selectedSenior.relationship);
  const access = {
    Profile: selectedSenior.canViewProfile ? "VIEW" : "NONE",
    Appointments: selectedSenior.canViewAppointments ? "VIEW" : "NONE",
    Medicines: selectedSenior.canViewMedicines ? "VIEW" : "NONE",
    "Health records": selectedSenior.canViewHealthRecords ? "VIEW" : "NONE",
  };
  const next = appts.find((a) => a.upcoming && a.status === "Confirmed") || appts.find((a) => a.upcoming);
  const days = [["Mon", "✓"], ["Tue", "✓"], ["Wed", "✕"], ["Thu", "✓"], ["Fri", "✓"], ["Sat", "✓"], ["Sun", "Today"]];

  return (
    <FamilyShell>
      <section className="bg-ice rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <p className="font-extrabold text-teal">Connected with {first}{selectedSenior.seniorCity ? ` · ${selectedSenior.seniorCity}` : ""}</p>
        <span className="bg-green-100 text-green-800 text-xs font-black px-3 py-1 rounded-full">APPROVED</span>
      </section>

      <div>
        <h2 className="text-3xl font-black">{first}'s care <span className="bg-teal text-white text-sm font-black px-3 py-1 rounded-full align-middle">{relation}</span></h2>
        <p className="text-muted mt-1">Your access: {Object.entries(access).map(([k, v]) => `${k} ${v}`).join(" · ")}</p>
      </div>

      <section className="bg-teal text-white rounded-2xl px-6 py-5 shadow-lg border-b-[5px] border-orange flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xl font-black">{first}'s week with Aayu</p>
          <p className="text-white/85">Medicine taken on 5 of 6 days</p>
        </div>
        <div className="flex gap-3">
          {days.map(([d, mark]) => (
            <div key={d} className="text-center">
              <p className="text-xs font-bold text-white/80">{d}</p>
              <div className={`w-10 h-10 rounded-full grid place-items-center font-black text-sm border-2 ${mark === "✓" ? "border-green-300 text-green-200" : mark === "✕" ? "border-red-300 text-red-200" : "border-dashed border-white/70 text-white text-[10px]"}`}>{mark}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="card">
          <h3 className="text-2xl font-extrabold">Medicine reminders</h3>
          <div className="bg-ice rounded-2xl p-5 mt-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-black text-teal">NEXT DOSE · 1:00 PM</p>
              <p className="text-xl font-extrabold mt-1">Vitamin D3 1000 IU</p>
              <p className="text-muted">1 capsule · After lunch</p>
            </div>
            <Pill s="Pending" />
          </div>
          <div className="mt-2">
            {doses.map((d) => (
              <div key={d.id} className="flex items-center justify-between gap-3 py-3 border-b border-gray-100 last:border-0">
                <span><b className="text-teal">{d.time}</b> <span className="ml-2 font-bold">{d.name}</span></span>
                <Pill s={d.status} />
              </div>
            ))}
          </div>
          <Link to="/family/healthcare" className="font-extrabold text-teal inline-block mt-3">See all medicines →</Link>
        </section>

        <section className="card">
          <h3 className="text-2xl font-extrabold">Upcoming appointment</h3>
          {next && (
            <div className="bg-ice rounded-2xl p-5 mt-4 flex items-center gap-4">
              <div className="bg-white rounded-xl px-3 py-2 text-center shadow-sm">
                <p className="text-xs font-black text-teal">DEC</p>
                <p className="text-2xl font-black">31</p>
              </div>
              <div className="flex-1">
                <p className="text-lg font-extrabold">{next.doc}</p>
                <p className="text-sm text-muted">{next.spec} · 10:30 AM</p>
                <p className="text-sm text-muted">Sharma Heart Clinic, Nashik</p>
              </div>
              <Pill s={next.status} />
            </div>
          )}
          <Link to="/family/appointments" className="btn-orange w-full mt-5">View appointments</Link>
        </section>
      </div>

      <section className="bg-teal text-white rounded-2xl px-6 py-6 text-center shadow-lg border-b-[5px] border-orange">
        <p className="text-2xl font-black">Care that fits your concerns</p>
        <p className="text-white/85 mt-1">Doctors, medicines, family and nursing help, all in one place.</p>
      </section>
    </FamilyShell>
  );
}
