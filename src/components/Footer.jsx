import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-green-950 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              Greenstone Avocado
            </h2>

            <p className="text-gray-300 leading-7">
              Premium avocado seeds, grafted saplings, and farming guidance
              for farmers and agricultural businesses.
            </p>

            <div className="flex gap-4 mt-6">
              <a href="#">
                <FaFacebookF size={20} />
              </a>

              <a href="#">
                <FaInstagram size={20} />
              </a>

              <a href="#">
                <FaYoutube size={20} />
              </a>

              <a href="#">
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <div className="space-y-3">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/products">Products</FooterLink>
              <FooterLink to="/gallery">Gallery</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Our Products
            </h3>

            <div className="space-y-3">
              <p>Avocado Seeds</p>
              <p>Avocado Saplings</p>
              <p>Grafted Plants</p>
              <p>Bulk Orders</p>
              <p>Farmer Consultation</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-300">

              <div className="flex gap-3">
                <FaMapMarkerAlt className="mt-1" />
                <span>Your Farm Location</span>
              </div>

              <div className="flex gap-3">
                <FaPhoneAlt className="mt-1" />
                <span>+91 9876543210</span>
              </div>

              <div className="flex gap-3">
                <FaEnvelope className="mt-1" />
                <span>info@greenstoneavocado.com</span>
              </div>

              <div className="flex gap-3">
                <FaWhatsapp className="mt-1" />
                <span>WhatsApp Support</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-green-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Greenstone Avocado Farm & Nursery.
            All Rights Reserved.
          </p>

          <div className="flex gap-5 mt-4 md:mt-0 text-sm text-gray-400">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
          </div>

        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ to, children }) => (
  <Link
    to={to}
    className="block text-gray-300 hover:text-green-400 transition"
  >
    {children}
  </Link>
);