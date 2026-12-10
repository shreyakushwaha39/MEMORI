function PhotoCard({ photo, onOpen, onToggleFavorite }) {
  return (
    <article className="photo-card">

      <button
        className="photo-image-button"
        onClick={() => onOpen(photo)}
        aria-label={`View ${photo.title}`}
      >
        <img
          src={photo.image}
          alt={photo.title}
          loading="lazy"
        />

        <span className="photo-category">
          {photo.category}
        </span>
      </button>

      <div className="photo-card-info">

        <div>
          <h3>{photo.title}</h3>
          <p>{photo.date}</p>
        </div>

        <button
          className={`favorite-button ${photo.favorite ? "is-favorite" : ""}`}
          onClick={() => onToggleFavorite(photo.id)}
          aria-label={photo.favorite ? "Remove favorite" : "Add favorite"}
          title={photo.favorite ? "Remove favorite" : "Add favorite"}
        >
          {photo.favorite ? "♥" : "♡"}
        </button>

      </div>

    </article>
  );
}

export default PhotoCard;