import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-yellow-400 text-black font-['Raleway',sans-serif]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="bg-white border border-black/10 rounded-xl px-3 py-2 inline-block mb-3">
              <img src="/logo.png" alt="Jetbee" className="w-40" />
            </div>
            <p className="text-sm leading-7">
              Jetbee GmbH
              <br />
              Allee 23
              <br />D - 16303 Berlin
            </p>
          </div>

          <div>
            <h4 className="font-black text-xl md:text-2xl mb-3">Company</h4>
            <ul className="space-y-2 text-base md:text-lg">
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:underline">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:underline">
                  Concierge Service
                </Link>
              </li>
              <li>
                <Link to="/quote" className="hover:underline">
                  Shipping Cost Calculator
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:underline">
                  Lithium Battery Shipping
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-xl md:text-2xl mb-3">Legal</h4>
            <ul className="space-y-2 text-base md:text-lg">
              <li>
                <Link to="/legal-notice" className="hover:underline">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:underline">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/insured-international-shipment" className="hover:underline">
                  Insured International Shipment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-xl md:text-2xl mb-3">Connect</h4>
            <ul className="space-y-2 text-base md:text-lg mb-4">
              <li>
                <a href="/contact" className="hover:underline">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="mailto:info@jetbee.com" className="hover:underline">
                  info@jetbee.com
                </a>
              </li>
              <li>
                <a href="tel:+48746601138" className="hover:underline">
                  +49 30 60980660
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-2">
              {[
                FaFacebookF,
                FaXTwitter,
                FaYoutube,
                FaInstagram,
                FaLinkedinIn,
                FaPinterestP,
              ].map((Icon, idx) => (
                <span
                  key={idx}
                  className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center"
                >
                  <Icon size={12} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-black/20">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-3 text-sm flex flex-wrap justify-between gap-3">
          <p>Copyright © 2026 Jetbee.com</p>
        </div>
      </div>
    </footer>
  );
}
