import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { LangSwitch } from "../../components/LanguageSwitch.jsx";
import { Logo } from "../../components/Logo.jsx";
import parentsImg from "../../assets/parents.jpg";

export function Landing() {
  const { t } = useApp();
  return (
    <div className="max-w-[1140px] mx-auto px-4">
      <header className="flex items-center justify-between py-5 flex-wrap gap-4">
        <Logo />
        <nav className="hidden md:flex gap-8 font-bold">
          <a href="#features">{t.features}</a>
          <a href="#how">{t.how}</a>
          <a href="#doctors">{t.forDoctors}</a>
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitch />
          <Link className="btn-outline !min-h-[46px]" to="/login">
            {t.login}
          </Link>
          <Link className="btn-orange !min-h-[46px]" to="/register">
            {t.register}
          </Link>
        </div>
      </header>
      <section className="grid md:grid-cols-2 gap-10 items-center py-14">
        <div>
          <span className="inline-block bg-ice text-teal font-bold px-4 py-2 rounded-lg text-sm mb-5">
            ♥ For families caring from a far
          </span>
          <h1 className="text-5xl font-extrabold leading-tight text-teal tracking-tight">
            {t.heroTitle}
          </h1>
          <p className="text-muted text-lg mt-5">{t.heroText}</p>
          <div className="flex gap-3 mt-7 flex-wrap">
            <Link className="btn-orange" to="/register">
              {t.registerParent} →
            </Link>
            <Link className="btn-outline" to="/login">
              {t.login}
            </Link>
          </div>
          <div className="flex gap-6 flex-wrap mt-9 text-sm font-semibold text-ink">
            <span>👨‍👩‍👧 Family-controlled access</span>
            <span>🛡️ Doctor verified</span>
            <span>🔔 Emergency alerts</span>
          </div>
        </div>
        <div className="relative">
          <img
            src={parentsImg}
            alt="Elderly parents using Aayu"
            className="w-full h-[430px] object-cover rounded-[20px] shadow-xl"
          />
          <div className="absolute left-6 -top-7 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3 z-10">
            <span className="w-9 h-9 rounded-full bg-green-100 text-green-700 grid place-items-center font-black">
              ✓
            </span>
            <span>
              <b className="block text-sm">Medicine Taken</b>
              <small className="text-muted">Today, 8:00 AM</small>
            </span>
          </div>
          <div className="absolute -right-3 bottom-6 bg-white rounded-xl shadow-lg px-4 py-3">
            <b className="block text-sm">Dr. Sharma</b>
            <small className="text-muted">BP · Normal · 120/80 mmHg</small>
          </div>
        </div>
      </section>
      <section id="features" className="grid md:grid-cols-3 gap-6 pb-14">
        {[
          ["💊", t.f1t, t.f1d],
          ["🔔", t.f2t, t.f2d],
          ["📅", t.f3t, t.f3d],
        ].map((x) => (
          <div key={x[1]} className="card">
            <div className="w-12 h-12 rounded-2xl bg-ice grid place-items-center text-2xl">
              {x[0]}
            </div>
            <h3 className="font-black text-xl mt-4">{x[1]}</h3>
            <p className="text-muted mt-2">{x[2]}</p>
          </div>
        ))}
      </section>
      <section id="how" className="pb-14">
        <h2 className="text-3xl font-black text-teal">{t.how}</h2>
        <p className="text-muted mt-2">{t.howSub}</p>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {[
            ["1", t.s1t, t.s1d],
            ["2", t.s2t, t.s2d],
            ["3", t.s3t, t.s3d],
          ].map((x) => (
            <div key={x[0]} className="card">
              <span className="w-10 h-10 rounded-full bg-teal text-white grid place-items-center font-black">
                {x[0]}
              </span>
              <h3 className="font-black text-xl mt-4">{x[1]}</h3>
              <p className="text-muted mt-2">{x[2]}</p>
            </div>
          ))}
        </div>
        <div className="bg-ice rounded-[18px] p-5 text-center text-teal font-bold mt-8">
          🛡️ {t.privacy}
        </div>
      </section>
      <footer
        id="doctors"
        className="bg-teal text-white rounded-t-[24px] p-10 flex justify-between flex-wrap gap-6"
      >
        <div>
          <Logo white />
          <p className="mt-4 max-w-sm text-white/85">{t.footerText}</p>
        </div>
        <div className="flex gap-8 font-bold">
          <span>{t.about}</span>
          <span>{t.contact}</span>
          <span>{t.privacyLink}</span>
        </div>
      </footer>
    </div>
  );
}

