import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-neutral-900 px-6 md:px-20 py-12 text-neutral-500">
      <div className="container mx-auto flex flex-col md:flex-row justify-between flex-wrap">
        {/* Left Section: Logo and Description */}
        <div className="max-w-xs mb-10 md:mb-0 md:pr-8">
          <Link
            href="/"
            className="flex items-center mb-4"
            aria-label="RG Events Homepage"
          >
            <Image
              src="/logo.png"
              alt="RG Events Logo"
              width={100}
              height={100}
              quality={80}
              objectFit="contain"
            />
          </Link>
          <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
            mediaPro is a premier technical production company based in the UAE,
            with a prominent presence in the Middle East, Asia and Europe.
          </p>

          <p className="font-semibold text-neutral-300 mb-2">Follow Us</p>
          <div className="flex space-x-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="w-5 h-5 text-neutral-400 hover:text-primary transition-colors" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram className="w-5 h-5 text-neutral-400 hover:text-primary transition-colors" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF className="w-5 h-5 text-neutral-400 hover:text-primary transition-colors" />
            </a>
          </div>
        </div>

        {/* Columns Section */}
        <div className="flex flex-wrap justify-between flex-1 md:ml-20">
          {/* Column 1 */}
          <div className="flex flex-col space-y-2 min-w-[150px] mb-8">
            <h3 className="font-bold text-primary mb-1">Explore mediaPro</h3>
            <Link
              href="/about"
              className="hover:text-primary transition-colors"
            >
              About Us
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Our Legacy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Vision
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Mission
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Group of Companies
            </Link>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col space-y-2 min-w-[150px] mb-8">
            <h3 className="font-bold text-primary mb-1">Projects</h3>
            <Link href="#" className="hover:text-primary transition-colors">
              Ceremonies
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Concerts & Festivals
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Special Events
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Sports
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Corporate Events
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Trade Shows
            </Link>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col space-y-2 min-w-[150px] mb-8">
            <h3 className="font-bold text-primary mb-1">Products & Services</h3>
            <Link href="#" className="hover:text-primary transition-colors">
              Audio
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Video
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Lighting
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Rigging
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Power
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Backline
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Staging
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Automation
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Stage Effects
            </Link>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col space-y-2 min-w-[150px] mb-8">
            <h3 className="font-bold text-primary mb-1">Insights</h3>
            <Link href="#" className="hover:text-primary transition-colors">
              News
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Showcase
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Recognition
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              New addition
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Training
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Partnership
            </Link>
          </div>
        </div>
      </div>

      <div className="text-center pt-10 text-sm text-neutral-500 border-t border-neutral-700 mt-8">
        Copyright © 2024 mediaPro International. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
