import { Link } from "react-router-dom";

const items = [
  { to: "/", icon: "📊", label: "Dashboard" },
  { to: "/templates", icon: "📝", label: "Templates" },
  { to: "/liked", icon: "❤️", label: "Liked Prompts" },
  { to: "/generate", icon: "✨", label: "Generate Prompt" },
  { to: "/community", icon: "👥", label: "Community" },
  { to: "/settings", icon: "⚙️", label: "Settings" },
];

function Sidebar({ app, activePath }) {
  return (
    <>
      <aside className={`sidebar${app.sidebarOpen ? " open" : ""}`}>
        {items.map((item) => (
          <Link key={item.to} to={item.to} className={`sidebar-item${activePath === item.to ? " active" : ""}`}>
            <span>{item.icon}</span>
            <div>{item.label}</div>
          </Link>
        ))}
      </aside>
      {app.sidebarOpen && <button className="sidebar-backdrop" onClick={() => app.setSidebarOpen(false)} aria-label="Close sidebar" />}
    </>
  );
}

export default Sidebar;
