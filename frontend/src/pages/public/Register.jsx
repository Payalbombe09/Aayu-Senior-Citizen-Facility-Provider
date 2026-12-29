import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { LangSwitch } from "../../components/LanguageSwitch.jsx";
import { Logo } from "../../components/Logo.jsx";
import parentsImg from "../../assets/parents.jpg";
import { api, saveAuth } from "../../services/api.js";


// This component is outside Register on purpose. If it is created inside
// Register, React makes a new component on every render and the typed
// value disappears when the user moves to the next field.
function Field({ label, name, type = "text", req, ph, span, max, error, onCheck }) {
  return (
    <div className={span ? "sm:col-span-2" : ""}>
      <label className="label">
        {label}
        {req && <span className="text-red-600"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={req}
        placeholder={ph}
        max={max}
        className={`input ${error ? "!border-red-500" : ""}`}
        onBlur={(e) => onCheck(name, e.target.value, e.target.form)}
      />
      {error && <p className="text-red-600 font-bold text-sm mt-1">{error}</p>}
    </div>
  );
}

export function Register() {
  const { t, say } = useApp();
  const nav = useNavigate();
  const [role, setRole] = useState("Senior");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const [fieldErr, setFieldErr] = useState({});
  const [busy, setBusy] = useState(false);

  // Check one field as soon as the user leaves it, so a mistake is
  // seen immediately — not after filling the full form.
  const checkField = (name, value, form) => {
    const v = (value || "").trim();
    let msg = "";
    if (name === "mobile") {
      const digits = v.replace(/\D/g, "").slice(-10);
      if (!/^[6-9]\d{9}$/.test(digits))
        msg = "Enter a valid 10-digit mobile number.";
    } else if (name === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        msg = "Enter a valid email. Email is required.";
    } else if (name === "password") {
      if (v.length < 8) msg = "Password must be at least 8 characters.";
    } else if (name === "confirm") {
      const pw = form?.elements?.password?.value || "";
      if (v !== pw) msg = "Passwords do not match.";
    } else if (name === "dob") {
      if (!v) msg = "Date of birth is required.";
      else if (new Date(v) >= new Date())
        msg = "Date of birth must be in the past.";
    } else if (name === "pin") {
      if (!/^\d{6}$/.test(v)) msg = "PIN code must be 6 digits.";
    } else if (name === "code") {
      if (!/^\d{6}$/.test(v)) msg = "Enter the 6-digit senior connection code.";
    } else if (name === "fee") {
      if (v && Number(v) < 0) msg = "Consultation fee cannot be negative.";
    } else if (name === "exp") {
      if (v && (Number(v) < 0 || Number(v) > 70))
        msg = "Enter valid experience in years.";
    }
    setFieldErr((old) => ((old[name] || "") === msg ? old : { ...old, [name]: msg }));
    return msg;
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    const form = e.target;
    const f = new FormData(form);
    const get = (name) => (f.get(name) || "").toString().trim();
    const mobile = get("mobile").replace(/\D/g, "").slice(-10);

    // Re-check the main fields before sending to the backend.
    const names = ["mobile", "email", "password", "confirm"];
    if (role === "Senior") names.push("dob", "pin");
    if (role === "Family Member") names.push("code");
    if (role === "Doctor") names.push("fee", "exp");
    for (const name of names) {
      const msg = checkField(name, get(name), form);
      if (msg) {
        form.elements[name]?.focus();
        return setErr(msg);
      }
    }

    const base = {
      fullName: get("name"),
      email: get("email"),
      phone: mobile,
      password: get("password"),
      confirmPassword: get("confirm"),
    };

    setBusy(true);
    try {
      let res;
      if (role === "Senior") {
        const blood = get("blood");
        res = await api.registerSenior({
          ...base,
          dateOfBirth: get("dob"),
          gender: get("gender"),
          address: get("address"),
          landmark: get("landmark") || null,
          city: get("city"),
          district: get("district"),
          state: get("state"),
          pincode: get("pin"),
          bloodGroup: blood && blood !== "Don't know" ? blood : null,
        });
      } else if (role === "Family Member") {
        // Note: backend family registration does not take the senior
        // connection code / relationship yet. That API is still to build,
        // so only the account is created now.
        res = await api.registerFamily({
          ...base,
          address: get("address") || null,
        });
      } else {
        res = await api.registerDoctor({
          ...base,
          specialization: get("spec"),
          qualification: get("qual"),
          experienceYears: get("exp") ? Number(get("exp")) : null,
          registrationNumber: get("reg"),
          clinicName: get("clinic") || null,
          clinicAddress: get("clinicAddress") || null,
          consultationFee: get("fee") ? Number(get("fee")) : null,
        });
      }
      saveAuth(res);
      setDone(true);
    } catch (error) {
      // Form data stays as filled — only the error message shows.
      setErr(error.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="max-w-[1140px] mx-auto px-4 py-6">
      <div className="flex justify-end mb-3">
        <LangSwitch />
      </div>
      <section className="bg-teal text-white rounded-2xl p-8 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <Logo white />
          <h1 className="text-4xl font-black mt-8">
            {role === "Family Member"
              ? t.regFamilyTitle
              : role === "Doctor"
                ? t.regDoctorTitle
                : t.regWelcome}
          </h1>
          <p className="text-white/85 mt-3">
            {role === "Family Member" ? t.regFamilySub : t.fewMinutes}
          </p>
          <p className="font-bold mt-8">🛡️ {t.privateControl}</p>
        </div>
        <img
          src={parentsImg}
          alt="Elderly parents using Aayu"
          className="w-full h-[300px] object-cover rounded-2xl shadow-xl"
        />
      </section>
      <form onSubmit={submit} className="card mt-6">
        <div className="flex justify-between flex-wrap gap-3">
          <Link className="text-teal font-extrabold" to="/login">
            {t.changeRole}
          </Link>
          <span className="pill bg-ice text-teal">{role}</span>
        </div>
        <h2 className="text-3xl font-black mt-4">
          {role === "Senior"
            ? t.senior
            : role === "Family Member"
              ? t.familyMember
              : t.doctor}{" "}
          {t.registration}
        </h2>
        <p className="text-muted mt-1">{t.mandatoryNote}</p>
        <div className="flex gap-2 mt-5 flex-wrap">
          {["Senior", "Family Member", "Doctor"].map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => { setRole(r); setErr(""); setFieldErr({}); }}
              className={`btn ${role === r ? "bg-teal text-white" : "bg-white border-2 border-gray-200"}`}
            >
              {r === "Senior"
                ? t.senior
                : r === "Family Member"
                  ? t.familyMember
                  : t.doctor}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-8 mt-7">
          <div>
            <h3 className="text-teal font-black text-xl mb-4">
              {t.accountDetails}
            </h3>
            <div className="space-y-4">
              <Field label={t.fullName} name="name" req ph="Enter your full name" error={fieldErr.name} onCheck={checkField} />
              <Field
                label={t.mobileNumber}
                name="mobile"
                req
                ph="+91 10-digit mobile number" error={fieldErr.mobile} onCheck={checkField} />
              <Field
                label="Email"
                name="email"
                type="email"
                req
                ph="name@email.com" error={fieldErr.email} onCheck={checkField} />
              <Field
                label={t.password}
                name="password"
                type="password"
                req
                ph="Create a password" error={fieldErr.password} onCheck={checkField} />
              <Field
                label={t.confirmPassword}
                name="confirm"
                type="password"
                req
                ph="Re-enter your password" error={fieldErr.confirm} onCheck={checkField} />
            </div>
          </div>
          <div>
            {role === "Senior" && (
              <>
                <h3 className="text-teal font-black text-xl mb-4">
                  {t.personalAddress}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label={t.dob} name="dob" type="date" req max={new Date(Date.now() - 86400000).toISOString().slice(0, 10)} error={fieldErr.dob} onCheck={checkField} />
                  <div>
                    <label className="label">
                      {t.gender} <span className="text-red-600">*</span>
                    </label>
                    <select name="gender" required className="input">
                      <option value="">{t.select}</option>
                      <option value="Female">{t.female}</option>
                      <option value="Male">{t.male}</option>
                      <option value="Other">{t.other}</option>
                    </select>
                  </div>
                  <Field
                    label={t.address}
                    name="address"
                    req
                    ph="House No., street"
                    span error={fieldErr.address} onCheck={checkField} />
                  <Field label={t.cityVillage} name="city" req ph="e.g. Pune" error={fieldErr.city} onCheck={checkField} />
                  <Field label={t.district} name="district" req ph="e.g. Pune" error={fieldErr.district} onCheck={checkField} />
                  <Field label={t.state} name="state" req ph="Maharashtra" error={fieldErr.state} onCheck={checkField} />
                  <Field label={t.pinCode} name="pin" req ph="411001" error={fieldErr.pin} onCheck={checkField} />
                  <Field
                    label={t.landmark}
                    name="landmark"
                    ph="Near Ganesh Temple" error={fieldErr.landmark} onCheck={checkField} />
                  <div>
                    <label className="label">{t.bloodGroup}</label>
                    <select name="blood" className="input">
                      <option value="">{t.dontKnow}</option>
                      {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                        (x) => (
                          <option key={x}>{x}</option>
                        ),
                      )}
                    </select>
                  </div>
                </div>
              </>
            )}
            {role === "Family Member" && (
              <>
                <h3 className="text-teal font-black text-xl mb-4">
                  {t.personalContact}
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="label">
                      {t.address} <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      name="address"
                      required
                      className="input py-3"
                      placeholder="Your address"
                    />
                  </div>
                  <Field
                    label={t.seniorCode}
                    name="code"
                    req
                    ph="Enter 6-digit code" error={fieldErr.code} onCheck={checkField} />
                  <div>
                    <label className="label">
                      {t.relationship} <span className="text-red-600">*</span>
                    </label>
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
                </div>
              </>
            )}
            {role === "Doctor" && (
              <>
                <h3 className="text-teal font-black text-xl mb-4">
                  {t.professional}
                </h3>
                <div className="space-y-4">
                  <Field
                    label={t.specialization}
                    name="spec"
                    req
                    ph="e.g. Cardiologist" error={fieldErr.spec} onCheck={checkField} />
                  <Field label={t.qualification} name="qual" req ph="MBBS, MD" error={fieldErr.qual} onCheck={checkField} />
                  <Field label={t.regNumber} name="reg" req ph="MMC-2014-48291" error={fieldErr.reg} onCheck={checkField} />
                  <Field
                    label="Experience (Years)"
                    name="exp"
                    type="number"
                    ph="e.g. 12" error={fieldErr.exp} onCheck={checkField} />
                  <Field
                    label="Clinic Name"
                    name="clinic"
                    ph="Sharma Heart Clinic" error={fieldErr.clinic} onCheck={checkField} />
                  <Field
                    label="Clinic Address"
                    name="clinicAddress"
                    ph="MG Road, Nashik" error={fieldErr.clinicAddress} onCheck={checkField} />
                  <Field
                    label={t.consultFee}
                    name="fee"
                    type="number"
                    ph="600" error={fieldErr.fee} onCheck={checkField} />
                </div>
              </>
            )}
          </div>
        </div>
        {err && (
          <p className="bg-red-100 text-red-700 font-bold rounded-xl p-3 mt-5">
            ⚠ {err}
          </p>
        )}
        <label className="flex gap-2 font-bold mt-6">
          <input
            required
            type="checkbox"
            className="w-5 h-5 accent-[#0B5D68]"
          />
          {t.terms}
        </label>
        <button className="btn-orange w-full mt-5" disabled={busy}>
          {busy ? "Creating account..." : t.createAccount}
        </button>
        <p className="text-center text-muted mt-4">
          {t.alreadyAccount}{" "}
          <Link className="text-teal font-black" to="/login">
            Login
          </Link>
        </p>
      </form>
      {done && (
        <div className="fixed inset-0 bg-black/45 z-[90] grid place-items-center p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-[480px] text-center shadow-xl">
            <div className="w-16 h-16 mx-auto rounded-full bg-green-100 grid place-items-center">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h2 className="text-3xl font-black mt-4">{t.successTitle}</h2>
            <p className="text-muted mt-3">
              {role === "Doctor"
                ? "Your account is pending admin approval. You can login after the admin approves it."
                : role === "Family Member"
                  ? "Your family account is created. Login and tap + Connect with Senior to connect using your senior's code."
                  : "Welcome to Aayu. Your senior account is created."}
            </p>
            <Link className="btn-teal mt-6 w-full" to="/login">
              {t.goLogin}
            </Link>
            <button
              type="button"
              className="block mx-auto mt-4 font-extrabold text-muted"
              onClick={() => setDone(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

