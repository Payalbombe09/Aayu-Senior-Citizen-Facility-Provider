import React from "react";
import { useApp } from "../context/AppContext.jsx";

export function LangSwitch({ light }) {
  const { lang, setLang } = useApp();
  return (
    <div
      className={`flex rounded-full p-1 text-[13px] font-extrabold ${light ? "bg-white/20" : "bg-ice"}`}
    >
      {[
        ["en", "English"],
        ["hi", "हिन्दी"],
        ["mr", "मराठी"],
      ].map(([c, l]) => (
        <button
          key={c}
          onClick={() => setLang(c)}
          className={`px-3 py-1.5 rounded-full ${lang === c ? "bg-white text-teal" : light ? "text-white" : "text-muted"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
