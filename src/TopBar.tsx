import { useEffect, useState } from "react";

export default function TopBar() {
  const [time, setTime] = useState(new Date());
  const [menuOpen, setMenuOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState<"Online" | "Busy" | "Offline">("Online");

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const date = time.toLocaleDateString("da-DK");

  return (
    <>
      {/* PAUSE OVERLAY */}
      {paused && (
        <div style={overlay}>
          <h1>☕ Pause!</h1>
          <p>Systemet er låst. Slap af 😄</p>
          <button onClick={() => setPaused(false)}>Slut pause</button>
        </div>
      )}

      {/* SIDE MENU */}
      <div
        style={{
          ...sideMenu,
          width: menuOpen || pinned ? 240 : 0,
        }}
      >
        <h3>Menu</h3>
        <p>Dashboard</p>
        <p>CRM</p>
        <p>Projects</p>
        <p>Analytics</p>
      </div>

      {/* TOP BAR */}
      <div
        style={{
          ...topBar,
          marginLeft: menuOpen || pinned ? 240 : 0,
        }}
      >
        <div style={{ display: "flex", gap: 10 }}>
          <strong>Flexiibl</strong>

          <button
            onMouseEnter={() => !pinned && setMenuOpen(true)}
            onMouseLeave={() => !pinned && setMenuOpen(false)}
            onClick={() => setPinned(!pinned)}
          >
            ☰
          </button>
        </div>

        <input placeholder="Søg…" />

        <span>
          {time.toLocaleTimeString("da-DK")} | {date}
        </span>

        <div>
          <button onClick={() => alert("Online kolleger: Anna, Mads, Sofie")}>
            {status}
          </button>
          <button onClick={() => setStatus("Busy")}>Busy</button>
          <button onClick={() => setStatus("Offline")}>Offline</button>
        </div>

        <button onClick={() => setPaused(true)}>⏸ Pause</button>

        <select onChange={(e) => alert(e.target.value)}>
          <option>Kontakt</option>
          <option>Opkald</option>
          <option>SMS</option>
          <option>Email</option>
          <option>Intern chat</option>
        </select>

        <button onClick={() => alert("Notifikationer")}>🔔</button>
        <button onClick={() => alert("Indstillinger")}>⚙️</button>
        <button onClick={() => document.documentElement.requestFullscreen()}>
          ⛶
        </button>

        <img
          src="https://i.pravatar.cc/32"
          alt="profil"
          style={{ borderRadius: "50%" }}
        />
      </div>
    </>
  );
}

/* STYLES */
const topBar: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  height: 60,
  background: "#1f2937",
  color: "white",
  display: "flex",
  alignItems: "center",
  padding: "0 16px",
  gap: 12,
  transition: "margin-left 0.3s",
  zIndex: 10,
};

const sideMenu: React.CSSProperties = {
  position: "fixed",
  top: 60,
  left: 0,
  bottom: 0,
  background: "#111827",
  color: "white",
  padding: 16,
  overflow: "hidden",
  transition: "width 0.3s",
};

const overlay: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.85)",
  color: "white",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999,
};
