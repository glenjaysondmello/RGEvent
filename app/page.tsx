import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import { FaTools, FaShieldAlt, FaRocket, FaUsers } from "react-icons/fa";
import Button from "@/components/Button"; // Assuming Button is in ui folder
import Card from "@/components/Card"; // Assuming Card is in ui folder
// import CircularGallery from "@/components/ui/CircularGallery/CircularGallery";

// Lazy load the VideoGallery for better performance
const LazyVideoGallery = dynamic(() => import("@/components/VideoGallery"), {
  suspense: true,
  loading: () => (
    <div className="container mx-auto py-10 text-center">
      <p className="text-lg text-neutral-500">Loading Videos...</p>
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to RG Events. We deliver high performance, beautiful UI, and a smooth experience.",
  openGraph: {
    title: "Welcome to RG Events",
    description:
      "We deliver high performance, beautiful UI, and a smooth experience.",
    url: "https://www.rgevents.com",
    images: [
      {
        url: "/og-image.jpg", // Make sure this image exists in your /public folder
        width: 1200,
        height: 630,
        alt: "RG Events Homepage",
      },
    ],
    siteName: "RG Events",
  },
};

// Data for the services/features section
const services = [
  {
    icon: FaTools,
    title: "Custom Solutions",
    description: "Tailored services to meet your unique business needs.",
  },
  {
    icon: FaShieldAlt,
    title: "Secure & Reliable",
    description: "Top-tier security with dependable performance.",
  },
  {
    icon: FaRocket,
    title: "Fast Deployment",
    description: "Get started quickly with our streamlined process.",
  },
  {
    icon: FaUsers,
    title: "24/7 Support",
    description: "Dedicated team ready to assist you anytime.",
  },
];

// Data for the testimonials section
const testimonials = [
  {
    quote:
      "RG Events transformed our vision into a stunning reality. Their attention to detail and creative approach were exceptional!",
    author: "Jane Doe",
    title: "CEO, Event Solutions Co.",
  },
  {
    quote:
      "The UI/UX design provided by RG Events significantly boosted our user engagement. Truly professional and impactful work.",
    author: "John Smith",
    title: "Marketing Director, Global Tech",
  },
  {
    quote:
      "Outstanding production quality and seamless execution. We couldn't be happier with the results from RG Events.",
    author: "Emily White",
    title: "Project Lead, Creative Studio",
  },
];

const HomePage = () => {
  return (
    <main className="mt-16">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 z-[-1] h-full w-full object-cover"
        >
          <source src="/videointro.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="container mx-auto flex h-full items-center justify-center px-4">
          <div className="flex h-full flex-col items-center justify-center space-y-6 text-center text-white">
            <h1 className="font-mono text-5xl font-bold text-white [text-shadow:0_0_10px_rgba(0,0,0,0.7)] md:text-6xl">
              Welcome to RG Events
            </h1>
            <p className="text-xl text-white [text-shadow:0_0_6px_rgba(0,0,0,0.5)]">
              We deliver high performance, beautiful UI, and a smooth experience
            </p>
            <Link href="/contact">
              <Button
                variant="primary"
                size="lg"
                className="bg-teal-500 text-white text-lg px-8 py-6 rounded-lg hover:bg-teal-600 hover:scale-105 transition-transform"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Circular Gallery Section */}
      <section className="relative flex h-[600px] items-center justify-center bg-neutral-900 py-12">
        {/* <CircularGallery bend={3} textColor="#ffffff" borderRadius={0.05} /> */}
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold">Circular Gallery Placeholder</h2>
          <p>This component will be rendered here.</p>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="mb-12 text-center font-mono text-3xl font-bold text-neutral-900 md:text-4xl">
          What We Offer
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card
              key={index}
              className="flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <service.icon
                className="mb-4 h-12 w-12 text-accent"
                aria-hidden="true"
              />
              <h3 className="mb-2 font-mono text-xl font-bold text-neutral-800">
                {service.title}
              </h3>
              <p className="text-neutral-600">{service.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-neutral-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center font-mono text-3xl font-bold text-neutral-900 md:text-4xl">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="flex h-full flex-col justify-between bg-white"
              >
                <blockquote className="mb-4 text-lg italic text-neutral-700">
                  &quot;{testimonial.quote}&quot;
                </blockquote>
                <div>
                  <p className="font-semibold text-neutral-800">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-neutral-500">
                    {testimonial.title}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery Section */}
      <Suspense>
        <LazyVideoGallery />
      </Suspense>
    </main>
  );
};

export default HomePage;
