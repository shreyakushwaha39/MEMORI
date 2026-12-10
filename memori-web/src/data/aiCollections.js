
import photosData from "./photos";

const savedPhotos = (() => {
  try {
    const saved = localStorage.getItem("memori-demo-photos");
    return saved ? JSON.parse(saved) : photosData;
  } catch {
    return photosData;
  }
})();

const activePhotos = savedPhotos.filter((photo) => !photo.deleted);

const categoryCollections = Object.values(
  activePhotos.reduce((groups, photo) => {
    const category = photo.category || "Other";

    if (!groups[category]) {
      groups[category] = {
        id: `category-${category.toLowerCase()}`,
        title: `${category} Memories`,
        subtitle: `Moments from your ${category.toLowerCase()} collection`,
        category,
        photos: []
      };
    }

    groups[category].photos.push(photo);
    return groups;
  }, {})
);

const locationCollections = Object.values(
  activePhotos.reduce((groups, photo) => {
    const location = photo.location;

    if (!location) return groups;

    if (!groups[location]) {
      groups[location] = {
        id: `location-${location.toLowerCase().replace(/\s+/g, "-")}`,
        title: location,
        subtitle: "Memories from this location",
        category: "Places",
        photos: []
      };
    }

    groups[location].photos.push(photo);
    return groups;
  }, {})
);

const collections = [
  ...categoryCollections,
  ...locationCollections
];

export default collections;
