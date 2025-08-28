// src/components/Header.jsx
import React from "react";
import { PiggyBank } from "lucide-react";  // <-- Icon import

function Header() {
  return (
    <header style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <PiggyBank size={32} color="green" />   {/* <-- Icon shown here */}
      <h1>Smart Goal Planner</h1>
    </header>
  );
}

export default Header;
