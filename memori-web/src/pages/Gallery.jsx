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

  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("memori-demo-photos", JSON.stringify(photos));
  }, [photos]);

  useEffect(() => {
    setSelectedIds([]);
    setCategory("All");
    setSelectedPhoto(null);
  }, [location.pathname]);

  const page = location.pathname;

  const visiblePhotos = useMemo(() => {
    let result = photos.filter((photo) => !photo.deleted);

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

  const updatePhotos = (callback) => {
    setPhotos((previous) => previous.map(callback));
  };

  const toggleFavorite = (id) => {
    updatePhotos((photo) =>
      photo.id === id
        ? { ...photo, favorite: !photo.favorite }
        : photo
    );
  };

  const toggleSelection = (id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const selectAll = () => {
    const allVisibleSelected =
      visiblePhotos.length > 0 &&
      visiblePhotos.every((photo) => selectedIds.includes(photo.id));

    if (allVisibleSelected) {
      setSelectedIds((previous) =>
        previous.filter(
          (id) => !visiblePhotos.some((photo) => photo.id === id)
        )
      );
    } else {
      setSelectedIds((previous) => [
        ...new Set([...previous, ...visiblePhotos.map((photo) => photo.id)])
      ]);
    }
  };

  const bulkFavorite = (value) => {
    updatePhotos((photo) =>
      selectedIds.includes(photo.id)
        ? { ...photo, favorite: value }
        : photo
    );

    setSelectedIds([]);
  };

  const deleteSelected = () => {
    if (!window.confirm(`Move ${selectedIds.length} photo(s) to Recently Deleted?`)) {
      return;
    }

    updatePhotos((photo) =>
      selectedIds.includes(photo.id)
        ? { ...photo, deleted: true }
        : photo
    );

    setSelectedIds([]);
    setSelectedPhoto(null);
  };

  const downloadPhoto = async (photo) => {
    try {
      const response = await fetch(photo.image);
      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${photo.title.replace(/\s+/g, "-")}.${photo.format.toLowerCase()}`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
    } catch {
      window.open(photo.image, "_blank", "noopener,noreferrer");
    }
  };

  const downloadSelected = async () => {
    const selectedPhotos = visiblePhotos.filter(
      (photo) => selectedIds.includes(photo.id)
    );

    for (const photo of selectedPhotos) {
      await downloadPhoto(photo);
    }
  };

  const allVisibleSelected =
    visiblePhotos.length > 0 &&
    visiblePhotos.every((photo) => selectedIds.includes(photo.id));

  const categories = [
    "All",
    "Nature",
    "Travel",
    "Photography"
  ];

  const viewerPhotos = selectedPhoto
    ? visiblePhotos
    : [];

  return (
    <section className="gallery-content">

      <div className="gallery-toolbar">

        <div className="gallery-count">
          <strong>{visiblePhotos.length}</strong>
          <span> memories</span>
        </div>

        <div className="gallery-toolbar-actions">

          <button className="select-all-button" onClick={selectAll}>
            {allVisibleSelected ? "Deselect all" : "Select photos"}
          </button>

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

      </div>

      {selectedIds.length > 0 && (
        <div className="bulk-toolbar">

          <div>
            <strong>{selectedIds.length}</strong>
            <span> photos selected</span>
          </div>

          <div className="bulk-actions">

            <button onClick={() => bulkFavorite(true)}>
              ♡ Favorite
            </button>

            <button onClick={() => bulkFavorite(false)}>
              Unfavorite
            </button>

            <button onClick={downloadSelected}>
              ↓ Download
            </button>

            <button className="bulk-delete" onClick={deleteSelected}>
              Delete
            </button>

            <button
              className="bulk-clear"
              onClick={() => setSelectedIds([])}
            >
              ×
            </button>

          </div>

        </div>
      )}

      {visiblePhotos.length > 0 ? (

        <div className="photo-grid">

          {visiblePhotos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              onOpen={setSelectedPhoto}
              onToggleFavorite={toggleFavorite}
              selected={selectedIds.includes(photo.id)}
              onSelect={toggleSelection}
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
        photos={viewerPhotos}
        onClose={() => setSelectedPhoto(null)}
        onNavigate={setSelectedPhoto}
        onToggleFavorite={toggleFavorite}
      />

    </section>
  );
}

export default Gallery;