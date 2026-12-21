import bakingIngredients from "../assets/baking-ingredients.webp";

const products = [
  {
    title: "Baking Ingredients",
    description: "Quality ingredients for cakes, pastries and more.",
    image: bakingIngredients,
  },
  {
    title: "Cake Decorating Tools",
    description: "Tools and accessories for bringing your designs to life.",
    image:
      "https://finesio.b-cdn.net/product-pim/0/d/3/c/0d3c319faa1f827a8676e47aa150a6ddb505b0c3_51833_narrow_arrange.jpg",
  },
  {
    title: "Bakeware",
    description: "Pans, moulds and trays for every kind of bake.",
    image:
      "https://farberwarecookware.com/cdn/shop/products/sqoz4mw3lnvyefuzupjn.jpg?v=1748881082&width=2400",
  },
  {
    title: "Baking Equipment",
    description: "Reliable equipment to make baking easier and more efficient.",
    image:
      "https://www.profikuechenshop.de/media/31/85/2b/1768566533/Universal-Kuechenmaschine.webp?ts=1768804442",
  },
  {
    title: "Packaging Supplies",
    description: "Practical packaging to present and protect your creations.",
    image:
      "https://nycake.com/cdn/shop/collections/Cake_Boxes_1526x1017.png?v=1776699039",
  },
];

const Products = () => {
  return (
    <section
      id="products"
      className="mx-auto max-w-7xl px-5 sm:px-8 py-10 lg:px-10"
    >
      {/* Section heading */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b88a22] sm:text-sm">
          What We Carry
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight text-[#173b2a] sm:text-4xl md:text-5xl">
          Everything for your next bake.
        </h2>

        <p className="mt-4 text-sm leading-6 text-[#5a6b60] sm:text-base sm:leading-7">
          From everyday baking essentials to decorating tools, equipment and
          packaging, Keyzo has what you need to bring your ideas to life.
        </p>
      </div>

      {/* Mobile carousel */}
      <div className="mt-10 -mr-5 overflow-hidden sm:hidden">
        <div className="flex gap-4 overflow-x-auto pr-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {products.map((product) => (
            <article
              key={product.title}
              className="w-[82vw] shrink-0 overflow-hidden rounded-3xl bg-[#f5f1e8]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-[#173b2a]">
                  {product.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#5a6b60]">
                  {product.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel indicator */}
        <div className="mt-2 flex justify-center gap-1.5">
          {products.map((product, index) => (
            <span
              key={product.title}
              className={`h-1.5 rounded-full ${
                index === 0 ? "w-5 bg-[#173b2a]" : "w-1.5 bg-[#d8dfd8]"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop / tablet grid */}
      <div className="mt-12 hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.title}
            className="group overflow-hidden rounded-3xl bg-[#f5f1e8]"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-[#173b2a]">
                {product.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#5a6b60]">
                {product.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Products;
