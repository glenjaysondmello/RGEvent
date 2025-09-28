"use client";

import ReactPlayer from "react-player"; // Lazy loads the player
import Card from "./Card"; // Using the new Card component
import { useState } from "react";

const videoUrls = [
  "https://youtu.be/WOZSI2_m-3o?si=HtorTmvweQzjnWF9",
  "https://youtu.be/PuozpNLfz7I?si=fL9YncwNQ8DgPg8e",
  "https://youtu.be/he1KGC9dkeE?si=s5htIGC6QcuSly8i",
];

const VideoGallery = () => {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  const handlePlay = (index: number) => {
    setPlayingIndex(index);
  };

  const handlePause = () => {
    setPlayingIndex(null);
  };

  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-3xl md:text-4xl font-mono font-bold text-neutral-900 mb-8 text-center">
        Event Highlights
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {videoUrls.map((url, index) => (
          <Card
            key={index}
            className="overflow-hidden rounded-lg shadow-md group aspect-video" // Use aspect-video for consistent ratio
            aria-label={`Video highlight ${index + 1}`}
          >
            <div className="relative w-full h-full">
              <ReactPlayer
                url={url}
                width="100%"
                height="100%"
                controls
                light={true} // Use light mode for thumbnails for better performance
                playIcon={
                  <button
                    className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white text-5xl rounded-lg opacity-80 group-hover:opacity-100 transition-opacity"
                    aria-label="Play video"
                  >
                    <FaPlayCircle />
                  </button>
                }
                onPlay={() => handlePlay(index)}
                onPause={handlePause}
                style={{ borderRadius: "8px", overflow: "hidden" }}
                className="react-player-responsive" // Custom class for styling
              />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default VideoGallery;

import { FaPlayCircle } from "react-icons/fa"; // Import play icon
