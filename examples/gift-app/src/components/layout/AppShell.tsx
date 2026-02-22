import { NavLink, Outlet } from "react-router-dom";
import { Header } from "./Header";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/send", label: "Send Gift" },
  { to: "/staking", label: "Staking" },
];

export function AppShell() {
  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Header />
      <div style={{ display: "flex", flex: 1 }}>
        <nav
          style={{
            width: 220,
            borderRight: "1px solid var(--border)",
            padding: "24px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              style={({ isActive }) => ({
                display: "block",
                padding: "10px 16px",
                borderRadius: "var(--radius-sm)",
                fontSize: 15,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "var(--text)" : "var(--text-muted)",
                background: isActive ? "var(--primary-bg)" : "transparent",
                textDecoration: "none",
                transition: "background 0.15s",
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <main style={{ flex: 1, padding: 32, maxWidth: 960 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
