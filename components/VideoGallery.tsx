"use client";

import Card from "./Card"; // Using your Card component

const videoUrls = [
  "https://www.youtube.com/embed/WOZSI2_m-3o",
  "https://www.youtube.com/embed/PuozpNLfz7I",
  "https://www.youtube.com/embed/he1KGC9dkeE",
];

const VideoGallery = () => {
  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-3xl md:text-4xl font-mono font-bold text-neutral-900 mb-8 text-center">
        Event Highlights
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {videoUrls.map((url, index) => (
          <Card
            key={index}
            className="overflow-hidden rounded-lg shadow-md aspect-video"
            aria-label={`Video highlight ${index + 1}`}
          >
            <iframe
              className="w-full h-full"
              src={url}
              title={`Event Highlight ${index + 1}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy" // Optimized loading
            />
          </Card>
        ))}
      </div>
    </section>
  );
};

export default VideoGallery;
