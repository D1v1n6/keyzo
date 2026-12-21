import keyzoLogo from "../assets/keyzo-logo-dark.webp";

const Footer = () => {
  return (
    <footer className="bg-[#173b2a]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-12 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <a
              href="#home"
              className="text-2xl font-black tracking-tight text-[#fffaf0]"
            >
              <img
                src={keyzoLogo}
                alt="Keyzo Bakes Shop"
                className="h-10 w-auto"
              />
            </a>

            <p className="mt-3 text-sm leading-6 text-[#fffaf0]/65">
              Baking ingredients, tools, equipment and packaging supplies for
              every creation.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f2b134]">
              Explore
            </p>

            <nav className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <a
                href="#home"
                className="text-sm text-[#fffaf0]/70 transition hover:text-[#fffaf0]"
              >
                Home
              </a>

              <a
                href="#products"
                className="text-sm text-[#fffaf0]/70 transition hover:text-[#fffaf0]"
              >
                Products
              </a>

              <a
                href="#about"
                className="text-sm text-[#fffaf0]/70 transition hover:text-[#fffaf0]"
              >
                About
              </a>

              <a
                href="#contact"
                className="text-sm text-[#fffaf0]/70 transition hover:text-[#fffaf0]"
              >
                Contact
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f2b134]">
              Contact
            </p>

            <div className="mt-3 space-y-2">
              <a
                href="tel:08165565824"
                className="block text-sm text-[#fffaf0]/70 transition hover:text-[#fffaf0]"
              >
                0816 556 5824
              </a>

              <a
                href="mailto:info@keyzo.com"
                className="block text-sm text-[#fffaf0]/70 transition hover:text-[#fffaf0]"
              >
                info@keyzo.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-[#fffaf0]/10 pt-5">
          <p className="text-xs text-[#fffaf0]/50">
            © {new Date().getFullYear()} Keyzo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
