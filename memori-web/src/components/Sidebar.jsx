import { NavLink, Link } from "react-router-dom";

function Sidebar({ onClose }) {
  const navigation = [
  { name: "Overview", icon: "⌂", path: "/dashboard" },
  { name: "All Photos", icon: "▦", path: "/gallery" },
  { name: "Favorites", icon: "♡", path: "/favorites" },
  { name: "Recently Added", icon: "◷", path: "/recent" },
  { name: "Recently Deleted", icon: "⌫", path: "/trash" },
  { name: "AI Collections", icon: "✧", path: "/ai-collections" },
  { name: "People Memories", icon: "♧", path: "/people" },
  { name: "AI Search", icon: "⌕", path: "/ai-search" },
  { name: "Smart Organization", icon: "◇", path: "/smart-organization" }
];

  const closeSidebar = () => {
    if (onClose) onClose();
  };

  return (
    <aside className="sidebar">

      <Link
        to="/dashboard"
        className="sidebar-brand"
        onClick={closeSidebar}
      >
        <span className="brand-icon">m</span>
        <span>memori</span>
      </Link>

      <div className="sidebar-section">
        <p className="sidebar-label">LIBRARY</p>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">YOUR SPACE</p>

        <div className="sidebar-link disabled-link">
          <span className="sidebar-icon">✧</span>
          <span>AI Collections</span>
          <span className="coming-soon">Soon</span>
        </div>

        <div className="sidebar-link disabled-link">
          <span className="sidebar-icon">◇</span>
          <span>Private Vault</span>
          <span className="coming-soon">Soon</span>
        </div>
      </div>

      <div className="sidebar-bottom">

        <div className="storage-card">
          <div className="storage-heading">
            <span>Storage</span>
            <span>Demo</span>
          </div>

          <div className="storage-track">
            <div className="storage-progress"></div>
          </div>

          <p>Sample gallery · Not real storage</p>
        </div>

        <Link
          to="/"
          className="sidebar-link logout-link"
          onClick={closeSidebar}
        >
          <span className="sidebar-icon">↗</span>
          <span>Back to home</span>
        </Link>

      </div>

    </aside>
  );
}

export default Sidebar;