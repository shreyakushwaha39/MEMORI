import { useState } from "react";
import { useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function DashboardHeader({
  theme,
  toggleTheme,
  search,
  setSearch,
  onMenuClick
}) {
  const location = useLocation();
  const [showProfile, setShowProfile] = useState(false);

  const pageTitles = {
    "/dashboard": ["Your memories", "A little home for every moment."],
    "/gallery": ["All Photos", "Every captured moment, together."],
    "/favorites": ["Your Favorites", "The moments closest to your heart."],
    "/recent": ["Recently Added", "Your newest memories."],
    "/trash": ["Recently Deleted", "Manage your deleted memories."],
    "/ai-collections": ["AI Collections","Your memories, automatically organized."],
    "/people": ["People Memories","Discover the people in your memories."],
    "/ai-search": ["AI Search","Find memories using natural language."],
    "/smart-organization": ["Smart Organization","Insights to organize your photo library."]
  };

  const [title, subtitle] =
    pageTitles[location.pathname] || pageTitles["/dashboard"];

  return (
    <header className="dashboard-header">

      <button
        className="mobile-menu-button"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        ☰
      </button>

      <div className="header-heading">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="header-actions">

        <div className="dashboard-search">
          <span>⌕</span>

          <input
            type="search"
            placeholder="Search your memories..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <ThemeToggle
          theme={theme}
          onToggle={toggleTheme}
        />

        <div className="profile-wrapper">

          <button
            className="profile-button"
            onClick={() => setShowProfile(!showProfile)}
          >
            <span className="profile-avatar">M</span>
          </button>

          {showProfile && (
            <div className="profile-dropdown">
              <strong>MEMORI User</strong>
              <span>Demo account</span>

              <button onClick={() => setShowProfile(false)}>
                Close
              </button>
            </div>
          )}

        </div>

      </div>

    </header>
  );
}

export default DashboardHeader;