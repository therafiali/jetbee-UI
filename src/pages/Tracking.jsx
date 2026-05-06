import { useState } from "react";

const mockTracking = {
  "JB123456": {
    status: "In Transit",
    origin: "Berlin, Germany",
    destination: "Karachi, Pakistan",
    eta: "May 10, 2026",
    events: [
      { date: "May 6, 2026", time: "14:32", location: "Frankfurt Hub, Germany", event: "Departed from sorting facility", done: true },
      { date: "May 6, 2026", time: "09:15", location: "Berlin Warehouse, Germany", event: "Package dispatched from JetBee warehouse", done: true },
      { date: "May 5, 2026", time: "17:44", location: "Berlin Warehouse, Germany", event: "Package inspected and prepared for shipment", done: true },
      { date: "May 5, 2026", time: "11:22", location: "Berlin Warehouse, Germany", event: "Package received at JetBee warehouse", done: true },
      { date: "May 10, 2026", time: "—", location: "Karachi, Pakistan", event: "Estimated delivery", done: false },
    ],
  },
};

export default function Tracking() {
  const [trackId, setTrackId] = useState("");
  const [postcode, setPostcode] = useState("");
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleTrack = () => {
    const found = mockTracking[trackId.toUpperCase()];
    if (found) {
      setResult(found);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  return (
    <div className="bg-white text-black font-['Raleway',sans-serif] min-h-screen">
      {/* HERO */}
        <section className="relative bg-white overflow-hidden py-20">
        <div className="absolute left-0 top-0 h-full w-2 bg-yellow-400" />
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <p className="text-red-600 font-bold text-sm tracking-[0.24em] uppercase mb-4">Real-Time Updates</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
            Track your
            <span className="text-yellow-500"> parcel</span>
          </h1>
          <p className="text-gray-700 text-base md:text-lg mt-5 max-w-3xl">
            Find detailed information about your shipment in real time.
          </p>
        </div>
      </section>

      {/* TRACKER INPUT */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-16">
          <div className="border-2 border-black p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-black mb-8">ENTER TRACKING DETAILS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">Parcel Number or Track-ID</label>
                <input
                  type="text"
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                  className="w-full border-2 border-gray-300 focus:border-black px-4 py-4 text-lg font-bold outline-none"
                  placeholder="e.g. JB123456"
                  onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 block mb-2">Postcode (optional)</label>
                <input
                  type="text"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  className="w-full border-2 border-gray-300 focus:border-black px-4 py-4 text-lg font-bold outline-none"
                  placeholder="e.g. 75500"
                />
              </div>
            </div>
            <button
              onClick={handleTrack}
              className="w-full bg-black text-white py-5 font-black uppercase tracking-wider text-lg hover:bg-red-600 transition-all"
            >
              Track Parcel →
            </button>

          </div>

          {/* Not found */}
          {notFound && (
            <div className="mt-8 border-2 border-red-600 p-8 text-center">
              <div className="text-4xl mb-4">❌</div>
              <h3 className="text-2xl font-black mb-2">Parcel Not Found</h3>
              <p className="text-gray-500">Please check your tracking ID and try again.</p>
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="mt-8 border-2 border-black">
              {/* Status header */}
              <div className="bg-black text-white p-8">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Tracking ID</p>
                    <p className="text-xl md:text-2xl font-black break-all">{trackId.toUpperCase()}</p>
                  </div>
                  <div className="bg-yellow-400 text-black px-6 py-3">
                    <p className="font-black uppercase tracking-wider">{result.status}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">From</p>
                    <p className="font-bold">{result.origin}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">To</p>
                    <p className="font-bold">{result.destination}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Est. Delivery</p>
                    <p className="font-bold text-yellow-400">{result.eta}</p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-black mb-8">SHIPMENT HISTORY</h3>
                <div className="relative">
                  <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200" />
                  <div className="space-y-6">
                    {result.events.map((ev, i) => (
                      <div key={i} className={`flex gap-4 md:gap-6 items-start ${!ev.done ? "opacity-40" : ""}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-black relative z-10 shrink-0 ${ev.done ? "bg-red-600 text-white" : "bg-gray-200 text-gray-400"}`}>
                          {ev.done ? "✓" : "○"}
                        </div>
                        <div className="pt-1">
                          <p className="font-black text-lg leading-tight">{ev.event}</p>
                          <p className="text-gray-500 text-sm">{ev.location}</p>
                          <p className="text-gray-400 text-xs mt-1">{ev.date} {ev.time !== "—" ? `• ${ev.time}` : ""}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
