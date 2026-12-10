function PhotoViewer({ photo, onClose }) {
  if (!photo) return null;

  return (
    <div className="viewer-overlay" onClick={onClose}>

      <div
        className="viewer-content"
        onClick={(event) => event.stopPropagation()}
      >

        <button
          className="viewer-close"
          onClick={onClose}
          aria-label="Close photo viewer"
        >
          ×
        </button>

        <img
          src={photo.image}
          alt={photo.title}
          className="viewer-image"
        />

        <div className="viewer-details">

          <div>
            <h2>{photo.title}</h2>
            <p>{photo.date}</p>
          </div>

          <div className="viewer-location">
            <span>⌖</span>
            {photo.location}
          </div>

        </div>

      </div>

    </div>
  );
}

export default PhotoViewer;