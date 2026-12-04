
import Link from "next/link";
import {
  HeartHandshake,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-5 pt-16 pb-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo & Description */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <HeartHandshake size={25} />
              </div>

              <span className="text-2xl font-bold">
                Social<span className="text-emerald-500">Connect</span>
              </span>
            </Link>

            <p className="text-gray-400 leading-7 text-sm mb-6">
              Connecting people, inspiring action, and building stronger
              communities through meaningful social events.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-emerald-600 flex items-center justify-center transition"
              >
                <FaFacebookF  size={19} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-emerald-600 flex items-center justify-center transition"
              >
                <FaInstagram  size={19} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-emerald-600 flex items-center justify-center transition"
              >
                <FaLinkedinIn  size={19} />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-emerald-600 flex items-center justify-center transition"
              >
                <FaXTwitter  size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/upcoming-events" className="hover:text-emerald-400 transition">
                  Upcoming Events
                </Link>
              </li>

              <li>
                <Link href="/about" className="hover:text-emerald-400 transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/contact" className="hover:text-emerald-400 transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Event Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Event Categories
            </h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <Link href="/upcoming-events" className="hover:text-emerald-400 transition">
                  Education
                </Link>
              </li>

              <li>
                <Link href="/upcoming-events" className="hover:text-emerald-400 transition">
                  Environment
                </Link>
              </li>

              <li>
                <Link href="/upcoming-events" className="hover:text-emerald-400 transition">
                  Healthcare
                </Link>
              </li>

              <li>
                <Link href="/upcoming-events" className="hover:text-emerald-400 transition">
                  Community Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Get in Touch
            </h3>

            <ul className="space-y-5 text-gray-400 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={19} className="text-emerald-500 shrink-0" />
                <span>hello@socialconnect.com</span>
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={19} className="text-emerald-500 shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>

            <Link
              href="/upcoming-events"
              className="inline-flex items-center gap-2 mt-7 text-emerald-400 hover:text-emerald-300 font-semibold text-sm transition"
            >
              Explore Events
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} SocialConnect. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link href="/privacy-policy" className="hover:text-emerald-400 transition">
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-emerald-400 transition">
              Terms & Conditions
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
