import { Link } from "react-router-dom";

export default function InsuredInternationalShipment() {
  return (
    <main className="bg-white text-black font-['Raleway',sans-serif]">
      <section className="max-w-5xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <h1 className="text-4xl lg:text-5xl font-black mb-8">
          Insured International Shipment
        </h1>
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            Protect your cross-border shipments with insurance coverage designed
            for loss, damage, or unexpected transit incidents.
          </p>
          <p>
            Insurance options depend on destination country, shipment value, and
            package category. Our team helps you choose suitable coverage before
            dispatch.
          </p>
          <p>
            For exact protection scope and claims guidance, request a quote or
            contact support directly.
          </p>
        </div>
        <div className="mt-10">
          <Link
            to="/quote"
            className="inline-flex items-center bg-red-600 text-white px-8 py-3 font-bold hover:bg-black transition-colors"
          >
            Get Free Quote <span className="ml-2">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
