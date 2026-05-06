import { Link } from "react-router-dom";

export default function Register() {
  return (
    <main className="bg-neutral-100 text-black font-['Raleway',sans-serif]">
      <section className="max-w-4xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="bg-white border border-black/10 rounded-2xl p-8 lg:p-12">
          <h1 className="text-4xl lg:text-5xl font-black mb-6">
            Register Your Account
          </h1>
          <p className="text-lg leading-relaxed mb-8">
            Registration is currently handled by our support team. Share your
            shipping requirements and we will help you set up your account.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center bg-red-600 text-white px-8 py-3 font-bold hover:bg-black transition-colors"
            >
              Contact Us <span className="ml-2">→</span>
            </Link>
            <Link
              to="/quote"
              className="inline-flex items-center bg-yellow-400 text-black px-8 py-3 font-bold hover:bg-yellow-300 transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
