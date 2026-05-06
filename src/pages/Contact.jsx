import { useState } from "react";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-white text-black font-['Raleway',sans-serif]">
      {/* HERO */}
      <section className="relative bg-white overflow-hidden py-20">
        <div className="absolute left-0 top-0 h-full w-2 bg-yellow-400" />
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.24em] uppercase mb-4">Get In Touch</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
            Contact
            <span className="text-yellow-500"> us</span>
          </h1>
          <p className="text-gray-700 mt-5 text-base md:text-lg max-w-3xl">
            We're here 24/7 to answer your questions and help with your shipping needs.
          </p>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid lg:grid-cols-2 gap-10 md:gap-16">
          {/* Left: Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-black mb-8 md:mb-10">GET IN <span className="text-red-500">TOUCH</span></h2>
            <div className="space-y-0 border-2 border-black">
              {[
                { icon: MapPin, label: "Address", val: "Schwedter Allee 23\nD - 16303 Schwedt, Germany" },
                { icon: Phone, label: "Phone", val: "+48 74 660 11 38" },
                { icon: Mail, label: "Email", val: "info@jetbee.com" },
                { icon: Clock3, label: "Support Hours", val: "24/7 for Business Plan\nMon-Fri 9-18 for others" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 md:gap-6 p-5 md:p-6 border-b border-black hover:bg-black hover:text-white transition-all group">
                  <div className="w-12 h-12 bg-yellow-400 group-hover:bg-red-600 transition-colors flex items-center justify-center text-xl shrink-0">
                    <item.icon size={20} strokeWidth={2.2} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 group-hover:text-gray-300 mb-1">{item.label}</p>
                    <p className="font-bold whitespace-pre-line">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="mt-10">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Follow Us</p>
              <div className="flex flex-wrap gap-3">
                {[FaFacebookF, FaXTwitter, FaYoutube, FaInstagram, FaLinkedinIn, FaPinterestP].map((Icon, i) => (
                  <div key={i} className="w-12 h-12 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer">
                    <Icon size={16} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <h2 className="text-3xl md:text-4xl font-black mb-8 md:mb-10">SEND A <span className="text-red-500">MESSAGE</span></h2>
            {sent ? (
              <div className="border-2 border-black p-8 md:p-12 text-center">
                <div className="text-6xl mb-6">✅</div>
                <h3 className="text-2xl md:text-3xl font-black mb-3">Message Sent!</h3>
                <p className="text-gray-500">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="mt-8 bg-black text-white px-8 py-3 font-black uppercase tracking-wider hover:bg-red-600 transition-all">
                  Send Another
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">Your Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border-2 border-gray-200 focus:border-black px-4 py-3 outline-none transition-colors"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border-2 border-gray-200 focus:border-black px-4 py-3 outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">Subject</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full border-2 border-gray-200 focus:border-black px-4 py-3 outline-none transition-colors"
                  >
                    <option value="">Select a topic</option>
                    <option>Package Forwarding</option>
                    <option>Freight Inquiry</option>
                    <option>Pricing Question</option>
                    <option>Technical Support</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">Message</label>
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border-2 border-gray-200 focus:border-black px-4 py-3 outline-none transition-colors resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-red-600 text-white py-4 font-black uppercase tracking-wider hover:bg-black transition-all text-lg"
                >
                  Send Message →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}
