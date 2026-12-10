import { useEffect, useState } from "react";
import photosData from "../data/photos";

function RecentlyDeleted() {
  const [photos, setPhotos] = useState(() => {
    const saved = localStorage.getItem("memori-demo-photos");
    return saved ? JSON.parse(saved) : photosData;
  });

  const deletedPhotos = photos.filter((photo) => photo.deleted);

  useEffect(() => {
    localStorage.setItem("memori-demo-photos", JSON.stringify(photos));
  }, [photos]);

  const restorePhoto = (id) => {
    setPhotos((previous) =>
      previous.map((photo) =>
        photo.id === id
          ? { ...photo, deleted: false }
          : photo
      )
    );
  };

  const permanentlyDelete = (id) => {
    if (!window.confirm("Permanently delete this photo from the demo gallery?")) {
      return;
    }

    setPhotos((previous) =>
      previous.filter((photo) => photo.id !== id)
    );
  };

  const emptyTrash = () => {
    if (!window.confirm("Permanently delete all photos in Recently Deleted?")) {
      return;
    }

    setPhotos((previous) =>
      previous.filter((photo) => !photo.deleted)
    );
  };

  return (
    <section className="gallery-content">

      <div className="trash-notice">
        <span>ⓘ</span>
        <p>
          This is a demo trash folder. Permanent deletion cannot be undone.
        </p>
      </div>

      <div className="trash-heading">

        <div>
          <h2>Recently Deleted</h2>
          <p>{deletedPhotos.length} deleted memories</p>
        </div>

        {deletedPhotos.length > 0 && (
          <button
            className="empty-trash-button"
            onClick={emptyTrash}
          >
            Empty trash
          </button>
        )}

      </div>

      {deletedPhotos.length > 0 ? (

        <div className="photo-grid">

          {deletedPhotos.map((photo) => (
            <article className="photo-card" key={photo.id}>

              <div className="photo-image-button">
                <img src={photo.image} alt={photo.title} />
                <span className="photo-category">Deleted</span>
              </div>

              <div className="photo-card-info">

                <div>
                  <h3>{photo.title}</h3>
                  <p>{photo.date}</p>
                </div>

              </div>

              <div className="trash-card-actions">

                <button onClick={() => restorePhoto(photo.id)}>
                  ↶ Restore
                </button>

                <button onClick={() => permanentlyDelete(photo.id)}>
                  Delete forever
                </button>

              </div>

            </article>
          ))}

        </div>

      ) : (

        <div className="empty-gallery">
          <div>♧</div>
          <h2>Your trash is empty</h2>
          <p>Deleted photos will appear here.</p>
        </div>

      )}

    </section>
  );
}

export default RecentlyDeleted;
