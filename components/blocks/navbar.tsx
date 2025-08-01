"use client";

import React, { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoClose } from "react-icons/io5";
import Link from "next/link";
import classNames from "classnames";

export const menuItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "My Offer",
    href: "/my-offer",
  },
  {
    label: "My Story",
    href: "/my-story",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export function Navbar() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        setIsScrolled(window.scrollY > 0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClasses = classNames(
    "fixed w-full z-[99] top-0 transition-colors duration-300",
    {
      "bg-white-1 text-white border-b border-white-1 shadow": isScrolled,
    },
  );

  const navItemClasses = classNames(
    "hover:text-secondary transition-colors font-button font-medium text-lg cursor-pointer",
    {
      "text-grey-2": isScrolled,
      "text-white-1": !isScrolled,
    },
  );

  const logoClasses = classNames("font-safira text-2xl md:text-4xl", {
    "text-white-1": !isScrolled,
    "text-grey-2": isScrolled,
  });

  const hamburgerClasses = classNames("", {
    "text-white-1": !isScrolled,
    "text-grey-2": isScrolled,
  });

  return (
    <nav ref={ref} className={navClasses}>
      <div className="pt-4 px-4 flex w-full justify-between items-center py-2">
        <a href="/" className={logoClasses}>
          F{"'"}leau
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {menuItems.map((item) => (
            <Link key={item.label} href={item.href} className={navItemClasses}>
              {item.label}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden text-white-1 text-3xl"
          onClick={() => setMenuOpen(true)}
        >
          <RxHamburgerMenu className={hamburgerClasses} />
        </button>
      </div>

      <div
        className={classNames(
          "fixed inset-0 z-[100] bg-white bg-opacity-90 flex flex-col items-center justify-center transition-opacity duration-300",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      >
        <button
          className="absolute top-6 right-6 text-black-1 text-3xl"
          onClick={() => setMenuOpen(false)}
        >
          <IoClose />
        </button>

        <div className="flex flex-col gap-6 text-center">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-secondary font-button text-4xl hover:text-secondary-hover-dark transition-colors cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
