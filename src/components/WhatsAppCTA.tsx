const WhatsAppCTA = () => {
  return (
    <section
      id="contact"
      className="px-5 py-8 sm:px-8 md:py-12 lg:px-10"
    >
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#c99a3d]/30 shadow-lg shadow-[#173b2a]/5">
        <div className="flex flex-col gap-6 px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#173b2a] sm:text-sm">
              Need something?
            </p>

            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#173b2a] sm:text-3xl md:text-4xl">
              Let's help you find it.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#173b2a]/70 sm:text-base">
              Have a question about a product or looking for a particular
              baking supply? Reach out to Keyzo on WhatsApp.
            </p>
          </div>

          <a
            href="https://wa.me/2348165565824"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#fffaf0] px-6 py-3.5 text-sm font-semibold text-[#173b2a] transition hover:scale-[1.02] sm:px-7"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhatsAppCTA;