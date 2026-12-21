import heroImage from "../assets/keyzo-hero.webp";

const Hero = () => {
  return (
    <section className="mx-auto max-w-[1400px] px-4 pt-16 md:px-6" id="home">
      <div
        className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-[#173b2a] bg-auto bg-right  sm:min-h-[460px] md:min-h-[500px]"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        {/* Mobile overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#173b2a]/95 via-[#173b2a]/80 to-[#173b2a]/55 md:hidden" />

        {/* Desktop overlay */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#173b2a] via-[#173b2a]/80 to-[#173b2a]/10 md:block" />

        {/* Hero content */}
        <div className="relative z-10 flex min-h-[420px] flex-col justify-center px-6 py-10 sm:min-h-[460px] sm:px-10 md:min-h-[500px] md:px-14 md:py-12 lg:px-16">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#f2b134] sm:mb-4 sm:text-sm">
              Baking &amp; Food Supplies
            </p>

            <h1 className="max-w-xl text-4xl font-black leading-[0.98] tracking-tight text-[#fffaf0] sm:text-5xl md:text-6xl lg:text-7xl">
              Everything you need to{" "}
              <span className="relative inline-block text-[#fffaf0]">
                Create.
                <span className="absolute -bottom-2 left-0 h-1.5 w-full -rotate-2 rounded-full bg-[#f2b134]" />
              </span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-[#fffaf0]/75 sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
              Quality baking ingredients, tools, equipment and packaging
              supplies to help you bring your ideas to life.
            </p>

            <div className="mt-6 flex gap-2 sm:mt-7 sm:gap-3">
              <a
                href="#contact"
                className="whitespace-nowrap rounded-full bg-[#f2b134] px-3 py-3 text-[11px] font-semibold text-[#173b2a] transition-transform hover:scale-[1.02] sm:px-6 sm:py-3.5 sm:text-sm"
              >
                Chat on WhatsApp
              </a>

              <a
                href="#products"
                className="whitespace-nowrap rounded-full border border-[#fffaf0]/40 px-3 py-3 text-[11px] font-semibold text-[#fffaf0] transition-colors hover:bg-[#fffaf0] hover:text-[#173b2a] sm:px-6 sm:py-3.5 sm:text-sm"
              >
                View Products
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
