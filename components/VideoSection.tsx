"use client";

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
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/VOeApNjlb8M"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          style={{ position: "absolute", top: 0, left: 0 }}
        ></iframe>
      </Card>
    </section>
  );
};

export default VideoSection;
