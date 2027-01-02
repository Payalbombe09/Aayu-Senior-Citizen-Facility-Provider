import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { Shell } from "../../components/SeniorHeader.jsx";
import { FamilyShell } from "../../components/FamilyHeader.jsx";
import { DoctorShell } from "../../components/DoctorHeader.jsx";

const FAQ = {
  Senior: [
    [
      "How do I mark my medicine as taken?",
      "Open HealthCare, go to Medicine & Reminders, and tap Mark as Taken next to your medicine. Your family can see that you took it.",
    ],
    [
      "How do I book a doctor appointment?",
      "Open Dr. Appointments, choose Find a Doctor, select your doctor, pick a date and time, write your reason, and tap Confirm Booking. You will see the status in My Appointments.",
    ],
    [
      "How does the SOS button work?",
      "On your Home page, tap the red SOS Emergency button and confirm. Your family members and the Aayu admin are notified immediately.",
    ],
    [
      "How do I connect my family member?",
      "Open Family & Access in your profile, generate your 6-digit connection code, and share it with your family member. When they send a request, approve it from the same page.",
    ],
    [
      "How do I upload a health record?",
      "Open HealthCare, go to the Health Records tab, tap Upload Record, choose your file, give it a title, and tap Upload.",
    ],
    [
      "How do I change the language?",
      "Use the English | हिन्दी | मराठी switch at the top of any page. The full page changes instantly and your choice is saved.",
    ],
  ],
  "Family Member": [
    [
      "How do I connect with my senior?",
      "Ask your senior to generate a 6-digit connection code from their Family & Access page. Then tap Connect with Senior, enter the code and your relationship, and wait for the senior to approve.",
    ],
    [
      "What can I see about my senior?",
      "Only what your senior allows. They control your access for Profile, Appointments, Medicines and Health Records from their Family & Access page.",
    ],
    [
      "How will I know about an SOS alert?",
      "If your senior has enabled SOS notifications for you, an alert appears on your Home page as soon as they press SOS.",
    ],
    [
      "Can I book an appointment for my senior?",
      "Yes, if your senior has given you appointment access. Open Dr. Appointments, choose a doctor, date and time, and confirm the booking.",
    ],
    [
      "Why can I not edit medicines?",
      "Your access may be View only. Ask your senior to change your medicine access from their Family & Access page.",
    ],
  ],
  Doctor: [
    [
      "How do I accept an appointment request?",
      "Open your Dashboard or Appointments page, go to the Requested tab, and tap Approve. The senior will see the confirmed status.",
    ],
    [
      "How do I set my available timings?",
      "Open Profile & Availability, go to the Availability tab, switch on your working days, add your time slots, and save. Seniors can book only these slots.",
    ],
    [
      "Why can I not login after registration?",
      "New doctor accounts need admin approval first. Once the admin approves your account, you can login normally.",
    ],
    [
      "How do I add consultation notes?",
      "Open Appointments, go to the Completed tab, open the appointment, and write your notes. The senior can read them.",
    ],
  ],
};

export function Help() {
  const { t, say, user } = useApp();
  const startRole =
    user?.role === "FAMILY_MEMBER"
      ? "Family Member"
      : user?.role === "DOCTOR"
        ? "Doctor"
        : "Senior";
  const [role, setRole] = useState(startRole);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(0);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const list = FAQ[role].filter(([question, answer]) =>
    (question + " " + answer).toLowerCase().includes(q.trim().toLowerCase()),
  );

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!subject.trim()) next.subject = "This field is required.";
    if (!message.trim()) next.message = "This field is required.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
    setSubject("");
    setMessage("");
    say("Your message has been sent to the admin.");
  };

  const content = (
    <>
      <div className="flex justify-between gap-4 flex-wrap items-end">
        <div>
          <h1 className="text-4xl font-black text-teal">{t.helpTitle}</h1>
          <p className="text-muted mt-1">
            Find answers to common questions, or contact our support team.
          </p>
        </div>
        <input
          className="input sm:w-[380px]"
          placeholder="Search manual..."
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(0);
          }}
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
            className={`btn min-w-[170px] ${
              role === r
                ? "bg-teal text-white"
                : "bg-white border-2 border-teal text-ink"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
        <section className="card">
          <h2 className="text-2xl font-black">{t.commonQ}</h2>
          {list.map(([question, answer], i) => (
            <div key={question} className="border-b last:border-0">
              <button
                className="w-full flex justify-between gap-4 py-4 font-extrabold text-left"
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {question}
                <span className="text-teal">{open === i ? "⌃" : "⌄"}</span>
              </button>
              {open === i && <p className="text-muted pb-4">{answer}</p>}
            </div>
          ))}
          {!list.length && (
            <p className="text-muted text-center py-8">
              No matching questions found.
            </p>
          )}
        </section>

        <section className="card">
          <h2 className="text-2xl font-black">{t.contactSupport}</h2>
          <p className="text-muted mt-1">
            Your message goes to the Aayu admin.
          </p>
          {sent ? (
            <div className="text-center py-8">
              <p className="font-black">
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
            <form className="space-y-4 mt-5" onSubmit={submit} noValidate>
              <div>
                <label className="label">Subject *</label>
                <input
                  className={`input ${errors.subject ? "border-red-500" : ""}`}
                  placeholder="Write your subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
                {errors.subject && (
                  <p className="text-red-600 text-sm font-bold mt-1">
                    {errors.subject}
                  </p>
                )}
              </div>
              <div>
                <label className="label">Message *</label>
                <textarea
                  rows="5"
                  className={`input py-3 ${errors.message ? "border-red-500" : ""}`}
                  placeholder="Describe your problem or question"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                {errors.message && (
                  <p className="text-red-600 text-sm font-bold mt-1">
                    {errors.message}
                  </p>
                )}
              </div>
              <button className="btn-orange w-full">{t.sendMsg}</button>
            </form>
          )}
        </section>
      </div>
    </>
  );

  if (user?.role === "FAMILY_MEMBER")
    return <FamilyShell>{content}</FamilyShell>;
  if (user?.role === "DOCTOR") return <DoctorShell>{content}</DoctorShell>;
  return <Shell>{content}</Shell>;
}
