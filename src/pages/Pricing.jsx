import { useState } from "react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Standard",
    subtitle: "Perfect to get started",
    price: "€0",
    period: "per month",
    color: "border-gray-300",
    accent: "bg-black",
    btnClass: "bg-black text-white hover:bg-red-600",
    features: [
      "60 Days Free Storage",
      "0.2 m³ Storage Scope",
      "Automated Consolidation",
      "Drop Shipment 5%",
      "Shipment Tracking",
      "Transport Insurance",
      "Standard Ship-out Speed",
    ],
    highlighted: false,
  },
  {
    name: "Premium",
    subtitle: "For your own business",
    price: "€5",
    period: "per month",
    color: "border-yellow-400",
    accent: "bg-yellow-400",
    btnClass: "bg-yellow-400 text-black hover:bg-yellow-300",
    features: [
      "90 Days Free Storage",
      "0.5 m³ Storage Scope",
      "Manual Consolidation",
      "Remove or Upload Docs",
      "Drop Shipment 15%",
      "Transport Insurance",
      "Standard Ship-out Speed",
    ],
    highlighted: false,
  },
  {
    name: "Business",
    subtitle: "Toolset for your Company",
    price: "€49",
    period: "per month",
    color: "border-red-600",
    accent: "bg-red-600",
    btnClass: "bg-red-600 text-white hover:bg-red-700",
    features: [
      "Unlimited Storage Time",
      "Pictures Incoming Packages",
      "Remove or Upload Documents",
      "Drop Shipment 15%",
      "24/7 Priority Support",
      "Palletization & Labeling",
      "Import Service & Clearance",
    ],
    highlighted: true,
  },
];

const shippingRates = [
  { size: "XS", dims: "Max 30x20x15 cm", weight: "Up to 2 kg", price: "From €3.29" },
  { size: "S", dims: "Max 40x30x20 cm", weight: "Up to 5 kg", price: "From €3.89" },
  { size: "M", dims: "Max 45x30x20 cm", weight: "Up to 10 kg", price: "From €5.59" },
  { size: "L", dims: "Max 60x40x30 cm", weight: "Up to 20 kg", price: "From €10.00" },
  { size: "XL", dims: "Max 200x80x60 cm", weight: "Up to 40 kg", price: "From €22.00" },
];

export default function Pricing() {
  const [selectedSize, setSelectedSize] = useState("M");

  return (
    <div className="bg-white text-black font-['Raleway',sans-serif]">
      {/* HERO */}
      <section className="relative bg-white overflow-hidden py-20">
      
        <div className="absolute left-0 top-0 h-full w-2 bg-yellow-400" />
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.24em] uppercase mb-4">Transparent Pricing</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
            Simple pricing for
            <span className="text-yellow-500"> every shipper</span>
          </h1>
          <p className="text-gray-700 mt-5 text-base md:text-lg max-w-3xl">
            No hidden fees. No surprises. Just straightforward shipping costs that work for everyone.
          </p>
        </div>
      </section>

      {/* SUBSCRIPTION PLANS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.3em] uppercase mb-4 text-center">Subscription Plans</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-center mb-12 md:mb-16">
            FLEXIBLE PLANS TO<br /><span className="text-red-500">SUIT YOUR NEEDS</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((p, i) => (
              <div
                key={i}
                className={`border-2 ${p.color} p-6 md:p-8 relative ${p.highlighted ? "bg-black text-white lg:scale-105 shadow-2xl" : "bg-white"}`}
              >
                {p.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-1.5 text-xs font-black uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <p className={`text-sm font-bold uppercase tracking-widest mb-2 ${p.highlighted ? "text-gray-400" : "text-gray-500"}`}>{p.subtitle}</p>
                <h3 className="text-3xl font-black mb-1">{p.name}</h3>
                <div className="flex items-end gap-2 my-6">
                  <span className="text-5xl md:text-6xl font-black">{p.price}</span>
                  <span className={`text-sm mb-2 ${p.highlighted ? "text-gray-400" : "text-gray-500"}`}>{p.period}</span>
                </div>
                <Link to="/quote" className={`block text-center py-4 font-black uppercase tracking-wider transition-all mb-8 ${p.btnClass}`}>
                  Register Now →
                </Link>
                <p className="font-bold text-sm uppercase tracking-widest mb-4 text-gray-500">{p.name} Includes:</p>
                <ul className="space-y-3">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <span className={`font-bold ${p.highlighted ? "text-yellow-400" : "text-red-600"}`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHIPPING RATES */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.3em] uppercase mb-4 text-center">Shipping Costs</p>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-6">SHIPPING FROM <span className="text-red-500">€3.29</span></h2>
          <p className="text-gray-500 text-center mb-12">All sizes up to 40 kg • Liability up to €750 included</p>

          {/* Size selector */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {shippingRates.map((r) => (
              <button
                key={r.size}
                onClick={() => setSelectedSize(r.size)}
                className={`px-4 md:px-6 py-3 font-black text-base md:text-lg border-2 transition-all ${selectedSize === r.size ? "bg-black text-white border-black" : "border-gray-300 hover:border-black"}`}
              >
                {r.size}
              </button>
            ))}
          </div>

          {/* Selected rate detail */}
          {(() => {
            const rate = shippingRates.find((r) => r.size === selectedSize);
            return (
              <div className="border-2 border-black p-8 md:p-12 text-center bg-black text-white">
                <div className="text-5xl md:text-6xl font-black text-yellow-400 mb-4">{rate.price}</div>
                <div className="text-xl md:text-2xl font-black mb-2">{rate.dims}</div>
                <div className="text-gray-400">{rate.weight}</div>
              </div>
            );
          })()}

          {/* Full table */}
          <div className="mt-12 border border-gray-200 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-black text-white">
                  <th className="p-4 text-left font-black uppercase tracking-widest text-sm">Size</th>
                  <th className="p-4 text-left font-black uppercase tracking-widest text-sm">Dimensions</th>
                  <th className="p-4 text-left font-black uppercase tracking-widest text-sm">Max Weight</th>
                  <th className="p-4 text-left font-black uppercase tracking-widest text-sm">Price</th>
                </tr>
              </thead>
              <tbody>
                {shippingRates.map((r, i) => (
                  <tr key={i} className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${i % 2 === 0 ? "" : "bg-gray-50"}`}>
                    <td className="p-4 font-black text-2xl">{r.size}</td>
                    <td className="p-4 text-sm">{r.dims}</td>
                    <td className="p-4 text-sm">{r.weight}</td>
                    <td className="p-4 font-black text-red-600 text-lg">{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-neutral-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="bg-yellow-400 rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight">Get an exact quote</h2>
            <p className="text-black/80 text-lg mb-8">Enter your package details for a precise price.</p>
            <Link to="/quote" className="bg-black text-white px-12 py-4 font-black uppercase tracking-wider hover:bg-red-600 transition-all text-lg inline-block">
              Calculate Now →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
