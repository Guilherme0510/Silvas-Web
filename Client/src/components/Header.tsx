import { useState } from "react";
import { Phone } from "lucide-react";
import Logo from "../assets/silvas_web-remove.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#1E3A8A] shadow-md">
      {/* Barra superior com contatos */}
      <div className="bg-[#3cbd91] text-[#1E3A8A] font-medium py-2 sm:block hidden">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Phone className="h-4 w-4" />
            <div className="hidden md:flex items-center gap-6">
              <a
                href="https://wa.me/5511932911121"
                className="text-sm hover:underline"
              >
                WhatsApp: (11) 93291-1121
              </a>
              <a
                href="https://wa.me/5511940518638"
                className="text-sm hover:underline"
              >
                WhatsApp: (11) 94051-8638
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar principal */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-6">
          <img src={Logo} alt="Logo" className="h-12 w-auto" />
        </div>

        {/* Menu desktop */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            <li>
              <a
                href="#inicio"
                className="text-white hover:text-[#3cbd91] font-medium transition-colors"
              >
                Início
              </a>
            </li>
            <li>
              <a
                href="#planos"
                className="text-white hover:text-[#3cbd91] font-medium transition-colors"
              >
                Sobre
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                className="text-white hover:text-[#3cbd91] font-medium transition-colors"
              >
                Portfólio
              </a>
            </li>
            <li>
              <a
                href="#depoimentos"
                className="text-white hover:text-[#3cbd91] font-medium transition-colors"
              >
                Depoimentos
              </a>
            </li>
            <li>
              <a
                href="#contato"
                className="text-white hover:text-[#3cbd91] font-medium transition-colors"
              >
                Contato
              </a>
            </li>
          </ul>
        </nav>

        {/* Botão mobile */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-[#3cbd91] focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <nav
        className={`md:hidden bg-[#1E3A8A] text-white transition-all duration-500 overflow-hidden ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col space-y-4 p-4">
          <li>
            <a href="#inicio" className="hover:text-[#3cbd91]">
              Início
            </a>
          </li>
          <li>
            <a href="#planos" className="hover:text-[#3cbd91]">
              Sobre
            </a>
          </li>
          <li>
            <a href="#portfolio" className="hover:text-[#3cbd91]">
              Portfólio
            </a>
          </li>
          <li>
            <a href="#depoimentos" className="hover:text-[#3cbd91]">
              Depoimentos
            </a>
          </li>
          <li>
            <a href="#contato" className="hover:text-[#3cbd91]">
              Contato
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
