import Image from "next/image";
import Card from "./Card"; // Using the new Card component

const images = [
  "https://www.bing.com/th/id/OIP.0GmahDEIb8q6IoUY9hc5kQHaE7?w=244&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
  "https://www.bing.com/th/id/OIP.F1Ass4uhEfOmT6w-JP4t7wHaE7?w=246&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
  "https://www.bing.com/th/id/OIP.zPBeO44D6CI0xKl9bEdGlwHaE7?w=244&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
  "https://www.bing.com/th/id/OIP.1XerdekxkrB8LZ0F7PEmMgHaEK?w=245&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
  "https://www.bing.com/th/id/OIP.9c4_ncoq7i5KIRzo0t2WXgHaE8?w=245&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
  "https://www.bing.com/th/id/OIP.EAl9jO7qQ00twet6ht052wHaDY?w=244&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
];

const Gallery = () => {
  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-3xl md:text-4xl font-mono font-bold text-neutral-900 mb-8 text-center">
        Our Gallery
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <Card
            key={index}
            className="overflow-hidden rounded-lg shadow-md group cursor-pointer focus-within:ring-2 focus-within:ring-primary focus-within:border-primary"
            tabIndex={0}
            role="figure"
            aria-label={`Gallery image ${index + 1}`}
          >
            <div className="zoom-container">
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                width={500} // Approximate width, Next.js will optimize
                height={300} // Approximate height
                className="zoom-img w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={index < 3} // Prioritize first few images
              />
            </div>
            {/* Optional: Add a caption or title within the card if needed */}
            {/* <p className="mt-4 text-sm text-center text-neutral-600">Event highlight</p> */}
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
