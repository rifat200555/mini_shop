import { ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";

import Slider from "../components/Slider.jsx";

const products = [
  {
    name: "Everyday Hoodie",
    category: "Clothing",
    description: "Soft cotton comfort with a clean streetwear fit.",
    price: "$42",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Desk Lamp",
    category: "Home",
    description: "Minimal metal lamp for calm work sessions.",
    price: "$34",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Travel Bottle",
    category: "Outdoor",
    description: "A sturdy bottle made for school, work, and trips.",
    price: "$18",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Wireless Mouse",
    category: "Tech",
    description: "Precise, quiet, and ready for daily use.",
    price: "$29",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Simple online shopping demo</span>
          <h1>Mini Shop</h1>
          <p>
            A small professional storefront with login, signup, and a private product request form.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/login?mode=signup">
              Start now
              <ArrowRight size={18} />
            </Link>
            <Link className="button secondary" to="/login?mode=login">
              Login
            </Link>
          </div>
        </div>
        <div className="hero-panel" aria-label="Popular product names">
          <div className="product-name-row">Everyday Hoodie</div>
          <div className="product-name-row">Desk Lamp</div>
          <div className="product-name-row">Travel Bottle</div>
          <div className="product-name-row">Wireless Mouse</div>
        </div>
      </section>

      <section className="trust-band">
        <div>
          <Truck size={20} />
          Fast delivery planning
        </div>
        <div>
          <ShieldCheck size={20} />
          Private saved requests
        </div>
      </section>

      <Slider products={products} />
    </main>
  );
}
