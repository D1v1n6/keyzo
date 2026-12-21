import shopImage from "../assets/keyzo-shop.webp";

const About = () => {
  return (
    <section id="about" className="bg-[#f5f1e8] py-13">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 md:grid-cols-2 md:gap-14 lg:px-10 lg:gap-20">
        {/* Image */}
        <div className="overflow-hidden rounded-[2rem]">
          <img
            src={shopImage}
            alt="Keyzo baking and food supplies"
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </div>

        {/* Content */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b88a22] sm:text-sm">
            About Keyzo
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#173b2a] sm:text-4xl md:text-5xl">
            Your baking essentials, all in one place.
          </h2>

          <p className="mt-5 text-sm leading-6 text-[#5a6b60] sm:text-base sm:leading-7">
            Keyzo provides the ingredients, tools, equipment and packaging
            supplies bakers and food creators need to turn ideas into finished
            creations.
          </p>

          <p className="mt-4 text-sm leading-6 text-[#5a6b60] sm:text-base sm:leading-7">
            Whether you're baking at home, creating for customers or growing
            your food business, we're here to help you find what you need.
          </p>

          {/* Why Keyzo */}
          <div className="mt-8 hidden md:grid gap-5 md:grid-cols-3">
            <div>
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#173b2a] text-sm text-[#f2b134]">
                ✓
              </div>
              <h3 className="text-sm font-bold text-[#173b2a]">
                Quality Products
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-[#5a6b60]">
                Supplies you can rely on.
              </p>
            </div>

            <div>
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#173b2a] text-sm text-[#f2b134]">
                ✓
              </div>
              <h3 className="text-sm font-bold text-[#173b2a]">
                Helpful Service
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-[#5a6b60]">
                Help finding what you need.
              </p>
            </div>

            <div>
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#173b2a] text-sm text-[#f2b134]">
                ✓
              </div>
              <h3 className="text-sm font-bold text-[#173b2a]">One Place</h3>
              <p className="mt-1.5 text-xs leading-5 text-[#5a6b60]">
                Ingredients to packaging.
              </p>
            </div>
          </div>

          {/* Location & contact */}
          <div className="mt-1 border-t border-[#d8dfd8] pt-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#173b2a] text-[#f2b134]">
                  📍
                </div>

                <div>
                  <p className="text-sm font-bold text-[#173b2a]">Find Us</p>
                  <p className="mt-1 text-xs leading-5 text-[#5a6b60] sm:text-sm">
                    Zone A, Shop No. 211, Mammi Market,
                    <br className="hidden sm:block" /> Borikamp, Port Harcourt
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#173b2a] text-[#f2b134]">
                  ☎
                </div>

                <div>
                  <p className="text-sm font-bold text-[#173b2a]">Call Us</p>
                  <a
                    href="tel:08165565824"
                    className="mt-1 block text-xs text-[#5a6b60] transition hover:text-[#173b2a] sm:text-sm"
                  >
                    0816 556 5824
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
