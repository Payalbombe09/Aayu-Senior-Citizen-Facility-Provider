import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { LangSwitch } from "../../components/LanguageSwitch.jsx";
import { Logo } from "../../components/Logo.jsx";
import parentsLoginImg from "../../assets/parents-login.jpg";
import parentsFamilyImg from "../../assets/parents-family.jpg";
import doctorImg from "../../assets/doctor-login.jpg";
import adminImg from "../../assets/admin-login.jpg";
import { api, saveAuth } from "../../services/api.js";

export function Login() {
  const { setUser, say, t } = useApp();
  const nav = useNavigate();
  const [role, setRole] = useState("Senior");
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    const v = id.trim().replace(/^\+91/, "");
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^[6-9]\d{9}$/.test(v);
    if (!ok) return setErr("Enter a valid email or 10-digit mobile number.");
    if (!pw) return setErr("Enter your password.");
    const backendRole =
      role === "Senior"
        ? "SENIOR"
        : role === "Family Member"
          ? "FAMILY_MEMBER"
          : role === "Doctor"
            ? "DOCTOR"
            : "ADMIN";
    setBusy(true);
    try {
      const res = await api.login({
        identifier: v,
        password: pw,
        role: backendRole,
      });
      saveAuth(res);
      setUser(res.user);
      say("Welcome, " + (res.user?.fullName || role));
      nav(
        res.user?.role === "SENIOR"
          ? "/senior"
          : res.user?.role === "FAMILY_MEMBER"
            ? "/family"
            : res.user?.role === "DOCTOR"
              ? "/doctor"
              : "/admin",
      );
    } catch (error) {
      setErr(error.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="grid lg:grid-cols-2 min-h-screen">
      <section className="relative text-white min-h-[520px] lg:min-h-screen overflow-hidden">
<img
  src={role === "Family Member" ? parentsFamilyImg : role === "Doctor" ? doctorImg : role === "Admin" ? adminImg : parentsLoginImg}
  alt="Elderly parents using Aayu"
  className={`absolute inset-y-0 max-w-none h-full object-cover ${
    role === "Family Member" ? "-left-[35%] w-[170%]" : "-left-[18%] w-[136%]"
  }`}
/>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg,rgba(6,54,61,.68) 0%,rgba(6,54,61,.04) 34%,rgba(6,54,61,.06) 56%,rgba(6,54,61,.9) 100%)",
          }}
        ></div>
        <div className="relative p-10">
          <Logo white />
        </div>
        <div className="absolute left-10 right-10 bottom-10">
          <h1 className="text-4xl font-extrabold leading-tight max-w-[520px]">
  {role === "Senior" && "Welcome back."}
  {role === "Family Member" && "Care for your parents, wherever you are."}
  {role === "Doctor" && "Welcome, Doctor. Your patients are waiting."}
  {role === "Admin" && "Welcome, Admin. Everything under control."}
</h1>
<div className="w-14 h-[3px] bg-orange rounded-full mt-5"></div>
<p className="mt-4 text-white/90 max-w-[520px]">
  {role === "Senior" && "Your medicines, appointments and family — all in one safe place."}
  {role === "Family Member" && "Medicines, doctor appointments, health records and emergency alerts — connected in one trusted place."}
  {role === "Doctor" && "See your appointment requests, today's schedule and patient updates."}
  {role === "Admin" && "Manage doctors, nursing services and emergency alerts from one panel."}
</p>
          <div className="flex items-stretch gap-5 flex-wrap mt-7">
            <div className="flex items-center gap-3 pr-5 border-r border-white/30">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="8" r="3.2" />
                <path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S13.9 16 14.5 19" />
                <circle cx="17" cy="9" r="2.6" />
                <path d="M16 14.7c2.3.2 4 1.6 4.5 4.3" />
              </svg>
              <span className="text-sm font-semibold leading-snug">
                Family-controlled
                <br />
                access
              </span>
            </div>
            <div className="flex items-center gap-3 pr-5 border-r border-white/30">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3l7 2.5V11c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V5.5L12 3z" />
                <path d="M9 11.5l2.2 2.2L15.5 9.5" />
              </svg>
              <span className="text-sm font-semibold leading-snug">
                Doctor
                <br />
                verified
              </span>
            </div>
            <div className="flex items-center gap-3">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 3h-15L6 16z" />
                <path d="M10 21a2.2 2.2 0 0 0 4 0" />
              </svg>
              <span className="text-sm font-semibold leading-snug">
                Emergency
                <br />
                alerts
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="relative flex items-center justify-center p-6">
        <div className="absolute top-6 right-6">
          <LangSwitch />
        </div>
        <form
          onSubmit={submit}
          className="w-full max-w-[500px] bg-white rounded-[22px] p-8 shadow-lg"
        >
          <h2 className="text-3xl font-black">{t.loginTitle}</h2>
          <p className="text-muted mt-2">{t.chooseRole}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-ice rounded-2xl p-1.5 mt-6">
            {["Senior", "Family Member", "Doctor", "Admin"].map((r) => (
              <button
                type="button"
                key={r}
                onClick={() => { setRole(r); setErr(""); }}
                className={`min-h-[48px] rounded-xl font-extrabold text-sm ${role === r ? "bg-teal text-white" : "text-muted"}`}
              >
                {r === "Senior"
                  ? t.senior
                  : r === "Family Member"
                    ? t.familyMember
                    : r === "Doctor"
                      ? t.doctor
                      : t.admin}
              </button>
            ))}
          </div>
          <label className="label mt-6">{t.mobileEmail}</label>
          <input
            className="input"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder={t.mobilePh}
          />
          <label className="label mt-5">{t.password}</label>
          <div className="relative">
            <input
              className="input pr-14"
              type={show ? "text" : "password"}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder={t.passwordPh}
            />
            <button
              type="button"
              aria-label={show ? "Hide password" : "Show password"}
              className={`absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center ${show ? "text-teal" : "text-gray-500 hover:text-teal"}`}
              onClick={() => setShow(!show)}
            >
              <svg
                className="block shrink-0"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
          <div className="flex justify-between items-center mt-4 flex-wrap gap-3">
            <label className="font-bold flex gap-2 items-center">
              <input type="checkbox" className="w-5 h-5 accent-[#0B5D68]" />
              {t.remember}
            </label>
            <button
              type="button"
              className="text-teal font-extrabold"
              onClick={() => say("Password reset link will be sent")}
            >
              {t.forgot}
            </button>
          </div>
          {err && (
            <p className="bg-red-100 text-red-700 font-bold rounded-xl p-3 mt-4">
              ⚠ {err}
            </p>
          )}
          <button className="btn-orange w-full mt-6" disabled={busy}>
            {busy ? "Logging in..." : t.login}
          </button>
          {role !== "Admin" && (
            <p className="text-center text-muted mt-5">
              {t.newHere}{" "}
              <Link className="text-teal font-black" to="/register">
                {t.register}
              </Link>
            </p>
          )}
          <Link
            className="block text-center font-extrabold text-muted mt-4"
            to="/"
          >
            {t.backHome}
          </Link>
        </form>
      </section>
    </div>
  );
}

