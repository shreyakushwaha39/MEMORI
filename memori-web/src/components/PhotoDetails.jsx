function PhotoDetails({ photo, onClose }) {
  if (!photo) return null;

  return (
    <div className="details-overlay" onClick={onClose}>

      <aside
        className="details-panel"
        onClick={(event) => event.stopPropagation()}
      >

        <div className="details-header">
          <div>
            <span className="details-eyebrow">PHOTO INFORMATION</span>
            <h2>Details</h2>
          </div>

          <button onClick={onClose} className="details-close">
            ×
          </button>
        </div>

        <img
          src={photo.image}
          alt={photo.title}
          className="details-thumbnail"
        />

        <h3 className="details-photo-title">{photo.title}</h3>

        <p className="details-photo-category">
          {photo.category}
        </p>

        <div className="details-list">

          <div className="detail-row">
            <span>Date captured</span>
            <strong>{photo.date}</strong>
          </div>

          <div className="detail-row">
            <span>Location</span>
            <strong>{photo.location}</strong>
          </div>

          <div className="detail-row">
            <span>File format</span>
            <strong>{photo.format}</strong>
          </div>

          <div className="detail-row">
            <span>File size</span>
            <strong>{photo.size} MB</strong>
          </div>

          <div className="detail-row">
            <span>Dimensions</span>
            <strong>{photo.width} × {photo.height}</strong>
          </div>

          <div className="detail-row">
            <span>Favorite</span>
            <strong>{photo.favorite ? "Yes" : "No"}</strong>
          </div>

        </div>

        <p className="details-disclaimer">
          Demo metadata for this sample photograph.
          Actual camera metadata will be read from your media files later.
        </p>

      </aside>

    </div>
  );
}

export default PhotoDetails;