import { Link } from "react-router-dom";

const milestones = [
  { year: "1999", event: "JetBee founded in Berlin, Germany" },
  { year: "2005", event: "Expanded to 50 countries worldwide" },
  { year: "2010", event: "Launched e-commerce fulfillment services" },
  { year: "2015", event: "Surpassed 10,000 active customers" },
  { year: "2019", event: "Introduced lithium battery shipping certification" },
  { year: "2024", event: "Now serving 200+ countries, 50,000+ customers" },
];

export default function About() {
  return (
    <div className="bg-white text-black font-['Raleway',sans-serif]">
      {/* HERO */}
      <section className="relative bg-white overflow-hidden py-20">
        <div className="absolute left-0 top-0 h-full w-2 bg-yellow-400" />
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.24em] uppercase mb-4">Our Story</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
            About
            <span className="text-yellow-500"> JetBee</span>
          </h1>
          <p className="text-gray-700 mt-5 text-base md:text-lg max-w-3xl">
            Founded in 1999, JetBee has grown from a small German shipping company into a worldwide logistics powerhouse serving customers in 200+ countries.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <p className="text-red-600 font-bold text-sm tracking-[0.3em] uppercase mb-4">Our Mission</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-none mb-8">
              TRUSTED BY
              <br />THOUSANDS
              <br /><span className="text-red-500">WORLDWIDE</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
              We build our service on a foundation of absolute trust, ensuring every package—from a small parcel to a large freight shipment—reaches its global destination securely.
            </p>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-10">
              Our commitment to innovation, transparency, and customer satisfaction has made us one of Europe's most trusted shipping partners.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { val: "25+", label: "Years Experience" },
                { val: "200+", label: "Countries" },
                { val: "50K+", label: "Customers" },
                { val: "99.8%", label: "On-Time Rate" },
              ].map((s, i) => (
                <div key={i} className="border-l-4 border-red-600 pl-4">
                  <div className="text-4xl font-black text-red-600">{s.val}</div>
                  <div className="text-gray-500 text-sm uppercase tracking-widest">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-black text-white p-6 md:p-10">
              <div className="mb-6 inline-block rounded-lg bg-white px-4 py-2">
                <img src="/logo.png" alt="JetBee logo" className="h-10 w-auto" />
              </div>
              <h3 className="text-3xl font-black mb-3">Why "JetBee"?</h3>
              <p className="text-gray-400 leading-relaxed">
                Like a bee, we're fast, efficient, and always on the move. We work tirelessly to carry your precious cargo—just as bees carry pollen—to destinations across the globe. Speed meets precision. That's the JetBee promise.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
              <div className="bg-yellow-400 p-6 text-center">
                <div className="text-3xl font-black">4.8★</div>
                <div className="text-xs uppercase tracking-widest mt-1">Google</div>
              </div>
              <div className="bg-red-600 text-white p-6 text-center">
                <div className="text-3xl font-black">PCI</div>
                <div className="text-xs uppercase tracking-widest mt-1">DSS</div>
              </div>
              <div className="bg-black text-white p-6 text-center">
                <div className="text-3xl font-black">ISO</div>
                <div className="text-xs uppercase tracking-widest mt-1">Certified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-black text-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-16">
          <p className="text-yellow-400 font-bold text-sm tracking-[0.3em] uppercase mb-4">Our Journey</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-12 md:mb-16">
            25 YEARS OF<br /><span className="text-red-500">EXCELLENCE</span>
          </h2>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-700" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className="flex items-start gap-4 md:gap-8 group">
                  <div className="relative z-10 w-16 h-16 bg-red-600 group-hover:bg-yellow-400 transition-colors flex items-center justify-center shrink-0">
                    <span className="text-xs font-black text-white group-hover:text-black">{m.year}</span>
                  </div>
                  <div className="pt-4">
                    <p className="text-white font-bold text-lg">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-neutral-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="bg-yellow-400 rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight">Join the JetBee family</h2>
            <p className="text-black/80 text-lg mb-8">Start shipping with us today. Registration is completely free.</p>
            <Link to="/quote" className="bg-black text-white px-12 py-4 font-black uppercase tracking-wider hover:bg-red-600 transition-all text-lg inline-block">
              Register Free →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
