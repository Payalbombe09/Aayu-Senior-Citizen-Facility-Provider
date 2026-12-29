import React, { createContext, useContext, useEffect, useState } from "react";
import { T } from "../i18n/translations.js";
import { seedDoctors, seedNursing } from "../data/sampleData.js";
import { api, clearAuth, hasToken, savedUser } from "../services/api.js";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function Provider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem("aayu-lang") || "en");
  const [user, setUser] = useState(savedUser());
  const [toast, setToast] = useState("");
  const [meds, setMeds] = useState([
    {
      id: 1,
      name: "Metformin 500 mg",
      qty: "1 tablet",
      times: ["8:00 AM", "8:00 PM"],
      freq: "Daily",
    },
    {
      id: 2,
      name: "Vitamin D3 1000 IU",
      qty: "1 capsule",
      times: ["1:00 PM"],
      freq: "Daily",
    },
    {
      id: 3,
      name: "Atorvastatin 10 mg",
      qty: "1 tablet",
      times: ["9:30 PM"],
      freq: "Daily",
    },
  ]);
  const [doses, setDoses] = useState([
    {
      id: 1,
      time: "8:00 AM",
      name: "Metformin 500 mg",
      qty: "1 tablet · After breakfast",
      status: "Taken",
    },
    {
      id: 2,
      time: "1:00 PM",
      name: "Vitamin D3 1000 IU",
      qty: "1 capsule · After lunch",
      status: "Pending",
    },
    {
      id: 3,
      time: "8:00 PM",
      name: "Metformin 500 mg",
      qty: "1 tablet · After dinner",
      status: "Pending",
    },
    {
      id: 4,
      time: "9:30 PM",
      name: "Atorvastatin 10 mg",
      qty: "1 tablet · Before sleep",
      status: "Missed",
    },
  ]);
  const [records, setRecords] = useState([
    {
      id: 1,
      title: "Blood Test Report",
      meta: "12 Dec 2026 · PDF · Uploaded by Dr. Meera Sharma",
      type: "PDF",
    },
    { id: 2, title: "Knee X-Ray", meta: "28 Nov 2026 · Image", type: "Image" },
    { id: 3, title: "ECG Report", meta: "15 Nov 2026 · PDF", type: "PDF" },
    {
      id: 4,
      title: "Prescription — Dr. Meera Sharma",
      meta: "10 Nov 2026 · PDF",
      type: "PDF",
    },
  ]);
  const [appts, setAppts] = useState([
    {
      id: 1,
      doc: "Dr. Meera Sharma",
      spec: "Cardiologist",
      when: "Fri, 25 Dec · 11:30 AM",
      reason: "Consultation",
      status: "Pending",
      upcoming: true,
    },
    {
      id: 2,
      doc: "Dr. Meera Sharma",
      spec: "Cardiologist",
      when: "Fri, 25 Dec · 12:00 PM",
      reason: "Consultation",
      status: "Pending",
      upcoming: true,
    },
    {
      id: 3,
      doc: "Dr. Rahul Deshpande",
      spec: "Cardiology",
      when: "Fri, 25 Dec · 4:30 PM",
      reason: "Consultation",
      status: "Confirmed",
      upcoming: true,
    },
    {
      id: 4,
      doc: "Dr. Rahul Deshpande",
      spec: "General Physician",
      when: "Thu, 18 Dec · 9:30 AM",
      reason: "Routine check-up",
      status: "Completed",
      upcoming: false,
    },
    {
      id: 5,
      doc: "Dr. Sunita Joshi",
      spec: "Orthopaedic",
      when: "Sun, 14 Dec · 11:00 AM",
      reason: "Knee pain check-up",
      status: "Cancelled",
      upcoming: false,
    },
  ]);
  const [contacts, setContacts] = useState([
    { id: 1, name: "Priya Joshi", rel: "Daughter", phone: "+91 98220 67890" },
    { id: 2, name: "Amit Joshi", rel: "Son", phone: "+91 98225 12345" },
  ]);
  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Priya Joshi",
      rel: "Daughter",
      access: {
        Profile: "View",
        Appointments: "Edit",
        Medicines: "View",
        "Health Records": "View",
      },
    },
    {
      id: 2,
      name: "Amit Joshi",
      rel: "Son",
      access: {
        Profile: "View",
        Appointments: "View",
        Medicines: "None",
        "Health Records": "None",
      },
    },
  ]);
  const [pending, setPending] = useState([
    { id: 1, name: "Sneha Joshi", rel: "Daughter-in-law" },
  ]);
  const [doctorRequests, setDoctorRequests] = useState([
    { id: 1, name: "Ramesh Kulkarni", age: 72, reason: "Chest pain follow-up", when: "Today · 10:30 AM", comment: "Pain since morning, please check", status: "Pending" },
    { id: 2, name: "Sunita Deshmukh", age: 68, reason: "BP check-up", when: "Today · 11:00 AM", comment: "", status: "Pending" },
    { id: 3, name: "Vinayak Joshi", age: 75, reason: "Diabetes review", when: "Today · 5:30 PM", comment: "", status: "Pending" },
    { id: 4, name: "Shobha Joshi", age: 73, reason: "Routine check-up", when: "Today · 9:30 AM", comment: "", status: "Completed", notes: "BP 120/80, sugar normal. Continue same medicines. Next visit after 1 month." },
    { id: 5, name: "Anil Pawar", age: 70, reason: "ECG review", when: "Today · 12:00 PM", comment: "", status: "Completed", notes: "ECG normal. Continue treatment, review after 2 weeks." },
    { id: 6, name: "Prakash Jadhav", age: 74, reason: "Knee pain", when: "Today · 8:30 AM", comment: "", status: "Rejected" },
    { id: 7, name: "Kamal Shinde", age: 69, reason: "Fever and cold", when: "Today · 4:00 PM", comment: "", status: "Cancelled" },
  ]);
  const [doctorNotifs, setDoctorNotifs] = useState([
    { id: 1, type: "Appointment", msg: "New appointment request from Ramesh Kulkarni for today, 10:30 AM", time: "10 min ago", read: false },
    { id: 2, type: "Appointment", msg: "Sunita Deshmukh booked an appointment for today, 11:00 AM", time: "1 hour ago", read: false },
    { id: 3, type: "Schedule", msg: "Your availability for Saturday was updated successfully", time: "Yesterday", read: false },
    { id: 4, type: "Medicine Update", msg: "Shobha Joshi marked her morning medicine as taken", time: "Yesterday", read: false },
    { id: 5, type: "Appointment", msg: "You approved the appointment of Anil Pawar", time: "2 days ago", read: true },
  ]);
  const [familyNotifs, setFamilyNotifs] = useState([
    { id: 1, type: "Medicine", msg: "Shobha ji took her morning medicine (Metformin 500 mg)", time: "Today, 8:05 AM", read: false },
    { id: 2, type: "Appointment", msg: "Appointment with Dr. Rahul Deshpande confirmed for Fri, 25 Dec, 4:30 PM", time: "Yesterday", read: false },
    { id: 3, type: "Medicine", msg: "Shobha ji missed her night medicine (Atorvastatin 10 mg)", time: "Yesterday, 9:45 PM", read: false },
    { id: 4, type: "Health Record", msg: "New Blood Test Report was uploaded for Shobha ji", time: "12 Dec", read: true },
  ]);
  const [viewingSenior, setViewingSenior] = useState("Shobha (Mother)");
  const [familySeniors, setFamilySeniors] = useState([]);
  const [selectedSeniorId, setSelectedSeniorId] = useState(
    () => Number(localStorage.getItem("aayu-selected-senior")) || null,
  );
  const [sos, setSos] = useState(false);
  const say = (m) => {
    setToast(m);
    setTimeout(() => setToast(""), 3200);
  };
  const changeLang = (l) => {
    setLang(l);
    localStorage.setItem("aayu-lang", l);
    // Save the choice in the backend also, when logged in.
    if (hasToken()) api.updateLanguage(l).catch(() => {});
  };
  const logout = async () => {
    try {
      await api.logout();
    } catch {
      clearAuth();
    }
    setUser(null);
  };
  // On page load, confirm the saved login with GET /api/v1/me.
  // If the access token expired, api.js refreshes it automatically.
  useEffect(() => {
    if (!hasToken()) return;
    api
      .me()
      .then((me) => {
        setUser(me);
        localStorage.setItem("aayu-user", JSON.stringify(me));
      })
      .catch(() => {
        clearAuth();
        setUser(null);
      });
  }, []);
  const refreshFamilySeniors = async () => {
    if (!hasToken()) return [];
    try {
      const list = await api.familySeniors();
      setFamilySeniors(list);
      const approved = list.filter((x) => x.status === "APPROVED");
      setSelectedSeniorId((old) => {
        const next = approved.some((x) => x.seniorId === old)
          ? old
          : approved[0]?.seniorId || null;
        if (next) localStorage.setItem("aayu-selected-senior", String(next));
        return next;
      });
      return list;
    } catch {
      return [];
    }
  };
  useEffect(() => {
    if (user?.role === "FAMILY_MEMBER") refreshFamilySeniors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, user?.role]);
  const selectedSenior =
    familySeniors.find(
      (x) => x.seniorId === selectedSeniorId && x.status === "APPROVED",
    ) ||
    familySeniors.find((x) => x.status === "APPROVED") ||
    null;
  const chooseSenior = (seniorId) => {
    setSelectedSeniorId(seniorId);
    localStorage.setItem("aayu-selected-senior", String(seniorId));
  };
  const v = {
    lang,
    setLang: changeLang,
    t: T[lang],
    user,
    setUser,
    logout,
    toast,
    say,
    meds,
    setMeds,
    doses,
    setDoses,
    records,
    setRecords,
    appts,
    setAppts,
    contacts,
    setContacts,
    members,
    setMembers,
    pending,
    setPending,
    sos,
    setSos,
    doctorRequests,
    setDoctorRequests,
    doctorNotifs,
    setDoctorNotifs,
    familyNotifs,
    setFamilyNotifs,
    viewingSenior,
    setViewingSenior,
    familySeniors,
    refreshFamilySeniors,
    selectedSenior,
    chooseSenior,
    doctors: seedDoctors,
    nursing: seedNursing,
  };
  return (
    <Ctx.Provider value={v}>
      {children}
      {toast && (
        <div className="fixed left-1/2 bottom-7 -translate-x-1/2 bg-teal-dark text-white font-extrabold px-6 py-4 rounded-2xl shadow-xl z-[99]">
          {toast}
        </div>
      )}
    </Ctx.Provider>
  );
}

