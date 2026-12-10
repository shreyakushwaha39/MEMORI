
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import photosData from "../data/photos";

function AISearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const [photos] = useState(() => {
    try {
      const saved = localStorage.getItem("memori-demo-photos");
      return saved ? JSON.parse(saved) : photosData;
    } catch {
      return photosData;
    }
  });

  const suggestions = [
    "Show my nature photos",
    "Find travel memories",
    "Show photography",
    "Find December memories"
  ];

  const results = useMemo(() => {
    const activePhotos = photos.filter((photo) => !photo.deleted);

    if (!query.trim()) return [];

    const normalized = query.toLowerCase();

    const words = normalized
      .replace(/[^\w\s]/g, "")
      .split(/\s+/)
      .filter((word) =>
        !["show", "find", "my", "me", "the", "photos", "pictures",
          "memories", "from", "in", "of", "all"].includes(word)
      );

    if (words.length === 0) return [];

    return activePhotos.filter((photo) => {
      const searchableText = [
        photo.title,
        photo.category,
        photo.location,
        photo.date
      ]
        .join(" ")
        .toLowerCase();

      return words.some((word) => searchableText.includes(word));
    });
  }, [photos, query]);

  return (
    <section className="ai-search-page">

      <div className="ai-search-hero">
        <div className="ai-search-icon">✧</div>

        <span className="ai-eyebrow">YOUR MEMORIES, JUST A QUESTION AWAY</span>

        <h2>Find any memory.</h2>

        <p>
          Describe the moment you're looking for.
          You don't need to remember its filename.
        </p>

        <div className="ai-search-box">
          <span>⌕</span>

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try: Show my nature photos..."
          />

          {query && (
            <button onClick={() => setQuery("")} aria-label="Clear search">
              ×
            </button>
          )}
        </div>

        <div className="ai-suggestions">
          <span>Try asking</span>

          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setQuery(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {query.trim() && (
        <div className="ai-search-results">

          <div className="ai-section-heading">
            <div>
              <h2>Search results</h2>
              <p>
                {results.length} matching memories
              </p>
            </div>
          </div>

          {results.length > 0 ? (

            <div className="photo-grid">

              {results.map((photo) => (
                <button
                  className="ai-result-card"
                  key={photo.id}
                  onClick={() => navigate("/gallery")}
                >
                  <img src={photo.image} alt={photo.title} />

                  <div>
                    <h3>{photo.title}</h3>
                    <p>{photo.category} · {photo.date}</p>
                  </div>
                </button>
              ))}

            </div>

          ) : (

            <div className="empty-gallery">
              <div>⌕</div>
              <h2>No matching memories</h2>
              <p>Try a different description or keyword.</p>
            </div>

          )}

        </div>
      )}

      <div className="ai-demo-note">
        <span>✧</span>
        Demo search uses photo titles, categories, dates and locations.
        Semantic AI search will be added through the AI backend later.
      </div>

    </section>
  );
}

export default AISearch;
