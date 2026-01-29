import Link from "next/link";

const navItems = [
  { label: "Jobs", icon: "💼", active: true },
  { label: "AI Mock Interview", icon: "🧠" },
  { label: "Resume", icon: "📄" },
  { label: "Profile", icon: "👤" },
  { label: "Setting", icon: "⚙️" },
  { label: "Subscription", icon: "✨" },
  { label: "Extra Credits", icon: "🪙" }
];

export default function Sidebar({ variant }: { variant?: "compact" } = {}) {
  return (
    <aside className={`sidebar ${variant === "compact" ? "sidebar--compact" : ""}`}>
      <div className="logo">
        <img className="logo-badge" src="/images/JobNovaLogo.png" alt="JobNova logo" />
        JobNova
      </div>
      <nav className="nav">
        {navItems.map((item) => (
          <Link
            href="#"
            key={item.label}
            className={`nav-item ${item.active ? "active" : ""}`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="upgrade-card">
        <strong>Upgrade Your Plan</strong>
        <p>Boost your success rate now!</p>
        <button type="button">Subscription</button>
      </div>
    </aside>
  );
}
