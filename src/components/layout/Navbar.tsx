import { useState } from "react";
import { ProfileImage } from "../ui/ProfileImage";
import clsx from "clsx";
import { RiCloseFill, RiMenuFill } from "react-icons/ri";

interface NavbarLinks {
  name: string;
  href: string;
}
const NavItems: NavbarLinks[] = [
  { name: "home", href: "/" },
  { name: "portfolio", href: "/portfolio" },
  { name: "skills", href: "/skills" },
  { name: "services", href: "/services" },
  { name: "about", href: "/about" },
];

export const Navbar = () => {
  const [showNav, SetShowNav] = useState(false);

  return (
    <header
      className={clsx(
        "flex flex-col p-3 fixed top-0 left-0 right-0 w-full z-50",
        showNav ? "h-screen bg-black" : "h-16 bg-transparent"
      )}
    >
      <div className="w-full flex justify-between ">
        <ProfileImage className="h-10 w-10 p-1" />
        <button
          type="button"
          onClick={() => SetShowNav(!showNav)}
          className="bg-[var(--secondary)]/20 text-[var(--secondary)] cursor-pointer p-3 rounded-lg"
        >
          {!showNav ? <RiMenuFill size={16} /> : <RiCloseFill />}
        </button>
      </div>
      <nav className="mt-4">
        <ul
          className={clsx(
            "list-none w-full capitalize text-2xl *:transition-colors *:ease *:duration-300",
            showNav ? "flex flex-col gap-4" : "hidden"
          )}
        >
          {NavItems.map((i) => (
            <li
              className={clsx(
                "bg-transparent hover:bg-[var(--secondary)] text-[var(--background-light)] border-b-4 w-8/12 border-[var(--secondary)] rounded-full p-3"
              )}
              key={i.name}
            >
              <a href={i.href}>{i.name}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
