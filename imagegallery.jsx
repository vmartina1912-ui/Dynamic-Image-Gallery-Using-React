
import React from "react";
import ImageCard from "./ImageCard";

function ImageGallery() {

  // Array of objects containing image details
  const images = [
    {
      id: 1,
      imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
      title: "Beautiful Mountains",
      description: "Enjoy the beauty of nature and mountains."
    },
    {
      id: 2,
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
      title: "Ocean View",
      description: "Relax and enjoy the beautiful ocean view."
    },
    {
      id: 3,
      imageUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
      title: "Nature Landscape",
      description: "Explore beautiful landscapes and greenery."
    },
    {
      id: 4,
      imageUrl: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600",
      title: "Blue Sea",
      description: "Experience the peaceful blue sea."
    },
    {
      id: 5,
      imageUrl: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
      title: "Sunrise",
      description: "A beautiful sunrise over the landscape."
    },
    {
      id: 6,
      imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
      title: "Green Forest",
      description: "Discover the beauty of a green forest."
    }
  ];

  return (
    <>
      <h1 className="gallery-heading">Dynamic Image Gallery</h1>

      <div className="gallery-container">

        {images.map((image) => (
          <ImageCard
            key={image.id}
            imageUrl={image.imageUrl}
            title={image.title}
            description={image.description}
          />
        ))}

      </div>
    </>
  );
}

export default ImageGallery;
