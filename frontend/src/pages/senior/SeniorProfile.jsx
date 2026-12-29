import React, { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { Shell } from "../../components/SeniorHeader.jsx";
import { Modal, statusPill } from "../../components/Modal.jsx";
import { api } from "../../services/api.js";

export function Profile() {
  const { t, user, contacts, setContacts, say } = useApp();
  const [tab, setTab] = useState("profile");
  const [edit, setEdit] = useState(false);
  const [code, setCode] = useState("");
  const [requests, setRequests] = useState([]);
  const [familyLoading, setFamilyLoading] = useState(false);
  const [manage, setManage] = useState(null);
  const details = [
    ["Date of birth", "12 March 1952 (73 years)"],
    ["Gender", "Female"],
    ["Address", "House No. 12, Shanti Niwas, MG Road"],
    ["Landmark", "Near Ganesh Temple"],
    ["City", "Pune"],
    ["District", "Pune"],
    ["State", "Maharashtra"],
    ["Pincode", "411001"],
    ["Blood group", "B+"],
    ["Medical conditions", "Type 2 Diabetes, High Blood Pressure"],
  ];
  const relationLabel = (r) => ({ SON: "Son", DAUGHTER: "Daughter", HUSBAND: "Husband", WIFE: "Wife", DAUGHTER_IN_LAW: "Daughter-in-law", SON_IN_LAW: "Son-in-law", BROTHER: "Brother", SISTER: "Sister", OTHER: "Family" }[r] || r);
  const accessOf = (x) => ({
    Profile: x.canViewProfile ? "View" : "None",
    Appointments: x.canViewAppointments ? "View" : "None",
    Medicines: x.canViewMedicines ? "View" : "None",
    "Health Records": x.canViewHealthRecords ? "View" : "None",
  });
  const loadRequests = async () => {
    setFamilyLoading(true);
    try {
      setRequests(await api.seniorFamilyRequests());
    } catch (error) {
      say(error.message);
    } finally {
      setFamilyLoading(false);
    }
  };
  useEffect(() => {
    if (tab === "family") loadRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);
  const generateCode = async () => {
    try {
      const res = await api.generateConnectionCode();
      setCode(res.code.replace(/(\d{3})(\d{3})/, "$1 $2"));
      say("New connection code generated. Valid for 10 minutes.");
    } catch (error) {
      say(error.message);
    }
  };
  const connectedMembers = requests.filter((x) => x.status === "APPROVED");
  const pendingRequests = requests.filter((x) => x.status === "PENDING");
  const addContact = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const phone = (f.get("phone") || "").replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(phone))
      return say("Enter a valid 10-digit mobile number");
    setContacts([
      ...contacts,
      {
        id: Date.now(),
        name: f.get("name"),
        rel: f.get("rel"),
        phone: "+91 " + phone,
      },
    ]);
    e.target.reset();
    say("Emergency contact added");
  };
  return (
    <Shell>
      <div className="flex gap-3 flex-wrap">
        {[
          ["profile", "👤 " + t.profileEmerg],
          ["family", "👨‍👩‍👧 " + t.familyAccess],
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
      {tab === "profile" ? (
        <div className="grid md:grid-cols-2 gap-6 items-start">
          <section className="card">
            <div className="flex justify-between gap-3">
              <h2 className="text-2xl font-black">{t.personal}</h2>
              {!edit && (
                <button
                  className="btn-outline !min-h-[44px]"
                  onClick={() => setEdit(true)}
                >
                  Edit
                </button>
              )}
            </div>
            <p className="text-muted mt-3">Senior account</p>
            <h3 className="text-xl font-black">{user?.fullName || "Senior"}</h3>
            <p className="text-muted">{user?.phone ? "+91 " + user.phone : user?.email || ""}</p>
            {edit ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setEdit(false);
                  say("Profile updated successfully");
                }}
                className="space-y-4 mt-5"
              >
                {details.map(([k, v]) => (
                  <div key={k}>
                    <label className="label">{k}</label>
                    <input className="input" defaultValue={v} />
                  </div>
                ))}
                <div className="flex gap-3">
                  <button className="btn-orange flex-1">Save Changes</button>
                  <button
                    type="button"
                    className="btn-outline flex-1"
                    onClick={() => setEdit(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-4">
                {details.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex justify-between gap-4 py-3 border-b last:border-0"
                  >
                    <span className="text-muted">{k}</span>
                    <b className="text-right">{v}</b>
                  </div>
                ))}
              </div>
            )}
          </section>
          <section className="card">
            <h2 className="text-2xl font-black">{t.emergContact}</h2>
            <p className="text-muted">
              These people will be called first in an emergency
            </p>
            <div className="space-y-4 mt-5">
              {contacts.map((c) => (
                <div key={c.id} className="bg-ice rounded-[18px] p-5 relative">
                  <button
                    className="btn-red-outline !min-h-[40px] absolute right-4 top-4"
                    onClick={() => {
                      if (confirm("Delete this emergency contact?")) {
                        setContacts(contacts.filter((x) => x.id !== c.id));
                        say("Emergency contact deleted");
                      }
                    }}
                  >
                    Delete
                  </button>
                  <h3 className="font-black text-lg">{c.name}</h3>
                  <p className="text-muted">{c.rel}</p>
                  <p className="text-teal font-black mt-1">📞 {c.phone}</p>
                </div>
              ))}
            </div>
            <h3 className="font-black text-lg mt-7">
              Add family member's number
            </h3>
            <form onSubmit={addContact} className="space-y-4 mt-3">
              <div>
                <label className="label">Name *</label>
                <input
                  name="name"
                  required
                  className="input"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="label">Relationship *</label>
                <select name="rel" required className="input">
                  <option value="">Select</option>
                  {[
                    "Son",
                    "Daughter",
                    "Husband",
                    "Wife",
                    "Daughter-in-law",
                    "Son-in-law",
                  ].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Contact *</label>
                <input
                  name="phone"
                  required
                  className="input"
                  placeholder="+91 10-digit mobile number"
                />
              </div>
              <button className="btn-orange w-full">Add Contact</button>
            </form>
          </section>
        </div>
      ) : (
        <section className="card">
          <h2 className="text-2xl font-black">{t.familyAccess}</h2>
          <div className="bg-ice rounded-[18px] p-6 mt-5 flex justify-between gap-4 flex-wrap items-center">
            <div>
              <p className="text-muted font-bold">
                Your family connection code
              </p>
              <p className="text-4xl font-black text-teal tracking-widest">
                {code || "— — —"}
              </p>
              <p className="text-muted">
                Share this code with your family member. It expires in 10
                minutes.
              </p>
            </div>
            <button className="btn-orange" onClick={generateCode}>
              Generate New Code
            </button>
          </div>
          <h3 className="font-black text-xl mt-7">Connected family members</h3>
          <div className="space-y-4 mt-4">
            {familyLoading && <p className="text-muted">Loading...</p>}
            {!familyLoading && !connectedMembers.length && (
              <p className="text-muted">No family member connected yet. Generate a code and share it with your family member.</p>
            )}
            {connectedMembers.map((m) => (
              <div key={m.relationshipId} className="bg-ice rounded-[18px] p-5 flex gap-4 items-center flex-wrap">
                <span className="w-12 h-12 rounded-full bg-white text-teal grid place-items-center font-black">
                  {m.familyName.split(" ").map((x) => x[0]).slice(0, 2).join("")}
                </span>
                <div className="flex-1">
                  <b>{m.familyName}</b>
                  <p className="text-muted">{relationLabel(m.relationship)}{m.familyPhone ? ` · +91 ${m.familyPhone}` : ""}</p>
                  <p className="text-muted text-sm">
                    {Object.entries(accessOf(m)).map(([k, v]) => k + ": " + v).join(" · ")}
                  </p>
                </div>
                <button className="btn-outline !min-h-[46px]" onClick={() => setManage({ id: m.relationshipId, name: m.familyName, access: accessOf(m) })}>
                  Manage Access
                </button>
                <button
                  className="btn-red-outline !min-h-[46px]"
                  onClick={async () => {
                    if (!confirm("Revoke family access?")) return;
                    try {
                      await api.rejectFamilyRequest(m.relationshipId);
                      await loadRequests();
                      say("Family access revoked");
                    } catch (error) { say(error.message); }
                  }}
                >
                  Revoke
                </button>
              </div>
            ))}
          </div>
          <h3 className="font-black text-xl mt-7">Pending requests</h3>
          <div className="space-y-4 mt-4">
            {pendingRequests.map((r) => (
              <div key={r.relationshipId} className="bg-ice rounded-[18px] p-5 flex justify-between gap-4 flex-wrap items-center">
                <b>{r.familyName} — {relationLabel(r.relationship)} wants to connect</b>
                <div className="flex gap-3">
                  <button
                    className="btn-orange !min-h-[46px]"
                    onClick={async () => {
                      try {
                        await api.approveFamilyRequest(r.relationshipId);
                        await loadRequests();
                        say("Family member connected");
                      } catch (error) { say(error.message); }
                    }}
                  >
                    Approve
                  </button>
                  <button
                    className="btn-red-outline !min-h-[46px]"
                    onClick={async () => {
                      try {
                        await api.rejectFamilyRequest(r.relationshipId);
                        await loadRequests();
                        say("Request rejected");
                      } catch (error) { say(error.message); }
                    }}
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
            {!pendingRequests.length && (
              <p className="text-muted text-center py-4">No pending requests</p>
            )}
          </div>
        </section>
      )}
      {manage && (
        <Modal
          title={"Manage Access — " + manage.name}
          onClose={() => setManage(null)}
        >
          {Object.keys(manage.access).map((k) => (
            <div
              key={k}
              className="flex justify-between items-center gap-3 py-3 border-b last:border-0 flex-wrap"
            >
              <b>{k}</b>
              <div className="flex gap-2">
                {["None", "View", "Edit"].map((v) => (
                  <button
                    key={v}
                    onClick={() =>
                      setManage({
                        ...manage,
                        access: { ...manage.access, [k]: v },
                      })
                    }
                    className={`btn !min-h-[42px] !px-4 ${manage.access[k] === v ? "bg-teal text-white" : "bg-ice"}`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="flex gap-3 mt-6">
            <button
              className="btn-orange flex-1"
              onClick={async () => {
                try {
                  await api.updateFamilyPermissions(manage.id, {
                    canViewProfile: manage.access.Profile !== "None",
                    canViewAppointments: manage.access.Appointments !== "None",
                    canViewMedicines: manage.access.Medicines !== "None",
                    canViewHealthRecords: manage.access["Health Records"] !== "None",
                  });
                  await loadRequests();
                  setManage(null);
                  say("Access updated");
                } catch (error) { say(error.message); }
              }}
            >
              Save Access
            </button>
            <button
              className="btn-outline flex-1"
              onClick={() => setManage(null)}
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </Shell>
  );
}

const FAQ = {
  Senior: [
    [
      "How do I mark my medicine as taken?",
      "Open Home, see the Medicine reminders card, and tap Mark as Taken.",
    ],
    [
      "How do I book a doctor appointment?",
      "Open Dr. Appointments, Find a Doctor, choose a doctor, tap Book Appointment, select date and time, then Confirm Booking.",
    ],
    [
      "How does the SOS button work?",
      "Tap SOS Emergency on Home and confirm. Family and admin are notified and an ambulance is requested.",
    ],
    [
      "How do I connect my family member?",
      "Open Family, Family & Access, share your connection code, then approve their request.",
    ],
    [
      "How do I upload a health record?",
      "Open HealthCare, Health Records tab, Upload Record, choose the file, add a title and Upload.",
    ],
    [
      "How do I change the language?",
      "Tap English / हिन्दी / मराठी at the top right of any page.",
    ],
  ],
  "Family Member": [
    [
      "How do I connect with my senior?",
      "Enter the senior's connection code while registering and wait for senior approval.",
    ],
    [
      "What can I see about my senior?",
      "It depends on access given by the senior: None, View or Edit per section.",
    ],
    [
      "How will I know about an SOS?",
      "An SOS banner and alert appear on your dashboard immediately.",
    ],
    [
      "Can I book an appointment for my senior?",
      "Yes, if the senior gave you Edit access for Appointments.",
    ],
  ],
  Doctor: [
    [
      "How do I accept an appointment request?",
      "Open Dashboard, Appointment Requests, and tap Accept.",
    ],
    [
      "How do I set my available timings?",
      "Open Profile & Availability, set days and time slots, then Save.",
    ],
    [
      "Why is my account pending?",
      "New doctors need admin approval before seniors can book them.",
    ],
    [
      "How do I add consultation notes?",
      "Open Appointments, select the appointment, write notes, and mark Completed.",
    ],
  ],
};
