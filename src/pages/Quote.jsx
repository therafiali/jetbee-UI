import { useState } from "react";

const countries = [
  "Pakistan", "Germany", "United States", "United Kingdom", "Australia",
  "Canada", "UAE", "Saudi Arabia", "France", "Japan", "India", "China",
  "Netherlands", "Italy", "Spain", "Brazil", "South Africa", "Singapore",
];

export default function Quote() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    from: "Germany",
    to: "",
    length: "",
    width: "",
    height: "",
    weight: "",
    service: "",
  });

  const volumetricWeight = data.length && data.width && data.height
    ? ((parseFloat(data.length) * parseFloat(data.width) * parseFloat(data.height)) / 5000).toFixed(2)
    : null;

  const chargeableWeight = volumetricWeight
    ? Math.max(parseFloat(data.weight || 0), parseFloat(volumetricWeight)).toFixed(2)
    : null;

  const basePrice = chargeableWeight ? (parseFloat(chargeableWeight) * 2.4 + 3.29).toFixed(2) : null;

  return (
    <div className="bg-white text-black font-['Raleway',sans-serif] min-h-screen">
      {/* HERO */}
      <section className="relative bg-white overflow-hidden py-20">

        <div className="absolute left-0 top-0 h-full w-2 bg-yellow-400" />
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.24em] uppercase mb-4">Free Estimate</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
            Get your shipping
            <span className="text-yellow-500"> quote</span>
          </h1>
          <p className="text-gray-700 mt-5 text-base md:text-lg">
            Estimate your shipping cost in under 60 seconds
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-16">
          {/* Steps indicator */}
          <div className="flex flex-col sm:flex-row items-stretch gap-0 mb-10 md:mb-16 border-2 border-black">
            {[
              { num: 1, label: "Origin & Destination" },
              { num: 2, label: "Package Details" },
              { num: 3, label: "Your Quote" },
            ].map((s, i) => (
              <div
                key={i}
                className={`flex-1 p-3 md:p-4 text-center cursor-pointer transition-all ${step === s.num ? "bg-black text-white" : step > s.num ? "bg-yellow-400 text-black" : "bg-white text-gray-400"}`}
                onClick={() => step > s.num && setStep(s.num)}
              >
                <div className="text-xl md:text-2xl font-black">0{s.num}</div>
                <div className="text-xs uppercase tracking-widest mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-black mb-8">WHERE ARE YOU <span className="text-red-500">SHIPPING?</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">From</label>
                  <select
                    value={data.from}
                    onChange={(e) => setData({ ...data, from: e.target.value })}
                    className="w-full border-2 border-black px-4 py-4 text-lg font-bold outline-none"
                  >
                    <option>Germany</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">To</label>
                  <select
                    value={data.to}
                    onChange={(e) => setData({ ...data, to: e.target.value })}
                    className="w-full border-2 border-gray-300 focus:border-black px-4 py-4 text-lg font-bold outline-none"
                  >
                    <option value="">Select country</option>
                    {countries.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-4">Service Type</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {["Standard", "Express", "Economy"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setData({ ...data, service: s })}
                      className={`border-2 py-4 font-black uppercase tracking-wider transition-all ${data.service === s ? "bg-black text-white border-black" : "border-gray-300 hover:border-black"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => data.to && data.service && setStep(2)}
                className={`w-full py-5 font-black uppercase tracking-wider text-lg transition-all ${data.to && data.service ? "bg-red-600 text-white hover:bg-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
              >
                Next Step →
              </button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-black mb-8">PACKAGE <span className="text-red-500">DIMENSIONS</span></h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { key: "length", label: "Length (cm)" },
                  { key: "width", label: "Width (cm)" },
                  { key: "height", label: "Height (cm)" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">{f.label}</label>
                    <input
                      type="number"
                      value={data[f.key]}
                      onChange={(e) => setData({ ...data, [f.key]: e.target.value })}
                      className="w-full border-2 border-gray-300 focus:border-black px-4 py-4 text-xl md:text-2xl font-black outline-none"
                      placeholder="0"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">Actual Weight (kg)</label>
                <input
                  type="number"
                  value={data.weight}
                  onChange={(e) => setData({ ...data, weight: e.target.value })}
                  className="w-full border-2 border-gray-300 focus:border-black px-4 py-4 text-xl md:text-2xl font-black outline-none"
                  placeholder="0"
                />
              </div>
              {volumetricWeight && (
                <div className="bg-gray-50 border border-gray-200 p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Volumetric Weight</p>
                    <p className="text-2xl md:text-3xl font-black">{volumetricWeight} <span className="text-lg">kg</span></p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Chargeable Weight</p>
                    <p className="text-2xl md:text-3xl font-black text-red-600">{chargeableWeight} <span className="text-lg">kg</span></p>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button onClick={() => setStep(1)} className="border-2 border-black py-4 font-black uppercase tracking-wider hover:bg-black hover:text-white transition-all">
                  ← Back
                </button>
                <button
                  onClick={() => data.weight && data.length && setStep(3)}
                  className={`py-4 font-black uppercase tracking-wider transition-all ${data.weight && data.length ? "bg-red-600 text-white hover:bg-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
                >
                  Calculate →
                </button>
              </div>
            </div>
          )}

          {/* Step 3 - Result */}
          {step === 3 && (
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-8">YOUR <span className="text-red-500">QUOTE</span></h2>
              <div className="border-2 border-black p-6 md:p-10 mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">From → To</p>
                    <p className="text-xl md:text-2xl font-black wrap-break-word">{data.from} → {data.to}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Service</p>
                    <p className="text-xl md:text-2xl font-black">{data.service}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Dimensions</p>
                    <p className="text-xl md:text-2xl font-black wrap-break-word">{data.length}×{data.width}×{data.height} cm</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Chargeable Weight</p>
                    <p className="text-xl md:text-2xl font-black">{chargeableWeight} kg</p>
                  </div>
                </div>
                <div className="bg-black text-white p-6 md:p-8 text-center">
                  <p className="text-sm uppercase tracking-widest text-gray-400 mb-2">Estimated Price (from)</p>
                  <p className="text-5xl sm:text-6xl md:text-7xl font-black text-yellow-400">€{basePrice}</p>
                  <p className="text-gray-400 mt-2 text-sm">Final price may vary based on destination surcharges</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button onClick={() => setStep(1)} className="border-2 border-black py-4 font-black uppercase tracking-wider hover:bg-black hover:text-white transition-all">
                  ← Recalculate
                </button>
                <button className="bg-red-600 text-white py-4 font-black uppercase tracking-wider hover:bg-black transition-all">
                  Register & Ship →
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
