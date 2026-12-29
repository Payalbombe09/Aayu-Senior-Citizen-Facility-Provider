import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { FamilyShell } from "../../components/FamilyHeader.jsx";
import { ChangePasswordModal } from "../../components/ChangePasswordModal.jsx";
import { api } from "../../services/api.js";

const relationLabel = (r) =>
  ({
    SON: "Son",
    DAUGHTER: "Daughter",
    HUSBAND: "Husband",
    WIFE: "Wife",
    DAUGHTER_IN_LAW: "Daughter-in-law",
    SON_IN_LAW: "Son-in-law",
    BROTHER: "Brother",
    SISTER: "Sister",
    OTHER: "Family",
  })[r] || r;

const langLabel = (l) =>
  l === "hi" ? "हिन्दी" : l === "mr" ? "मराठी" : "English";

// Family Member profile — account details come from GET /api/v1/me,
// connected seniors come from GET /api/v1/family/seniors.
export function FamilyProfile() {
  const { user, setUser, familySeniors, refreshFamilySeniors, chooseSenior, logout, say } =
    useApp();
  const nav = useNavigate();
  const [pwOpen, setPwOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    Promise.allSettled([api.me(), refreshFamilySeniors()]).then(([me]) => {
      if (!alive) return;
      if (me.status === "fulfilled") {
        setUser(me.value);
        localStorage.setItem("aayu-user", JSON.stringify(me.value));
      }
      setLoading(false);
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initials = (user?.fullName || "Family Member")
    .split(" ")
    .map((x) => x[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const rows = [
    ["Full name", user?.fullName || "-"],
    ["Email", user?.email || "-"],
    ["Mobile number", user?.phone ? `+91 ${user.phone}` : "-"],
    ["Role", "Family Member"],
    ["Preferred language", langLabel(user?.preferredLanguage)],
  ];

  return (
    <FamilyShell>
      <div>
        <h2 className="text-3xl font-black">My Profile</h2>
        <p className="text-muted mt-1">
          Your family account and the seniors connected with you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        <section className="card">
          <div className="flex items-center gap-4">
            <span className="w-16 h-16 rounded-full bg-teal text-white grid place-items-center text-2xl font-black">
              {initials}
            </span>
            <div>
              <h3 className="text-2xl font-black">{user?.fullName || "Family Member"}</h3>
              <p className="text-muted">{user?.email || ""}</p>
            </div>
          </div>

          <div className="mt-5">
            {rows.map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between gap-4 py-3 border-b last:border-0"
              >
                <span className="text-muted">{k}</span>
                <b className="text-right">{v}</b>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-6 flex-wrap">
            <button className="btn-orange flex-1" onClick={() => setPwOpen(true)}>
              Change Password
            </button>
            <button
              className="btn-outline flex-1"
              onClick={async () => {
                await logout();
                nav("/login");
              }}
            >
              Logout
            </button>
          </div>
        </section>

        <section className="card">
          <h3 className="text-2xl font-black">Connected seniors</h3>
          <p className="text-muted mt-1">
            Seniors who approved your connection request.
          </p>

          <div className="space-y-4 mt-5">
            {loading && <p className="text-muted">Loading...</p>}
            {!loading && !familySeniors.length && (
              <div className="bg-ice rounded-[18px] p-5">
                <b>No senior connected yet</b>
                <p className="text-muted mt-1">
                  Tap <b>+ Connect with Senior</b> at the top and enter the
                  6-digit code from your senior.
                </p>
              </div>
            )}
            {familySeniors.map((x) => (
              <div key={x.relationshipId} className="bg-ice rounded-[18px] p-5">
                <div className="flex justify-between gap-3 flex-wrap items-start">
                  <div>
                    <b className="text-lg">{x.seniorName}</b>
                    <p className="text-muted">
                      {relationLabel(x.relationship)}
                      {x.seniorCity ? ` · ${x.seniorCity}` : ""}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-black px-3 py-1 rounded-full ${
                      x.status === "APPROVED"
                        ? "bg-green-100 text-green-800"
                        : x.status === "PENDING"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {x.status}
                  </span>
                </div>
                <p className="text-muted text-sm mt-3">
                  Profile: {x.canViewProfile ? "View" : "None"} · Appointments:{" "}
                  {x.canViewAppointments ? "View" : "None"} · Medicines:{" "}
                  {x.canViewMedicines ? "View" : "None"} · Health records:{" "}
                  {x.canViewHealthRecords ? "View" : "None"}
                </p>
                {x.status === "APPROVED" && (
                  <button
                    className="btn-teal mt-4 !min-h-[46px]"
                    onClick={() => {
                      chooseSenior(x.seniorId);
                      say(`Viewing ${x.seniorName}`);
                      nav("/family");
                    }}
                  >
                    View {x.seniorName.split(" ")[0]}'s care
                  </button>
                )}
                {x.status === "PENDING" && (
                  <p className="text-muted mt-3">
                    Waiting for senior approval from Family &amp; Access.
                  </p>
                )}
              </div>
            ))}
          </div>

          <Link to="/family" className="font-extrabold text-teal inline-block mt-5">
            ← Back to Home
          </Link>
        </section>
      </div>

      <ChangePasswordModal open={pwOpen} onClose={() => setPwOpen(false)} />
    </FamilyShell>
  );
}
