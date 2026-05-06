import { Link } from "react-router-dom";

const steps = [
  {
    num: "01",
    title: "Register for Free",
    desc: "Create your JetBee account in under 2 minutes. No credit card required. Get instant access to your personal German shipping address.",
    icon: "✍️",
    color: "bg-yellow-400",
  },
  {
    num: "02",
    title: "Shop Online",
    desc: "Use your unique JetBee address when shopping at any German or European online store. Shop like a local from anywhere in the world.",
    icon: "🛍️",
    color: "bg-red-600",
  },
  {
    num: "03",
    title: "We Receive & Inspect",
    desc: "Your packages arrive at our warehouse within 24 hours. We inspect, photograph, and notify you immediately upon arrival.",
    icon: "📦",
    color: "bg-black",
  },
  {
    num: "04",
    title: "Choose Your Options",
    desc: "Decide whether to consolidate multiple packages, repack, add insurance, or ship as-is. Full control through your online dashboard.",
    icon: "⚙️",
    color: "bg-yellow-400",
  },
  {
    num: "05",
    title: "We Ship Worldwide",
    desc: "We handle customs documentation, labeling, and carrier selection. Your package is dispatched to 200+ countries.",
    icon: "✈️",
    color: "bg-red-600",
  },
  {
    num: "06",
    title: "Track & Receive",
    desc: "Real-time tracking from our warehouse to your doorstep. Get delivery notifications at every step of the journey.",
    icon: "📍",
    color: "bg-black",
  },
];

const fulfillmentSteps = [
  { step: "Step 1", title: "Inbound", desc: "We inbound your stock within approx. 24 hours", icon: "📥" },
  { step: "Step 2", title: "Warehousing", desc: "We store products ensuring they are in perfect condition", icon: "🏭" },
  { step: "Step 3", title: "Pick & Pack", desc: "Orders processed automatically and packed per your guidelines", icon: "📦" },
  { step: "Step 4", title: "Delivery", desc: "1-day delivery to Germany, shipping to 40+ countries", icon: "🚚" },
  { step: "Step 5", title: "Returns Handling", desc: "Each return checked according to your instructions", icon: "↩️" },
];

export default function HowItWorks() {
  return (
    <div className="bg-white text-black font-['Raleway',sans-serif]">
      <section className="relative bg-white overflow-hidden py-20">
        <div className="absolute left-0 top-0 h-full w-2 bg-yellow-400" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.24em] uppercase mb-4">Simple Process</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
            How JetBee
            <span className="text-yellow-500"> works</span>
          </h1>
          <p className="text-gray-700 mt-5 text-base md:text-lg max-w-3xl">
            Ship from Germany to anywhere in the world in clear, guided steps.
          </p>
        </div>
      </section>

      {/* 6 STEPS */}
      <section className="py-14 md:py-20 bg-[#f4f4f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {steps.map((s, i) => (
              <div key={i} className="rounded-xl border border-black/10 bg-white p-6 md:p-8 group hover:shadow-lg transition-all relative">
                <div className="text-7xl md:text-8xl font-black text-gray-100 absolute top-4 right-6 select-none">{s.num}</div>
                <div className={`w-12 h-12 ${s.color} flex items-center justify-center text-xl mb-6`}>{s.icon}</div>
                <h3 className="text-2xl font-black mb-3 relative z-10">{s.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed relative z-10">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E-COMMERCE FULFILLMENT */}
      <section className="bg-black text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-red-500 font-bold text-sm tracking-[0.3em] uppercase mb-4">For E-commerce Businesses</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-12 md:mb-16">
            FULFILLMENT<br /><span className="text-yellow-400">STEP BY STEP</span>
          </h2>
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-8 left-8 right-8 h-0.5 bg-gray-700 hidden lg:block" />
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {fulfillmentSteps.map((s, i) => (
                <div key={i} className="relative">
                  <div className="w-16 h-16 bg-red-600 flex items-center justify-center text-2xl mb-6 relative z-10">{s.icon}</div>
                  <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-2">{s.step}</p>
                  <h3 className="text-xl font-black mb-3">{s.title}</h3>
                  <p className="text-gray-400 text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ TEASER */}
      <section className="py-14 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.3em] uppercase mb-4 text-center">Common Questions</p>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-10 md:mb-16">FREQUENTLY ASKED</h2>
          <div className="space-y-0 border-2 border-black">
            {[
              { q: "How does package forwarding work from Germany?", a: "Register for free, get your personal German address, shop at any German/EU online store using that address, and we'll forward your packages worldwide." },
              { q: "How much does package forwarding cost?", a: "Shipping costs depend on weight, dimensions, and destination. Use our free quote calculator for an instant estimate. We start from €3.29." },
              { q: "How are shipping rates determined?", a: "Rates are based on actual weight or volumetric weight (whichever is higher), destination country, and chosen carrier service level." },
              { q: "Can you consolidate multiple packages?", a: "Yes! Our Repack & Consolidate service merges multiple packages into one shipment, saving up to 80% on shipping costs." },
              { q: "What carriers do you use?", a: "We partner with UPS, FedEx, DHL, TNT, Austrian Post, and Pakajo to ensure the best rates and coverage worldwide." },
            ].map((item, i) => (
              <details key={i} className="border-b border-black group">
                <summary className="p-4 md:p-6 font-bold text-base md:text-lg cursor-pointer flex justify-between items-center gap-3 hover:bg-black hover:text-white transition-all list-none">
                  {item.q}
                  <span className="text-red-500 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="px-4 md:px-6 pb-6 text-gray-600 text-sm leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-neutral-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="bg-yellow-400 rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight">Start shipping today</h2>
            <p className="text-black/80 text-lg mb-8">Registration is free and takes less than 2 minutes.</p>
            <Link to="/quote" className="bg-black text-white px-12 py-4 font-black uppercase tracking-wider hover:bg-red-600 transition-all text-lg inline-block">
              Register Free →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
