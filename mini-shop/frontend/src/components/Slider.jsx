import ProductCard from "./ProductCard.jsx";

export default function Slider({ products }) {
  return (
    <section className="slider-section" aria-label="Featured products">
      <div className="section-heading">
        <span>Fresh picks</span>
        <h2>Products appear beautifully as you scroll</h2>
      </div>
      <div className="slider-track">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
}
