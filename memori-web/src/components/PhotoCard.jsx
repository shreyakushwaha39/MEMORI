function PhotoCard({
  photo,
  onOpen,
  onToggleFavorite,
  selected,
  onSelect
}) {
  return (
    <article className={`photo-card ${selected ? "photo-selected" : ""}`}>

      <div className="photo-image-wrapper">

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

        <label className={`photo-select ${selected ? "checked" : ""}`}>
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onSelect(photo.id)}
            aria-label={`Select ${photo.title}`}
          />
          <span></span>
        </label>

      </div>

      <div className="photo-card-info">

        <div>
          <h3>{photo.title}</h3>
          <p>{photo.date}</p>
        </div>

        <button
          className={`favorite-button ${photo.favorite ? "is-favorite" : ""}`}
          onClick={() => onToggleFavorite(photo.id)}
          aria-label={photo.favorite ? "Remove favorite" : "Add favorite"}
        >
          {photo.favorite ? "♥" : "♡"}
        </button>

      </div>

    </article>
  );
}

export default PhotoCard;