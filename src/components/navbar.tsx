import { useEffect, useState } from "react";

import { close, logo, menu } from "../assets";
import { NAV_LINKS, PROFILE } from "../constants";
import { styles } from "../styles";
import { cn } from "../utils/lib";

// Navbar
export const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);

  // Highlight the link of the section currently on screen
  useEffect(() => {
    const ids = NAV_LINKS.filter((l) => !l.link).map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const renderLink = (link: (typeof NAV_LINKS)[number], onClick?: () => void) =>
    link.link ? (
      <a href={link.link} target="_blank" rel="noreferrer noopener">
        {link.title}
      </a>
    ) : (
      <a href={`#${link.id}`} onClick={onClick}>
        {link.title}
      </a>
    );

  return (
    <nav
      className={cn(
        styles.paddingX,
        "w-full flex items-center py-5 fixed top-0 z-20 bg-primary",
      )}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="Logo" className="w-9 h-9 object-contain" />
          <p className="text-white text-[18px] font-bold cursor-pointer flex">
            {PROFILE.shortName}&nbsp;
            <span className="sm:block hidden">| Developer</span>
          </p>
        </a>

        {/* Nav Links (Desktop) */}
        <ul className="list-none hidden md:flex flex-row gap-8">
          {NAV_LINKS.map((link) => (
            <li
              key={link.id}
              className={cn(
                active === link.id ? "text-white" : "text-secondary",
                "hover:text-white text-[18px] font-medium cursor-pointer",
              )}
            >
              {renderLink(link)}
            </li>
          ))}
        </ul>

        {/* Hamburger Menu (Mobile) */}
        <div className="md:hidden flex flex-1 justify-end items-center">
          <button
            type="button"
            aria-label={toggle ? "Close menu" : "Open menu"}
            onClick={() => setToggle(!toggle)}
          >
            <img
              src={toggle ? close : menu}
              alt=""
              className="w-7 h-7 object-contain cursor-pointer"
            />
          </button>

          <div
            className={cn(
              !toggle ? "hidden" : "flex",
              "p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-35 z-10 rounded-xl",
            )}
          >
            <ul className="list-none flex justify-end items-start flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <li
                  key={link.id}
                  className={cn(
                    active === link.id ? "text-white" : "text-secondary",
                    "font-poppins font-medium cursor-pointer text-[16px]",
                  )}
                >
                  {renderLink(link, () => setToggle(false))}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};
