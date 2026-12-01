"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/components/modals/ModalProvider";
import logo from "../../../public/svgs/logo.svg";
import { Container } from "./Container";

export interface NavbarProps {
  className?: string;
}

const focusableSelector =
  "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function Navbar({ className }: NavbarProps) {
  const pathname = usePathname();
  const { openWaitlist } = useModal();
  const [menuState, setMenuState] = useState({ pathname, open: false });
  const menuOpen = menuState.pathname === pathname && menuState.open;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      setMenuState({ pathname, open: false });
      if (restoreFocus) toggleRef.current?.focus();
    },
    [pathname],
  );

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !toggleRef.current?.contains(target)) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab") return;
      const panelElements = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      ).filter((element) => element.offsetParent !== null);
      const focusableElements = [toggleRef.current, ...panelElements].filter(
        (element): element is HTMLElement => element !== null,
      );
      if (!focusableElements.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 48rem)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [menuOpen, closeMenu]);

  const handleJoinWaitlist = () => {
    closeMenu(true);
    openWaitlist("designer");
  };

  return (
    <header className={cn("sticky top-0 z-50 w-full bg-bg1", className)}>
      <Container>
        <nav
          aria-label="Primary navigation"
          className="mx-auto grid w-full max-w-screen-xl grid-cols-[1fr_auto] items-center gap-x-pad-xs py-pad-xs sm:px-pad-xs md:flex md:justify-between"
        >
          <Link
            href="/"
            aria-label="Renovate home"
            className="text-color2 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
          >
            <Image src={logo} alt="Renovate Logo" width={244} height={40} />
          </Link>
          <div className="hidden md:flex md:gap-0 lg:gap-pad-md">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "transition-ease px-pad-xs py-[10px] text-center font-heading text-body tracking-track1 text-color3 hover:rounded-b-xl hover:border-b-2 hover:border-color2 hover:font-semibold focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none md:px-0 lg:px-pad-xs",
                  pathname === link.href && "rounded-b-xl border-b-2 border-color2 font-semibold",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Button
            variant="primary"
            onClick={() => openWaitlist("designer")}
            className="hidden min-h-11 md:inline-flex"
          >
            Join Waitlist
          </Button>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() =>
              setMenuState((current) => ({
                pathname,
                open: current.pathname !== pathname || !current.open,
              }))
            }
            className="ml-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-pill text-color2 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none md:hidden"
          >
            {menuOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </nav>
      </Container>
      <div
        ref={panelRef}
        id="mobile-navigation-panel"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={cn(
          "absolute top-full left-0 z-50 w-full border-t border-textlight bg-bg1 px-pad-md py-pad-xs text-color2 shadow-card transition duration-200 motion-reduce:transition-none md:hidden",
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-pad-xs opacity-0",
        )}
      >
        <nav aria-label="Mobile navigation">
          <div className="grid gap-pad-xs">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => closeMenu()}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-medium px-pad-xs font-heading text-body text-color2 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none",
                  pathname === link.href && "bg-color2 font-semibold text-bg1",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="primary" onClick={handleJoinWaitlist} className="min-h-11 w-full">
              Join Waitlist
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
