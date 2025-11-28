import { X } from "lucide-react";
import { TextAlignJustify } from "lucide-react";
import { useState } from "react";
import Logo from "../assets/images/logo-bookmark.svg";

const links = ["Features", "Pricing", "Contact"];

function Header() {
  const [open, setOpen] = useState(false);

  function handelOpen() {
    setOpen(true);
  }

  function handelClose() {
    setOpen(false);
  }
  // fixed top-0 right-0 left-0
  return (
    <>
      <header className="my-10 mx-[150px] lg:flex justify-between items-center hidden">
        <div className="flex gap-1">
          <img src={Logo} alt="logo" />
        </div>
        <nav className="flex items-center">
          <ul className="flex">
            {links.map((link) => (
              <li key={link} className="mx-3">
                <a
                  href="#"
                  className="text-black/50 uppercase text-xs font-medium"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <button className="bg-(--primary-red) text-white py-2 px-6 rounded-sm shadow-lg uppercase text-sm font-medium cursor-pointer">
            Login
          </button>
        </nav>
      </header>

      {/* Mobile Header */}
      <header className="my-10 mx-5 sm:flex items-center justify-between lg:hidden">
        <div className="flex items-center justify-between w-full">
          <img src={Logo} alt="logo" />

          <button onClick={handelOpen}>
            <TextAlignJustify />
          </button>
        </div>

        {/* Sidebar */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 p-5 transform transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          } ${open ? "opacity-100" : "opacity-0"}`}
        >
          {/* Close */}
          <button onClick={handelClose} className="mb-10">
            <X className="w-6 h-6" />
          </button>

          {/* Links */}
          <ul className="flex flex-col gap-6 text-lg">
            {links.map((link) => (
              <li key={link}>
                <a href="#" className="text-black/70 uppercase font-medium">
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Login Btn */}
          <button className="bg-(--primary-red) text-white py-2 px-6 rounded-sm shadow-lg uppercase text-sm font-medium mt-10">
            Login
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;
