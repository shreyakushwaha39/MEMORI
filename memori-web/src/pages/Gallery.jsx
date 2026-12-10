import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

import photosData from "../data/photos";
import PhotoCard from "../components/PhotoCard";
import PhotoViewer from "../components/PhotoViewer";

function Gallery({ search }) {
  const location = useLocation();

  const [photos, setPhotos] = useState(() => {
    const saved = localStorage.getItem("memori-demo-photos");

    return saved ? JSON.parse(saved) : photosData;
  });

  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("memori-demo-photos", JSON.stringify(photos));
  }, [photos]);

  useEffect(() => {
    setCategory("All");
  }, [location.pathname]);

  const page = location.pathname;

  const visiblePhotos = useMemo(() => {
    let result = [...photos];

    if (page === "/favorites") {
      result = result.filter((photo) => photo.favorite);
    } else if (page === "/recent") {
      result = result.filter((photo) => photo.added);
    }

    if (category !== "All") {
      result = result.filter(
        (photo) => photo.category === category
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((photo) =>
        [
          photo.title,
          photo.category,
          photo.location,
          photo.date
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    return result;
  }, [photos, page, category, search]);

  const toggleFavorite = (id) => {
    setPhotos((previous) =>
      previous.map((photo) =>
        photo.id === id
          ? { ...photo, favorite: !photo.favorite }
          : photo
      )
    );
  };

  const categories = [
    "All",
    "Nature",
    "Travel",
    "Photography"
  ];

  return (
    <section className="gallery-content">

      <div className="gallery-toolbar">

        <div className="gallery-count">
          <strong>{visiblePhotos.length}</strong>
          <span> memories</span>
        </div>

        <div className="category-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={`filter-chip ${category === item ? "selected" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

      </div>

      {visiblePhotos.length > 0 ? (

        <div className="photo-grid">

          {visiblePhotos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              onOpen={setSelectedPhoto}
              onToggleFavorite={toggleFavorite}
            />
          ))}

        </div>

      ) : (

        <div className="empty-gallery">
          <div>♡</div>
          <h2>No memories found</h2>
          <p>Try another search or choose a different category.</p>
        </div>

      )}

      <PhotoViewer
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />

    </section>
  );
}

export default Gallery;