
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import photosData from "../data/photos";

function AICollections() {
  const navigate = useNavigate();

  const [photos] = useState(() => {
    try {
      const saved = localStorage.getItem("memori-demo-photos");
      return saved ? JSON.parse(saved) : photosData;
    } catch {
      return photosData;
    }
  });

  const [filter, setFilter] = useState("All");

  const collections = useMemo(() => {
    const active = photos.filter((photo) => !photo.deleted);
    const groups = {};

    active.forEach((photo) => {
      const key = photo.category || "Other";

      if (!groups[key]) {
        groups[key] = [];
      }

      groups[key].push(photo);
    });

    return Object.entries(groups).map(([category, items]) => ({
      id: category,
      title: `${category} Memories`,
      subtitle: `A collection of your ${category.toLowerCase()} moments`,
      category,
      photos: items
    }));
  }, [photos]);

  const visibleCollections =
    filter === "All"
      ? collections
      : collections.filter((item) => item.category === filter);

  const categories = [
    "All",
    ...new Set(collections.map((item) => item.category))
  ];

  return (
    <section className="ai-page">

      <div className="ai-intro">
        <div>
          <span className="ai-eyebrow">✧ INTELLIGENT ORGANIZATION</span>
          <h2>Your memories, beautifully organized.</h2>
          <p>
            MEMORI groups your photographs into meaningful collections
            using their available information.
          </p>
        </div>

        <div className="ai-intro-symbol">✧</div>
      </div>

      <div className="ai-section-heading">
        <div>
          <h2>Made for you</h2>
          <p>Collections generated from your photo library.</p>
        </div>

        <span className="ai-count">
          {collections.length} collections
        </span>
      </div>

      <div className="ai-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={filter === category ? "ai-filter active" : "ai-filter"}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {visibleCollections.length > 0 ? (
        <div className="ai-collection-grid">

          {visibleCollections.map((collection) => (
            <button
              className="ai-collection-card"
              key={collection.id}
              onClick={() => navigate("/gallery")}
            >
              <div className="ai-collection-cover">
                {collection.photos.slice(0, 3).map((photo, index) => (
                  <img
                    key={photo.id}
                    src={photo.image}
                    alt={photo.title}
                    className={`collection-image image-${index}`}
                  />
                ))}

                <span className="collection-photo-count">
                  {collection.photos.length} photos
                </span>
              </div>

              <div className="ai-collection-info">
                <span className="ai-collection-category">
                  {collection.category}
                </span>

                <h3>{collection.title}</h3>
                <p>{collection.subtitle}</p>
              </div>
            </button>
          ))}

        </div>
      ) : (
        <div className="empty-gallery">
          <h2>No collections yet</h2>
          <p>Add more photographs to discover collections.</p>
        </div>
      )}

      <div className="ai-demo-note">
        <span>✧</span>
        These are demo collections based on existing photo metadata.
        Actual AI-generated event and scene recognition will be connected later.
      </div>

    </section>
  );
}

export default AICollections;
