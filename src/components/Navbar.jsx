import {
  Bike,
  Car,
  ChevronDown,
  Menu,
  Plane,
  Search,
  UserPlus,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  DestinationsMegaMenu,
  NAV_ITEMS,
  PackagesMegaMenu,
} from "./NavMegaMenus";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef(null);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/" && !hash;
    if (href.startsWith("/#")) return pathname === "/" && hash === href.slice(1);
    if (href === "/hotels") return pathname === "/hotels" || pathname === "/hotel-search";
    return pathname === href;
  };

  const handleMenuEnter = (key) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(key);
  };

  const handleMenuLeave = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setOpenDropdown(null), 160);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
  }, [pathname, hash]);

  const handleSelectDestination = (name) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    navigate(`/hotels?destination=${encodeURIComponent(name)}`);
  };

  const handleExploreDestinations = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
    const el = document.getElementById("destinations");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else navigate("/#destinations");
  };

  const handleExplorePackages = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
    const el = document.getElementById("accommodation-options");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else navigate("/#accommodation-options");
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-[99999] isolate w-full font-[Poppins] transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/70 bg-white/95 shadow-md backdrop-blur-md"
          : "border-b border-white/50 bg-white/70 backdrop-blur-md"
      }`}
    >
      <style>{`
        @keyframes flyPlane {
          0% {
            transform: translateX(-60px) translateY(20px) rotate(10deg) scale(0.9);
            opacity: 0;
          }
          10% { opacity: 1; }
          45% {
            transform: translateX(90px) translateY(-20px) rotate(-15deg) scale(1.1);
            opacity: 1;
          }
          80% {
            transform: translateX(200px) translateY(-70px) rotate(-30deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(300px) translateY(-120px) rotate(-45deg) scale(0.8);
            opacity: 0;
          }
        }

        @keyframes flyCar {
          0% {
            transform: translateX(-60px) translateY(20px) rotate(15deg) scale(0.9);
            opacity: 0;
          }
          10% { opacity: 1; }
          45% {
            transform: translateX(90px) translateY(-20px) rotate(-10deg) scale(1.1);
            opacity: 1;
          }
          80% {
            transform: translateX(200px) translateY(-70px) rotate(-25deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(300px) translateY(-120px) rotate(-35deg) scale(0.8);
            opacity: 0;
          }
        }

        @keyframes flyBike {
          0% {
            transform: translateX(-60px) translateY(20px) rotate(10deg) scale(0.9);
            opacity: 0;
          }
          10% { opacity: 1; }
          45% {
            transform: translateX(90px) translateY(-20px) rotate(-15deg) scale(1.1);
            opacity: 1;
          }
          80% {
            transform: translateX(200px) translateY(-70px) rotate(-30deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(300px) translateY(-120px) rotate(-45deg) scale(0.8);
            opacity: 0;
          }
        }

        @keyframes logoZoom {
          0%, 10% { transform: scale(1); }
          15% { transform: scale(1.12) translateY(-3px); }
          20%, 35% { transform: scale(1); }
          40% { transform: scale(1.12) translateY(-3px); }
          45%, 75% { transform: scale(1); }
          80% { transform: scale(1.12) translateY(-3px); }
          90%, 100% { transform: scale(1); }
        }

        .animate-plane {
          animation: flyPlane 12s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .animate-car {
          animation: flyCar 12s cubic-bezier(0.4, 0, 0.2, 1) 4s infinite;
        }

        .animate-bike {
          animation: flyBike 12s cubic-bezier(0.4, 0, 0.2, 1) 8s infinite;
        }

        .animate-logo {
          animation: logoZoom 12s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .color-plane {
          color: #ffad2d;
          filter: drop-shadow(0 0 8px rgba(255, 173, 45, 0.8));
        }

        .color-car {
          color: #ff3d00;
          filter: drop-shadow(0 0 8px rgba(255, 61, 0, 0.8));
        }

        .color-bike {
          color: #0876dd;
          filter: drop-shadow(0 0 8px rgba(8, 118, 221, 0.8));
        }

        @keyframes raahiMegaIn {
          from { opacity: 0; transform: translateY(8px) scale(0.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .raahi-megamenu {
          animation: raahiMegaIn 0.2s cubic-bezier(0.2, 0.75, 0.25, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-plane,
          .animate-car,
          .animate-bike,
          .animate-logo,
          .raahi-megamenu {
            animation: none;
          }
        }
      `}</style>

      {/* MAIN NAVBAR */}
      <div className="relative z-[99999] mx-auto flex h-[100px] w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-12">

        {/* LOGO WITH FLYING VEHICLES */}
        <a
          href="/"
          className="group relative flex shrink-0 items-center pl-2 lg:pl-4"
        >
          {/* AIRPLANE */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
            <div className="animate-plane relative">
              <Plane
                size={34}
                className="color-plane"
                strokeWidth={2}
                fill="currentColor"
              />

              <div className="absolute top-1/2 right-full mr-2 flex h-[2px] w-20 -translate-y-1/2 rotate-[-20deg] items-center justify-end">
                <div className="h-full w-full border-t-2 border-dashed border-orange-400/70" />
              </div>
            </div>
          </div>

          {/* CAR */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
            <div className="animate-car relative">
              <Car
                size={34}
                className="color-car"
                strokeWidth={2}
                fill="currentColor"
              />

              <div className="absolute top-1/2 right-full mr-2 flex h-[2px] w-16 -translate-y-1/2 rotate-[-10deg] items-center justify-end gap-1">
                <div className="h-0.5 w-4 bg-red-400/80" />
                <div className="h-0.5 w-8 bg-red-400/60" />
              </div>
            </div>
          </div>

          {/* BIKE */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
            <div className="animate-bike relative">
              <Bike
                size={34}
                className="color-bike"
                strokeWidth={2}
              />

              <div className="absolute top-1/2 right-full mr-2 flex h-[2px] w-16 -translate-y-1/2 rotate-[-10deg] items-center justify-end gap-1">
                <div className="h-0.5 w-4 bg-blue-400/80" />
                <div className="h-0.5 w-8 bg-blue-400/60" />
              </div>
            </div>
          </div>

          {/* LOGO */}
          <img
            src="/logo.png"
            alt="RaahiTrip"
            className="animate-logo relative z-10 h-[80px] w-auto object-contain drop-shadow-md sm:h-[90px]"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="relative hidden lg:block">
          <nav
            className="flex items-center gap-1 rounded-full border border-white/40 bg-white/90 px-2 py-1.5 shadow-lg shadow-black/5 backdrop-blur-md"
            onMouseLeave={handleMenuLeave}
          >
            {NAV_ITEMS.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              const dropdownOpen =
                link.hasDropdown && openDropdown === link.dropdownKey;

              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (link.hasDropdown) handleMenuEnter(link.dropdownKey);
                    else handleMenuLeave();
                  }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setOpenDropdown(null)}
                    aria-current={active ? "page" : undefined}
                    aria-expanded={link.hasDropdown ? dropdownOpen : undefined}
                    className={`group flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-sm text-[#073b82] transition-colors ${
                      active
                        ? "bg-gradient-to-r from-[#ffca62] to-[#ffad2d] font-bold shadow-sm"
                        : dropdownOpen
                        ? "bg-[#073b82]/8 font-bold text-[#ff5f18]"
                        : "font-semibold hover:bg-[#073b82]/5 hover:text-orange-500"
                    }`}
                  >
                    <Icon
                      size={16}
                      strokeWidth={2.2}
                      className={`shrink-0 transition-colors ${
                        active
                          ? "text-[#073b82]"
                          : dropdownOpen
                          ? "text-[#ff5f18]"
                          : "text-[#073b82]/80 group-hover:text-orange-500"
                      }`}
                    />
                    <span>{link.label}</span>
                    {link.hasDropdown && (
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180 text-[#ff5f18]" : ""
                        }`}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {openDropdown === "destinations" && (
            <div
              className="absolute left-1/2 top-full z-[100002] -translate-x-1/2 pt-3"
              onMouseEnter={() => handleMenuEnter("destinations")}
              onMouseLeave={handleMenuLeave}
            >
              <DestinationsMegaMenu
                onSelectDestination={handleSelectDestination}
                onExploreAll={handleExploreDestinations}
              />
            </div>
          )}

          {openDropdown === "packages" && (
            <div
              className="absolute left-1/2 top-full z-[100002] -translate-x-1/2 pt-3"
              onMouseEnter={() => handleMenuEnter("packages")}
              onMouseLeave={handleMenuLeave}
            >
              <PackagesMegaMenu
                onSelectPackage={handleSelectDestination}
                onExploreAll={handleExplorePackages}
              />
            </div>
          )}
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigate("/#trip-search");
            }}
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#073b82] shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-white"
          >
            <Search size={19} strokeWidth={2.5} />
          </button>

          <Link
            to="/login"
            className="hidden h-10 items-center gap-2 rounded-full border border-white/40 bg-white/90 px-5 text-sm font-bold text-[#073b82] shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-white sm:flex"
          >
            <UserRound size={17} strokeWidth={2.5} />
            Login
          </Link>

          <Link
            to="/register"
            className="hidden h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:scale-105 hover:brightness-105 md:flex"
          >
            <UserPlus size={17} strokeWidth={2.5} />
            Register
          </Link>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="relative z-[100001] flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#073b82] shadow-md backdrop-blur-sm transition hover:bg-white lg:hidden"
          >
            {mobileOpen ? (
              <X size={21} strokeWidth={2.5} />
            ) : (
              <Menu size={21} strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        aria-hidden={!mobileOpen}
        className={`relative z-[100000] mx-4 origin-top overflow-hidden rounded-2xl border border-white/60 bg-white shadow-2xl shadow-black/20 backdrop-blur-xl transition-all duration-300 ease-in-out lg:hidden ${
          mobileOpen
            ? "mt-2 max-h-[500px] translate-y-0 scale-100 opacity-100 pointer-events-auto"
            : "pointer-events-none max-h-0 translate-y-[-8px] scale-95 border-transparent opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 p-4">
          {/* NAV LINKS */}
          {NAV_ITEMS.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                to={link.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm text-[#073b82] transition ${
                  active
                    ? "bg-gradient-to-r from-[#ffca62] to-[#ffad2d] font-bold"
                    : "font-semibold hover:bg-[#073b82]/5 hover:text-orange-500"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon size={16} strokeWidth={2.2} />
                  {link.label}
                </span>

                {link.hasDropdown && <ChevronDown size={15} />}
              </Link>
            );
          })}

          {/* LOGIN & REGISTER */}
          <div className="mt-2 flex gap-2 border-t border-gray-100 pt-3">
            <a
              href="/login"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#073b82]/5 py-3 text-sm font-bold text-[#073b82] transition hover:bg-[#073b82]/10"
            >
              <UserRound size={17} strokeWidth={2.5} />
              Login
            </a>

            <a
              href="/register"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff922d] to-[#ff5f18] py-3 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:brightness-105"
            >
              <UserPlus size={17} strokeWidth={2.5} />
              Register
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;