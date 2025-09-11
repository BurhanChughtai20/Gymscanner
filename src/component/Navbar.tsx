"use client";
import { useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "../component/ui/navbar-menu";
import Button from "./Button";
import { LogIn } from "lucide-react";

interface NavItem {
  name: string;
  link: string;
}

const NavbarCom: React.FC = () => {
  const navItems: NavItem[] = [
    { name: "Find Trainers", link: "#find-trainers" },
    { name: "How It Works", link: "#how-it-works" },
    { name: "Become a Trainer", link: "#training" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full z-10 pt-4">
      <Navbar>
        {/* -------- Desktop Navigation -------- */}
        <NavBody>
          <NavbarLogo />

          <NavItems items={navItems} />

          <Button
            className="relative z-50 "
            label="Login"
          />
        </NavBody>

        {/* -------- Mobile Navigation -------- */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
          className="relative z-40"
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          >
            {/* Nav Links */}
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative  text-neutral-600 dark:text-neutral-300"
              >
                <span className="block">{item.name}</span>
              </a>
            ))}

            {/* Auth Button */}
            <div className="flex w-full flex-col gap-4">
              <Button
                label={
                  <span className="flex items-center gap-2 justify-center">
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </span>
                }
              />
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
};

export default NavbarCom;
