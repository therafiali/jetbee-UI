import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ConciergeServiceIcon,
  DropShipmentIcon,
  FreightForwardingIcon,
  PackageForwardingIcon,
  RepackConsolidateIcon,
  TransportInsuranceIcon,
} from "../components/ServiceIcons";
import packageOpenIcon from "../assets/icn-package_open.svg";
import warehouseIcon from "../assets/icn-warehouse.svg";
import packingIcon from "../assets/icn-packing.svg";
import deliveryIcon from "../assets/icn-delivery.svg";
import handlePackageIcon from "../assets/icn-handle_package.svg";

const stats = [
  { value: "200+", label: "Countries Served" },
  { value: "50K+", label: "Happy Clients" },
  { value: "99.8%", label: "On-Time Delivery" },
  { value: "25+", label: "Years Experience" },
];

const services = [
  {
    icon: PackageForwardingIcon,
    title: "Package Forwarding",
    desc: "Get a German address and forward your purchases globally with ease.",
    link: "/services",
  },
  {
    icon: FreightForwardingIcon,
    title: "Freight Forwarding",
    desc: "Ideal for large or heavy items requiring specialized handling.",
    link: "/services",
  },
  {
    icon: ConciergeServiceIcon,
    title: "Concierge Service",
    desc: "We buy products on your behalf from European retailers.",
    link: "/services",
  },
  {
    icon: RepackConsolidateIcon,
    title: "Repack & Consolidate",
    desc: "Combine multiple packages into one to save on shipping costs.",
    link: "/services",
  },
  {
    icon: DropShipmentIcon,
    title: "Drop Shipment",
    desc: "Skip time-consuming opening, checking, repacking, consolidation.",
    link: "/services",
  },
  {
    icon: TransportInsuranceIcon,
    title: "Transport Insurance",
    desc: "Automatic insurance of min. €500 added for each package.",
    link: "/services",
  },
];

const partners = [
  {
    name: "DPD",
    logo: "https://a.storyblok.com/f/286084646253040/62x24/b0cdc2ba2f/dpd.svg",
  },
  {
    name: "FedEx",
    logo: "https://a.storyblok.com/f/286084646253040/396x105/1f948c0403/fedex-logo.png/m/filters:format(webp)",
  },
  {
    name: "DHL",
    logo: "https://a.storyblok.com/f/286084646253040/400x200/89450bc8b7/dhl-logo.png/m/filters:format(webp)",
  },
  {
    name: "Parcelforce",
    logo: "https://a.storyblok.com/f/286084646253040/300x115/a9cbf73b3a/parcel-force.svg",
  },
  {
    name: "Evri",
    logo: "https://a.storyblok.com/f/286084646253040/54x14/d0b6b31687/evri.svg",
  },
  {
    name: "Royal Mail",
    logo: "https://a.storyblok.com/f/286084646253040/224x150/63cbf2f674/royal-mail.svg",
  },
];

const fulfillmentSteps = [
  {
    step: "Step 1",
    title: "Inbound",
    desc: "We inbound your stock within approx. 24 hours",
    icon: packageOpenIcon,
  },
  {
    step: "Step 2",
    title: "Warehousing",
    desc: "We store products according to your requirements, ensuring they are in perfect condition",
    icon: warehouseIcon,
  },
  {
    step: "Step 3",
    title: "Pick & Pack",
    desc: "All orders are sent to us automatically, we process them as they come in and pack them according to your guidelines",
    icon: packingIcon,
  },
  {
    step: "Step 4",
    title: "Delivery",
    desc: "Fast order handling, 1-day delivery to Germany, we ship to 40+ countries",
    icon: deliveryIcon,
  },
  {
    step: "Step 5",
    title: "Returns Handling",
    desc: "When receiving a return, we check each product according to your instructions",
    icon: handlePackageIcon,
  },
];

export default function Home() {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
  }, []);

  return (
    <div className="bg-white text-black font-['Raleway',sans-serif]">
      {/* HERO */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute left-0 top-0 h-full w-2 bg-yellow-400" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-10 items-center py-4 md:py-0">
            <div
              className={`transition-all duration-1000 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight text-black">
                Shipping made
                <span className="text-yellow-500"> simple</span>
              </h1>
              <p className="mt-5 text-gray-700 max-w-2xl text-base md:text-lg font-['Raleway',sans-serif]">
                Get instant carrier rates and send parcels easily, whether you
                are shipping one item or scaling your business globally.
              </p>
            </div>

            <div
              className={`hidden lg:flex justify-end transition-all duration-1000 delay-200 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
            >
              <img
                src="/man.png"
                alt="Jetbee"
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="mt-10 max-w-6xl">
            <div className="inline-flex w-full sm:w-auto rounded-t-xl overflow-hidden border-2 border-black border-b-0">
              <button className="flex-1 sm:flex-none px-4 sm:px-6 py-3 bg-black text-white text-xs sm:text-sm font-bold uppercase tracking-wider">
                Parcels
              </button>
              <button className="flex-1 sm:flex-none px-4 sm:px-6 py-3 bg-yellow-400 text-black text-xs sm:text-sm font-bold uppercase tracking-wider">
                Documents
              </button>
            </div>

            <div className="bg-black rounded-b-xl rounded-tr-xl p-4 md:p-5 border-2 border-black shadow-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-8 gap-3 items-end">
                <div className="lg:col-span-2">
                  <label className="text-xs text-yellow-300 uppercase tracking-widest font-bold">
                    From
                  </label>
                  <input
                    type="text"
                    placeholder="Postcode"
                    className="w-full mt-1 bg-white border border-gray-300 rounded-md px-3 py-2 text-sm text-black"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="text-xs text-yellow-300 uppercase tracking-widest font-bold">
                    To
                  </label>
                  <input
                    type="text"
                    placeholder="Postcode"
                    className="w-full mt-1 bg-white border border-gray-300 rounded-md px-3 py-2 text-sm text-black"
                  />
                </div>

                <div>
                  <label className="text-xs text-yellow-300 uppercase tracking-widest font-bold">
                    Qty
                  </label>
                  <select className="w-full mt-1 bg-white border border-gray-300 rounded-md px-2 py-2 text-sm text-black">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-yellow-300 uppercase tracking-widest font-bold">
                    Weight
                  </label>
                  <input
                    type="text"
                    placeholder="kg"
                    className="w-full mt-1 bg-white border border-gray-300 rounded-md px-2 py-2 text-sm text-black"
                  />
                </div>

                <div>
                  <label className="text-xs text-yellow-300 uppercase tracking-widest font-bold">
                    Length
                  </label>
                  <input
                    type="text"
                    placeholder="cm"
                    className="w-full mt-1 bg-white border border-gray-300 rounded-md px-2 py-2 text-sm text-black"
                  />
                </div>

                <div>
                  <Link
                    to="/quote"
                    className="w-full inline-flex justify-center items-center bg-yellow-400 hover:bg-yellow-300 text-black rounded-md px-4 py-2.5 text-sm font-black uppercase tracking-wider"
                  >
                    Quote Me
                  </Link>
                </div>
              </div>

              <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm">
                <button className="text-yellow-300 font-bold hover:text-yellow-200 text-left">
                  + Add Parcel
                </button>
                <p className="text-gray-300 font-['Raleway',sans-serif]">
                  Sending 10+ parcels a week?
                  <Link
                    to="/contact"
                    className="text-yellow-300 font-semibold ml-1"
                  >
                    Explore business plans
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="relative overflow-hidden bg-[#f8f8f8] py-16">
        <div className="pointer-events-none absolute inset-x-0 top-8 h-20 rounded-b-[100%] bg-[#f8f8f8]" />

        <div className="relative max-w-6xl mx-auto px-6 text-center pt-8">
          <h3 className="text-3xl md:text-5xl font-black tracking-tight text-black">
            Trusted carriers. Best rates.{" "}
            <span className="text-red-600">One platform.</span>
          </h3>

          <div className="mt-10 flex flex-wrap justify-center items-center gap-x-10 gap-y-8 md:gap-x-14">
            {partners.map((partner) => (
              <img
                key={partner.name}
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className="h-8 md:h-10 w-auto object-contain"
              />
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-14 md:py-20 bg-[#f4f4f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-10">
            <p className="text-red-600 font-bold text-2xl mb-4">Our Services</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4">
              We Simplify International Shopping
            </h2>
            <p className="text-gray-700 max-w-4xl mx-auto text-base font-['Raleway',sans-serif]">
              Whether you're an individual buyer or a business, myGermany offers
              comprehensive services to meet your needs:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {services.map((s, i) => (
              <div
                key={i}
                className="rounded-xl border border-red-500 bg-white p-8 min-h-[220px] flex flex-col"
              >
                <div className="mb-5 text-red-600">
                  <s.icon className="h-8 w-8" />
                </div>
                <h3 className="text-4xl md:text-[34px] font-black mb-2 tracking-tight leading-tight">
                  {s.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed font-['Raleway',sans-serif] mb-8">
                  {s.desc}
                </p>
                <Link
                  to={s.link}
                  className="mt-auto text-sm font-bold  underline-offset-4 hover:text-red-600 transition-colors"
                >
                  Read More <span className="ml-2">→</span>
                </Link>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <Link
              to="/register"
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-10 py-3 rounded-sm"
            >
              Register Now <span className="ml-3">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY JETBEE */}
      <section className="bg-[#f3f3f3] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl bg-yellow-300">
              <img
                src="/van.webp"
                alt="Delivery van"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute left-3 bottom-3 md:-left-6 md:-bottom-8 bg-white shadow-lg rounded-tr-2xl px-4 md:px-6 py-3 md:py-4">
              <p className="text-4xl md:text-5xl font-black text-red-600 leading-none">25+</p>
              <p className="text-black text-base mt-2 leading-tight">
                Years Of
                <br />
                Experience
              </p>
            </div>
          </div>

          <div>
            <p className="text-red-600 font-bold text-2xl mb-4">Why Choose JetBee?</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6 text-black">
              Trusted By Thousands
              <br />
              Worldwide
            </h2>
            <p className="text-gray-700 mb-8 text-lg leading-relaxed font-['Raleway',sans-serif]">
              With over 25 years of experience, JetBee has served customers in
              more than 200 countries. Our commitment to quality and customer
              satisfaction sets us apart.
            </p>
            <ul className="space-y-3">
              {[
                "Secure and reliable shipping services.",
                "Competitive international shipping rates.",
                "Comprehensive customs support.",
                "User-friendly online platform for managing shipments.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-black">
                  <span className="text-red-600 font-bold mt-0.5">✓</span>
                  <span className="font-['Raleway',sans-serif]">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/register"
              className="mt-10 inline-flex items-center bg-yellow-400 text-black px-10 py-4 font-black hover:bg-yellow-300 transition-all"
            >
              Register Now <span className="ml-3">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS TEASER */}
      <section className="py-16 md:py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center">
          <p className="text-yellow-400 font-bold text-sm tracking-[0.2em] mb-4">
            How does it work?
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black mb-10 md:mb-16">
            E-commerce fulfillment step by step
          </h2>

          <div className="relative">
            <div className="absolute top-7 left-10 right-10 h-px bg-yellow-400/50 hidden lg:block" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-center">
              {fulfillmentSteps.map((s) => (
                <div key={s.title} className="relative">
                  <div className="w-14 h-14 mx-auto mb-6 bg-black border border-yellow-400 rounded-sm flex items-center justify-center relative z-10">
                    <img
                      src={s.icon}
                      alt={s.title}
                      loading="lazy"
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-2">
                    {s.step}
                  </p>
                  <h3 className="text-xl font-black mb-3">{s.title}</h3>
                  <p className="text-white/85 text-sm leading-relaxed font-['Raleway',sans-serif]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/how-it-works"
            className="mt-10 inline-block text-yellow-400 hover:text-red-500 font-bold underline underline-offset-4 transition-colors"
          >
            More about the fulfillment process
          </Link>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-12 md:py-14 bg-neutral-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="bg-yellow-400 rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
              
              <div className="h-full min-h-[280px] lg:min-h-[360px]">
                <img
                  src="/delivery.png"
                  alt="Delivery representative holding a package"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-6 py-10 md:px-12 lg:py-14 text-left">
                <p className="text-red-700 font-bold text-lg mb-4">Get Started Today</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-5 leading-tight">
                  Ready To Ship Worldwide?
                </h2>
                <p className="text-black/80 text-base md:text-lg mb-8 max-w-xl font-['Raleway',sans-serif]">
                  Join thousands of satisfied customers and streamline your logistics.
                  Start shipping with myGermany and experience seamless, global delivery.
                </p>
                <Link
                  to="/register"
                  className="inline-flex items-center bg-white text-black px-8 py-3 font-bold hover:bg-neutral-100 transition-colors"
                >
                  Register Now <span className="ml-2">→</span>
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 20s linear infinite; }
      `}</style>
    </div>
  );
}
