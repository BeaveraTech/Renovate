"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/components/modals/ModalProvider";
import { Container } from "./Container";
import Image from "next/image";
import logo from "../../../public/svgs/logo.svg";

export interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  const pathname = usePathname();
  const { openWaitlist } = useModal();

  return (
    <header className={cn("sticky top-0 z-50 w-full bg-bg1", className)}>
      <Container>
        <nav
          aria-label="Primary navigation"
          className="mx-auto grid w-full max-w-screen-xl grid-cols-[1fr_auto] items-center gap-x-pad-xs px-pad-xs py-pad-xs md:flex md:justify-between"
        >
          <Link
            href="/"
            aria-label="Renovate home"
            className="text-color2 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
          >
            <Image src={logo} alt="Renovate Logo" width={244} height={40} />
          </Link>
          <div className="col-span-2 grid grid-cols-2 gap-x-pad-xs border-t border-textlight pt-pad-xs md:flex md:gap-0 md:border-0 md:pt-0 lg:gap-pad-md">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "transition-ease px-pad-xs py-[10px] text-center font-heading text-subtitle tracking-track1 text-color3 hover:rounded-b-xl hover:border-b-2 hover:border-color2 hover:font-semibold focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none md:px-0 lg:px-pad-xs",
                  pathname === link.href && "rounded-b-xl border-b-2 border-color2 font-semibold",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Button variant="primary" onClick={() => openWaitlist("designer")}>
            Join Waitlist
          </Button>
        </nav>
      </Container>
    </header>
  );
}
