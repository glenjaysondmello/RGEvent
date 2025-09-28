import type { Metadata } from "next";
import Image from "next/image";
import Gallery from "@/components/Gallery";
import VideoSection from "@/components/VideoSection";
import Card from "@/components/Card"; // Assuming a Card component for consistency

export const metadata: Metadata = {
  title: "About Us - RG Events",
  description:
    "Learn more about RG Events and our commitment to delivering impactful digital experiences. Discover our journey, values, and what drives us.",
  openGraph: {
    title: "About Us - RG Events",
    description:
      "Learn more about RG Events and our commitment to delivering impactful digital experiences. Discover our journey, values, and what drives us.",
    url: "https://www.rgevents.com/about",
    images: [
      {
        url: "https://www.rgevents.com/og-image.jpg", // Replace with an actual OG image
        width: 1200,
        height: 630,
        alt: "RG Events About Us",
      },
    ],
    siteName: "RG Events",
  },
};

const AboutPage = () => {
  return (
    <main className="min-h-screen pt-20">
      {" "}
      {/* pt-20 to account for fixed navbar */}
      <section className="container mx-auto px-4 py-10 mt-10">
        <h1 className="text-4xl md:text-5xl font-mono font-bold text-neutral-900 mb-6 text-center">
          About Us
        </h1>
        <p className="text-lg md:text-xl text-neutral-700 max-w-3xl mx-auto text-center leading-relaxed">
          We are a team of passionate innovators committed to delivering
          impactful digital experiences. Our journey began with a shared belief
          in the power of technology to transform lives. Today, we continue to
          build scalable, secure, and user-friendly applications that empower
          businesses and individuals to achieve more.
        </p>
      </section>
      <section className="container mx-auto px-4 py-10">
        <h2 className="text-3xl md:text-4xl font-mono font-bold text-neutral-900 mb-8 text-center">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="text-center">
            <h3 className="text-xl font-bold font-mono text-neutral-800 mb-2">
              Innovation
            </h3>
            <p className="text-neutral-600">
              Constantly seeking new and creative solutions to complex
              challenges.
            </p>
          </Card>
          <Card className="text-center">
            <h3 className="text-xl font-bold font-mono text-neutral-800 mb-2">
              Integrity
            </h3>
            <p className="text-neutral-600">
              Upholding the highest ethical standards in all our endeavors.
            </p>
          </Card>
          <Card className="text-center">
            <h3 className="text-xl font-bold font-mono text-neutral-800 mb-2">
              Excellence
            </h3>
            <p className="text-neutral-600">
              Committed to delivering outstanding quality and exceeding
              expectations.
            </p>
          </Card>
          <Card className="text-center">
            <h3 className="text-xl font-bold font-mono text-neutral-800 mb-2">
              Collaboration
            </h3>
            <p className="text-neutral-600">
              Working together with clients and partners to achieve shared
              success.
            </p>
          </Card>
          <Card className="text-center">
            <h3 className="text-xl font-bold font-mono text-neutral-800 mb-2">
              Customer Focus
            </h3>
            <p className="text-neutral-600">
              Prioritizing client needs and striving to provide exceptional
              service.
            </p>
          </Card>
          <Card className="text-center">
            <h3 className="text-xl font-bold font-mono text-neutral-800 mb-2">
              Growth
            </h3>
            <p className="text-neutral-600">
              Fostering continuous learning and development for our team.
            </p>
          </Card>
        </div>
      </section>
      <Gallery />
      <VideoSection />
    </main>
  );
};

export default AboutPage;
