import { Link } from "react-router-dom";

const services = [
  {
    icon: "📦",
    title: "Package Forwarding",
    desc: "Receive a German shipping address and have your purchases forwarded globally. Shop from any European retailer and we handle the rest.",
    features: ["Dedicated German address", "Package inspection", "Secure storage up to 90 days", "Global delivery"],
    color: "red",
  },
  {
    icon: "🚢",
    title: "Freight Forwarding",
    desc: "Ideal for large or heavy items requiring special handling. We manage full logistics from pickup to final delivery.",
    features: ["Sea & air freight options", "Palletization & labeling", "Customs clearance", "Real-time tracking"],
    color: "yellow",
  },
  {
    icon: "🛒",
    title: "Concierge Service",
    desc: "We buy products on your behalf from European retailers. No credit card? No German bank account? No problem.",
    features: ["Purchase assistance", "Price negotiation", "Returns management", "Authentication checks"],
    color: "black",
  },
  {
    icon: "🔄",
    title: "Repack & Consolidate",
    desc: "Combine multiple packages into one shipment to dramatically save on international shipping costs.",
    features: ["Multi-package merging", "Custom packaging", "Up to 80% savings", "Protective wrapping"],
    color: "red",
  },
  {
    icon: "⚡",
    title: "Drop Shipment",
    desc: "Direct shipping without time-consuming opening, checking, repacking. Perfect for e-commerce businesses.",
    features: ["No warehouse handling", "Direct to customer", "Branded packaging", "Bulk discounts"],
    color: "yellow",
  },
  {
    icon: "🛡️",
    title: "Transport Insurance",
    desc: "Every package automatically insured for a minimum of €500. Full peace of mind on every shipment.",
    features: ["€500 minimum coverage", "Damage protection", "Loss coverage", "Fast claims process"],
    color: "black",
  },
];

const colorMap = {
  red: { accent: "bg-red-600", text: "text-red-600", border: "border-red-600" },
  yellow: { accent: "bg-yellow-400", text: "text-yellow-500", border: "border-yellow-400" },
  black: { accent: "bg-black", text: "text-black", border: "border-black" },
};

export default function Services() {
  return (
    <div className="bg-white text-black font-['Raleway',sans-serif]">
      <section className="relative bg-white overflow-hidden py-16 md:py-20">
        <div className="absolute left-0 top-0 h-full w-2 bg-yellow-400" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.24em] uppercase mb-4">What We Offer</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
            Shipping services that
            <span className="text-yellow-500"> scale with you</span>
          </h1>
          <p className="text-gray-700 mt-5 text-base md:text-lg max-w-3xl">
            Whether you are shopping personally or handling high-volume fulfillment,
            JetBee gives you reliable forwarding, warehousing, and shipping support.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-14 md:py-20 bg-[#f4f4f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => {
              const c = colorMap[s.color];
              return (
                <div key={i} className={`rounded-xl border ${c.border} bg-white p-6 md:p-8 group hover:shadow-lg transition-all`}>
                  <div className={`w-14 h-14 ${c.accent} rounded-md flex items-center justify-center text-2xl mb-6`}>
                    {s.icon}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tight">{s.title}</h3>
                  <p className="text-gray-700 mb-6 text-sm leading-relaxed">
                    {s.desc}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {s.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <span className={`${c.text} font-bold`}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/quote" className={`text-sm font-bold uppercase tracking-widest ${c.text}`}>
                    Get Quote →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT WE SHIP */}
      <section className="bg-black text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-yellow-400 font-bold text-sm tracking-[0.24em] uppercase mb-4">Your Global Shopping List</p>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black mb-10 md:mb-14 tracking-tight">
            What can we
            <span className="text-red-500"> forward?</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Alloy Wheels","Bikes","Freight","Furniture","Packages","Pallets","eBay Items","Household Goods","Spare Parts","Drop Ship","Electronics","Clothing","Luxury Goods","Auto Parts","Sports Gear","And More"].map((item, i) => (
              <div key={i} className="border border-gray-700 px-4 py-3 text-sm hover:border-yellow-400 hover:text-yellow-400 transition-all cursor-pointer">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-14 bg-neutral-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="bg-yellow-400 rounded-3xl p-8 md:p-14 text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 tracking-tight">Ready to get started?</h2>
            <p className="text-black/80 text-base md:text-lg mb-8">Get a free quote in under 60 seconds.</p>
            <Link to="/quote" className="bg-black text-white px-8 md:px-12 py-4 font-black uppercase tracking-wider hover:bg-red-600 transition-all text-base md:text-lg inline-block">
          Get Free Quote →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
