
import { useMemo, useState } from "react";
import photosData from "../data/photos";

function SmartOrganization() {
  const [photos] = useState(() => {
    try {
      const saved = localStorage.getItem("memori-demo-photos");
      return saved ? JSON.parse(saved) : photosData;
    } catch {
      return photosData;
    }
  });

  const activePhotos = photos.filter((photo) => !photo.deleted);

  const categoryGroups = useMemo(() => {
    const groups = {};

    activePhotos.forEach((photo) => {
      const category = photo.category || "Other";

      if (!groups[category]) groups[category] = [];
      groups[category].push(photo);
    });

    return Object.entries(groups)
      .filter(([, items]) => items.length > 1)
      .sort((a, b) => b[1].length - a[1].length);
  }, [activePhotos]);

  const repeatedTitles = useMemo(() => {
    const groups = {};

    activePhotos.forEach((photo) => {
      const title = (photo.title || "").trim().toLowerCase();

      if (!title) return;

      if (!groups[title]) groups[title] = [];
      groups[title].push(photo);
    });

    return Object.entries(groups)
      .filter(([, items]) => items.length > 1);
  }, [activePhotos]);

  return (
    <section className="smart-page">

      <div className="ai-intro">
        <div>
          <span className="ai-eyebrow">✧ SMART ORGANIZATION</span>
          <h2>A little more intelligence in your gallery.</h2>
          <p>
            Discover how your photo library can become easier to explore.
          </p>
        </div>

        <div className="ai-intro-symbol">◇</div>
      </div>

      <div className="smart-stat-grid">

        <div className="smart-stat-card">
          <span>▦</span>
          <p>Photos analyzed</p>
          <h3>{activePhotos.length}</h3>
          <small>Available demo photos</small>
        </div>

        <div className="smart-stat-card">
          <span>✧</span>
          <p>Category groups</p>
          <h3>{categoryGroups.length}</h3>
          <small>Based on photo categories</small>
        </div>

        <div className="smart-stat-card">
          <span>◇</span>
          <p>Repeated titles</p>
          <h3>{repeatedTitles.length}</h3>
          <small>Possible title matches only</small>
        </div>

      </div>

      <div className="ai-section-heading">
        <div>
          <h2>Organization insights</h2>
          <p>Suggestions based on your current demo library.</p>
        </div>
      </div>

      <div className="smart-insight-list">

        <article className="smart-insight">
          <div className="smart-insight-icon">✧</div>

          <div>
            <h3>Category organization</h3>
            <p>
              {categoryGroups.length > 0
                ? `${categoryGroups.length} categories contain multiple photographs.`
                : "Add more photos to discover category groups."}
            </p>
          </div>

          <span className="smart-tag">Available</span>
        </article>

        <article className="smart-insight">
          <div className="smart-insight-icon">◇</div>

          <div>
            <h3>Repeated title check</h3>
            <p>
              {repeatedTitles.length > 0
                ? `${repeatedTitles.length} repeated photo titles were found.`
                : "No repeated titles were found in this demo library."}
            </p>
          </div>

          <span className="smart-tag">Demo</span>
        </article>

        <article className="smart-insight">
          <div className="smart-insight-icon">♡</div>

          <div>
            <h3>Duplicate photo detection</h3>
            <p>
              Actual duplicate detection will compare image content,
              not just filenames or titles.
            </p>
          </div>

          <span className="smart-tag pending">Coming later</span>
        </article>

        <article className="smart-insight">
          <div className="smart-insight-icon">✦</div>

          <div>
            <h3>Best-shot suggestions</h3>
            <p>
              Future AI analysis can identify sharp, visually
              interesting photographs from similar shots.
            </p>
          </div>

          <span className="smart-tag pending">Coming later</span>
        </article>

      </div>

      <div className="ai-demo-note">
        <span>✧</span>
        No photographs are analyzed by an AI model in this demo.
        These insights are based only on available metadata.
      </div>

    </section>
  );
}

export default SmartOrganization;
