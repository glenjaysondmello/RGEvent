"use client";

import ReactPlayer from "react-player";
import Card from "./Card"; // Using the new Card component

const VideoSection = () => {
  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-3xl md:text-4xl font-mono font-bold text-neutral-900 mb-8 text-center">
        Watch Our Story
      </h2>
      <Card
        className="relative pt-[56.25%] overflow-hidden rounded-xl shadow-xl border-none" // 16:9 aspect ratio
        aria-label="Company story video"
      >
        <ReactPlayer
          url="https://youtu.be/VOeApNjlb8M?si=btM8-egvxA4uG4hG"
          width="100%"
          height="100%"
          style={{ position: "absolute", top: 0, left: 0 }}
          controls
          playing={false} // Start not playing
          light={true} // Show thumbnail until played
          playIcon={
            <button
              className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white text-5xl rounded-lg opacity-80 hover:opacity-100 transition-opacity"
              aria-label="Play video"
            >
              <FaPlayCircle />
            </button>
          }
        />
      </Card>
    </section>
  );
};

export default VideoSection;
import { FaPlayCircle } from "react-icons/fa"; // Import play icon
