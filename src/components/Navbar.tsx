import { useState } from "react";
import keyzoLogo from "../assets/keyzo-logo.webp";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full border-b border-[#dfe8df]/60 bg-[#fffaf0]/90 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Logo */}
          <a href="#home" onClick={closeMenu}>
            <img
              src={keyzoLogo}
              alt="Keyzo Bakes Shop"
              className="h-10 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-10 md:flex">
            <a
              href="#home"
              className="text-sm font-medium text-[#173b2a] transition hover:text-[#b88a22]"
            >
              Home
            </a>

            <a
              href="#products"
              className="text-sm font-medium text-[#173b2a] transition hover:text-[#b88a22]"
            >
              Products
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-[#173b2a] transition hover:text-[#b88a22]"
            >
              About
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-[#173b2a] transition hover:text-[#b88a22]"
            >
              Contact
            </a>
          </nav>

          {/* WhatsApp */}
          <a
            href="https://wa.me/2348165565824"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="hidden items-center gap-2 rounded-full bg-[#173b2a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#28583e] sm:inline-flex"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.5 0 .18 5.32.18 11.86c0 2.09.55 4.13 1.59 5.93L.08 24l6.35-1.66a11.82 11.82 0 0 0 5.61 1.42h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.14-3.39-8.42ZM12.05 21.7h-.01a9.84 9.84 0 0 1-5.02-1.38l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.84 9.84 0 1 1 8.38 4.65Zm5.41-7.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z" />
            </svg>

            <span>Chat</span>
          </a>

          {/* Mobile button */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setIsOpen(true)}
            className="flex h-10 w-10 items-center justify-center text-[#173b2a] md:hidden"
          >
            <span className="text-xl">☰</span>
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-[60] bg-black/30 transition-opacity duration-300 md:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-[86%] max-w-sm flex-col bg-[#fffaf0] px-6 py-6 shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <a href="#home" onClick={closeMenu}>
            <img
              src={keyzoLogo}
              alt="Keyzo Bakes Shop"
              className="h-10 w-auto"
            />
          </a>

          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8dfd8] text-xl text-[#173b2a] transition hover:bg-[#173b2a] hover:text-[#fffaf0]"
          >
            ×
          </button>
        </div>

        {/* Menu */}
        <div className="mt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b88a22]">
            Menu
          </p>

          <nav className="mt-5">
            <a
              href="#home"
              onClick={closeMenu}
              className="group flex items-center justify-between border-b border-[#d8dfd8] py-5"
            >
              <div className="flex items-center gap-4">
                <span className="text-xl font-semibold text-[#173b2a]">
                  Home
                </span>
              </div>

              <span className="text-lg text-[#173b2a]/40 transition group-hover:translate-x-1 group-hover:text-[#173b2a]">
                →
              </span>
            </a>

            <a
              href="#products"
              onClick={closeMenu}
              className="group flex items-center justify-between border-b border-[#d8dfd8] py-5"
            >
              <div className="flex items-center gap-4">
                <span className="text-xl font-semibold text-[#173b2a]">
                  Products
                </span>
              </div>

              <span className="text-lg text-[#173b2a]/40 transition group-hover:translate-x-1 group-hover:text-[#173b2a]">
                →
              </span>
            </a>

            <a
              href="#about"
              onClick={closeMenu}
              className="group flex items-center justify-between border-b border-[#d8dfd8] py-5"
            >
              <div className="flex items-center gap-4">
                <span className="text-xl font-semibold text-[#173b2a]">
                  About
                </span>
              </div>

              <span className="text-lg text-[#173b2a]/40 transition group-hover:translate-x-1 group-hover:text-[#173b2a]">
                →
              </span>
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="group flex items-center justify-between border-b border-[#d8dfd8] py-5"
            >
              <div className="flex items-center gap-4">
                <span className="text-xl font-semibold text-[#173b2a]">
                  Contact
                </span>
              </div>

              <span className="text-lg text-[#173b2a]/40 transition group-hover:translate-x-1 group-hover:text-[#173b2a]">
                →
              </span>
            </a>
          </nav>
        </div>

        {/* Bottom CTA */}
        <div className="mt-auto pt-8">
          <p className="mb-3 text-xs leading-5 text-[#5a6b60]">
            Have a question or looking for something specific?
          </p>

          <a
            href="https://wa.me/2348165565824"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            aria-label="Chat on WhatsApp"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#173b2a] px-6 py-4 text-sm font-semibold text-[#fffaf0] transition hover:bg-[#28583e]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.5 0 .18 5.32.18 11.86c0 2.09.55 4.13 1.59 5.93L.08 24l6.35-1.66a11.82 11.82 0 0 0 5.61 1.42h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.14-3.39-8.42ZM12.05 21.7h-.01a9.84 9.84 0 0 1-5.02-1.38l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.84 9.84 0 1 1 8.38 4.65Zm5.41-7.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.69.63.71.23 1.35.2 1.86.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z" />
            </svg>

            <span>Chat</span>
          </a>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
