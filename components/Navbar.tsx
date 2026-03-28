"use client";

import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar print-hidden" role="navigation" aria-label="Điều hướng chính">
      <div className="navbar-inner">
        <Link
          href="/"
          className="navbar-brand"
          style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.6rem" }}
        >
          <span style={{ color: "var(--color-gold)", fontSize: "1.25rem" }} aria-hidden>
            ✝
          </span>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.9rem",
              color: "var(--color-blue)",
              letterSpacing: "0.05em",
            }}
          >
            Báo Cáo Nghiên Cứu
          </span>
        </Link>

        <span className="navbar-subtitle">Thánh Ambrôsiô Thành Milan</span>

        <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={theme === "light" ? "Bật chế độ tối" : "Bật chế độ sáng"}
            title={theme === "light" ? "Chế độ ban đêm" : "Chế độ ban ngày"}
          >
            <span className="sr-only">
              {theme === "light" ? "Chuyển sang chế độ tối" : "Chuyển sang chế độ sáng"}
            </span>
            <span aria-hidden>{theme === "light" ? "🌙" : "☀️"}</span>
          </button>

          <span className="navbar-era">339 đến 397 AD</span>
        </div>
      </div>
    </nav>
  );
}
