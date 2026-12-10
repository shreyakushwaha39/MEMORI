import { useEffect, useState } from "react";
import PhotoDetails from "./PhotoDetails";

function PhotoViewer({
  photo,
  photos,
  onClose,
  onNavigate,
  onToggleFavorite
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [slideshow, setSlideshow] = useState(false);

  const currentIndex = photos.findIndex(
    (item) => item.id === photo?.id
  );

  useEffect(() => {
    setShowDetails(false);
    setSlideshow(false);
  }, [photo?.id]);

  useEffect(() => {
    if (!slideshow || photos.length < 2) return;

    const timer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % photos.length;
      onNavigate(photos[nextIndex]);
    }, 3000);

    return () => clearInterval(timer);
  }, [slideshow, currentIndex, photos, onNavigate]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (showDetails) {
          setShowDetails(false);
        } else {
          onClose();
        }
      }

      if (event.key === "ArrowRight" && photos.length > 1) {
        onNavigate(photos[(currentIndex + 1) % photos.length]);
      }

      if (event.key === "ArrowLeft" && photos.length > 1) {
        onNavigate(
          photos[(currentIndex - 1 + photos.length) % photos.length]
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, photos, onNavigate, onClose, showDetails]);

  if (!photo) return null;

  const downloadPhoto = async () => {
    try {
      const response = await fetch(photo.image);
      if (!response.ok) throw new Error("Image download failed");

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

  const previousPhoto = () => {
    const index = (currentIndex - 1 + photos.length) % photos.length;
    onNavigate(photos[index]);
  };

  const nextPhoto = () => {
    const index = (currentIndex + 1) % photos.length;
    onNavigate(photos[index]);
  };

  return (
    <>
      <div className="viewer-overlay" onClick={onClose}>

        <div
          className="viewer-content"
          onClick={(event) => event.stopPropagation()}
        >

          <div className="viewer-toolbar">

            <span className="viewer-counter">
              {currentIndex + 1} / {photos.length}
            </span>

            <div className="viewer-tools">

              <button onClick={downloadPhoto} title="Download">
                ↓
              </button>

              <button
                onClick={() => setShowDetails(true)}
                title="Photo details"
              >
                ⓘ
              </button>

              <button
                onClick={() => onToggleFavorite(photo.id)}
                title="Toggle favorite"
              >
                {photo.favorite ? "♥" : "♡"}
              </button>

              <button
                onClick={() => setSlideshow(!slideshow)}
                title="Slideshow"
              >
                {slideshow ? "Ⅱ" : "▶"}
              </button>

              <button onClick={onClose} title="Close">
                ×
              </button>

            </div>

          </div>

          <div className="viewer-image-area">

            <button
              className="viewer-nav previous"
              onClick={previousPhoto}
              title="Previous photo"
            >
              ‹
            </button>

            <img
              src={photo.image}
              alt={photo.title}
              className="viewer-image"
            />

            <button
              className="viewer-nav next"
              onClick={nextPhoto}
              title="Next photo"
            >
              ›
            </button>

          </div>

          <div className="viewer-details">

            <div>
              <h2>{photo.title}</h2>
              <p>{photo.date} · {photo.location}</p>
            </div>

            <span className="viewer-format">
              {photo.format} · {photo.size} MB
            </span>

          </div>

          {slideshow && (
            <p className="slideshow-status">
              Slideshow playing · Changes every 3 seconds
            </p>
          )}

        </div>

      </div>

      {showDetails && (
        <PhotoDetails
          photo={photo}
          onClose={() => setShowDetails(false)}
        />
      )}
    </>
  );
}

export default PhotoViewer;