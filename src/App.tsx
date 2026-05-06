import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import HowItWorks from "./pages/HowItWorks";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Quote from "./pages/Quote";
import Tracking from "./pages/Tracking";
import Register from "./pages/Register";
import LegalNotice from "./pages/LegalNotice";
import DataPolicy from "./pages/DataPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import InsuredInternationalShipment from "./pages/InsuredInternationalShipment";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/register" element={<Register />} />
        <Route path="/legal-notice" element={<LegalNotice />} />
        <Route path="/privacy-policy" element={<DataPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route
          path="/insured-international-shipment"
          element={<InsuredInternationalShipment />}
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}