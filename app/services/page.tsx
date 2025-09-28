import type { Metadata } from "next";
import { FaTools, FaShieldAlt, FaRocket, FaUsers } from "react-icons/fa";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Our Services - RG Events",
  description:
    "Explore the range of services offered by RG Events, from custom solutions to fast deployment and 24/7 support.",
  openGraph: {
    title: "Our Services - RG Events",
    description:
      "Explore the range of services offered by RG Events, from custom solutions to fast deployment and 24/7 support.",
    url: "https://www.rgevents.com/services",
    images: [
      {
        url: "https://www.rgevents.com/og-image.jpg", // Replace with an actual OG image
        width: 1200,
        height: 630,
        alt: "RG Events Services",
      },
    ],
    siteName: "RG Events",
  },
};

const services = [
  {
    icon: FaTools,
    title: "Custom Solutions",
    description:
      "Tailored services to meet your unique business needs, ensuring a perfect fit for every project.",
  },
  {
    icon: FaShieldAlt,
    title: "Secure & Reliable",
    description:
      "Benefit from top-tier security protocols and dependable performance, giving you peace of mind.",
  },
  {
    icon: FaRocket,
    title: "Fast Deployment",
    description:
      "Get your projects up and running quickly with our streamlined processes and efficient execution.",
  },
  {
    icon: FaUsers,
    title: "24/7 Support",
    description:
      "Our dedicated team is ready to assist you anytime, providing continuous support and guidance.",
  },
  {
    icon: FaTools, // Using a duplicate icon for illustration; replace with unique if available
    title: "Expert Consultation",
    description:
      "Receive professional advice and strategic insights to optimize your event planning and execution.",
  },
  {
    icon: FaShieldAlt, // Using a duplicate icon for illustration; replace with unique if available
    title: "Quality Assurance",
    description:
      "Rigorous quality checks ensure every aspect of your event meets the highest standards.",
  },
  {
    icon: FaRocket, // Using a duplicate icon for illustration; replace with unique if available
    title: "Innovative Technology",
    description:
      "Leveraging the latest technological advancements to create immersive and engaging experiences.",
  },
  {
    icon: FaUsers, // Using a duplicate icon for illustration; replace with unique if available
    title: "Client Partnership",
    description:
      "We work collaboratively with our clients, fostering strong relationships built on trust and mutual success.",
  },
];

const ServicesPage = () => {
  return (
    <main className="min-h-screen pt-20">
      {" "}
      {/* pt-20 to account for fixed navbar */}
      <div className="container mx-auto px-4 py-10 mt-10">
        <h1 className="text-4xl md:text-5xl font-mono font-bold text-neutral-900 mb-12 text-center">
          Our Services
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group flex flex-col items-start p-6 border border-neutral-200 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1 focus-within:ring-2 focus-within:ring-primary focus-within:border-primary"
            >
              <service.icon
                className="w-10 h-10 text-accent mb-4 group-hover:text-primary transition-colors"
                aria-hidden="true"
              />
              <h2 className="text-xl font-bold font-mono text-neutral-800 mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ServicesPage;
