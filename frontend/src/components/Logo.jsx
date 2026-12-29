import React from "react";
import { Link } from "react-router-dom";
import logoWhite from "../assets/Logo1.png";
import logoTeal from "../assets/Logo-teal.png";

export function Logo({ white }) {
  return (
    <Link to="/" className="flex items-center">
      <img
        src={white ? logoWhite : logoTeal}
        alt="Aayu - Care Beyond Distance"
        className="h-12 w-auto object-contain"
      />
    </Link>
  );
}
