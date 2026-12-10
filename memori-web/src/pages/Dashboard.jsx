import { useState } from "react";
import { useLocation } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import Gallery from "./Gallery";
import RecentlyDeleted from "./RecentlyDeleted";
import photosData from "../data/photos";

import AICollections from "./AICollections";
import People from "./People";
import AISearch from "./AISearch";
import SmartOrganization from "./SmartOrganization";

function Dashboard({ theme, toggleTheme }) {
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();

  const isOverview = location.pathname === "/dashboard";
  const isTrash = location.pathname === "/trash";

  const isAICollections = location.pathname === "/ai-collections";
  const isPeople = location.pathname === "/people";
  const isAISearch = location.pathname === "/ai-search";
  const isSmartOrganization = location.pathname === "/smart-organization";

  const [photos, setPhotos] = useState(() => {
    const saved = localStorage.getItem("memori-demo-photos");
    return saved ? JSON.parse(saved) : photosData;
  });

  const activePhotos = photos.filter((photo) => !photo.deleted);

  const favoriteCount = activePhotos.filter(
    (photo) => photo.favorite
  ).length;

  const recentCount = activePhotos.filter(
    (photo) => photo.added
  ).length;

  const deletedCount = photos.filter(
    (photo) => photo.deleted
  ).length;

  return (
    <main className="dashboard-layout">

      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <div className={`dashboard-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      <section className="dashboard-main">

        <DashboardHeader
          theme={theme}
          toggleTheme={toggleTheme}
          search={search}
          setSearch={setSearch}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="dashboard-content">

          {isOverview && (
            <>
              <section className="welcome-banner">

                <div className="welcome-text">

                  <span className="welcome-label">
                    YOUR PERSONAL MEMORY SPACE
                  </span>

                  <h2>
                    Every moment deserves
                    <br />
                    to be <span>remembered.</span>
                  </h2>

                  <p>
                    Explore your collection and revisit
                    the little things that make life special.
                  </p>

                </div>

                <div className="welcome-decoration">
                  <span>✧</span>
                  <span>♡</span>
                  <span>✦</span>
                </div>

              </section>

              <section className="stats-grid">

                <div className="stat-card">
                  <div className="stat-icon lavender">▦</div>
                  <p>Total memories</p>
                  <h3>{activePhotos.length}</h3>
                  <span>Sample photographs</span>
                </div>

                <div className="stat-card">
                  <div className="stat-icon pink">♡</div>
                  <p>Favorites</p>
                  <h3>{favoriteCount}</h3>
                  <span>Your saved moments</span>
                </div>

                <div className="stat-card">
                  <div className="stat-icon blue">◷</div>
                  <p>Recently added</p>
                  <h3>{recentCount}</h3>
                  <span>New sample memories</span>
                </div>

              </section>

              <div className="section-heading">
                <div>
                  <h2>Explore your memories</h2>
                  <p>A little collection of beautiful moments.</p>
                </div>
              </div>
            </>
          )}

          {isTrash ? (
            <RecentlyDeleted />
          ) : isAICollections ? (
            <AICollections />
          ) : isPeople ? (
            <People />
          ) : isAISearch ? (
            <AISearch />
          ) : isSmartOrganization ? (
            <SmartOrganization />
          ) : (
            <Gallery search={search} />
        )}

          <footer className="dashboard-footer">
            <span>MEMORI © 2026</span>
            <span>
              {deletedCount} photos in Recently Deleted
            </span>
          </footer>

        </div>

      </section>

    </main>
  );
}

export default Dashboard;