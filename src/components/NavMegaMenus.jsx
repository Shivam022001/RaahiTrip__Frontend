import {
  ArrowRight,
  BedDouble,
  Camera,
  ChevronRight,
  Compass,
  Flame,
  Home,
  Info,
  Landmark,
  Mail,
  MapPin,
  Mountain,
  Palmtree,
  Send,
  Trees,
  Briefcase,
} from "lucide-react";
import { useState } from "react";

export const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home, hasDropdown: false },
  {
    label: "Destinations",
    href: "/#destinations",
    icon: MapPin,
    hasDropdown: true,
    dropdownKey: "destinations",
  },
  {
    label: "Packages",
    href: "/#accommodation-options",
    icon: Briefcase,
    hasDropdown: true,
    dropdownKey: "packages",
  },
  { label: "Hotels", href: "/hotels", icon: BedDouble, hasDropdown: false },
  { label: "About", href: "/about", icon: Info, hasDropdown: false },
  { label: "Contact", href: "/contact", icon: Mail, hasDropdown: false },
];

const DESTINATION_CATEGORIES = [
  {
    id: "spiritual",
    label: "Spiritual Places",
    icon: Landmark,
    iconColor: "text-orange-500",
    activeBg: "bg-orange-50 text-orange-600",
  },
  {
    id: "hill",
    label: "Hill Stations",
    icon: Mountain,
    iconColor: "text-blue-600",
    activeBg: "bg-blue-50 text-blue-700",
  },
  {
    id: "beach",
    label: "Beaches",
    icon: Palmtree,
    iconColor: "text-emerald-600",
    activeBg: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "heritage",
    label: "Heritage & Culture",
    icon: Flame,
    iconColor: "text-amber-600",
    activeBg: "bg-amber-50 text-amber-700",
  },
  {
    id: "nature",
    label: "Nature & Wildlife",
    icon: Trees,
    iconColor: "text-green-600",
    activeBg: "bg-green-50 text-green-700",
  },
  {
    id: "adventure",
    label: "Adventure",
    icon: Camera,
    iconColor: "text-sky-600",
    activeBg: "bg-sky-50 text-sky-700",
  },
];

const DESTINATION_CARDS = [
  {
    name: "Haridwar",
    subtitle: "Spiritual City",
    image: "/haridwar_ganga_ghat_view.jpg",
    popular: true,
    categories: ["spiritual", "heritage"],
  },
  {
    name: "Manali",
    subtitle: "Mountain Paradise",
    image: "/manali_mountain_hotel.jpg",
    categories: ["hill", "adventure", "nature"],
  },
  {
    name: "Ayodhya",
    subtitle: "Sacred Heritage",
    image: "/ayodhya_temple_view_stay.jpg",
    categories: ["spiritual", "heritage"],
  },
  {
    name: "Rishikesh",
    subtitle: "Adventure & Yoga",
    image: "/haridwar_riverside_hotel.jpg",
    categories: ["spiritual", "adventure", "nature"],
  },
  {
    name: "Uttarakhand",
    subtitle: "Nature's Abode",
    image: "/himalaya_mountain_resort.jpg",
    categories: ["hill", "nature", "adventure"],
  },
  {
    name: "Goa",
    subtitle: "Beaches & Sunsets",
    image: "/pexels-pixabay-219998.jpg",
    categories: ["beach", "heritage"],
  },
];

const PACKAGE_FILTERS = [
  { id: "all", label: "All Packages" },
  { id: "family", label: "Family" },
  { id: "honeymoon", label: "Honeymoon" },
  { id: "adventure", label: "Adventure" },
  { id: "spiritual", label: "Spiritual" },
];

const PACKAGE_CARDS = [
  {
    id: "spiritual-journey",
    title: "Spiritual Journey",
    subtitle: "Pilgrimage experiences",
    image: "/haridwar_ganga_ghat_view.jpg",
    destination: "Haridwar",
    categories: ["all", "spiritual", "family"],
  },
  {
    id: "romantic-escapes",
    title: "Romantic Escapes",
    subtitle: "Special couple holidays",
    image: "/manali_snow_cottage.jpg",
    destination: "Manali",
    categories: ["all", "honeymoon"],
  },
  {
    id: "adventure-trips",
    title: "Adventure Trips",
    subtitle: "Explore the outdoors",
    image: "/himalaya_glamping_tents.jpg",
    destination: "Rishikesh",
    categories: ["all", "adventure"],
  },
  {
    id: "family-holidays",
    title: "Family Holidays",
    subtitle: "Memories together",
    image: "/pexels-pixabay-219998.jpg",
    destination: "Goa",
    categories: ["all", "family", "spiritual"],
  },
];

export const DestinationsMegaMenu = ({ onSelectDestination, onExploreAll }) => {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleDestinations =
    activeCategory === "all"
      ? DESTINATION_CARDS
      : DESTINATION_CARDS.filter((d) => d.categories.includes(activeCategory));

  return (
    <div className="raahi-megamenu w-[min(700px,calc(100vw-2rem))] overflow-hidden rounded-[22px] border border-slate-200/80 bg-white/98 p-4 shadow-[0_24px_60px_-15px_rgba(7,59,130,0.28)] backdrop-blur-xl sm:p-5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#ff5f18]">
            <MapPin size={20} strokeWidth={2.4} />
          </span>
          <div>
            <h3 className="text-[16px] font-extrabold leading-tight text-[#073b82]">
              Explore Destinations
            </h3>
            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
              Discover amazing places around India
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onExploreAll}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-orange-50 px-3.5 py-2 text-[11px] font-bold text-[#ff5f18] transition hover:bg-[#ff5f18] hover:text-white"
        >
          Explore All Destinations
          <ArrowRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>

      {/* Body */}
      <div className="grid grid-cols-[185px_minmax(0,1fr)] gap-4">
        {/* Categories Sidebar */}
        <div className="border-r border-slate-100 pr-3">
          <p className="mb-2.5 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Browse By Category
          </p>
          <div className="space-y-1">
            {DESTINATION_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onMouseEnter={() => setActiveCategory(cat.id)}
                  onClick={() =>
                    setActiveCategory(active ? "all" : cat.id)
                  }
                  className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[12px] font-semibold transition ${
                    active
                      ? `${cat.activeBg} shadow-xs`
                      : "text-[#073b82] hover:bg-slate-50"
                  }`}
                >
                  <Icon
                    size={16}
                    strokeWidth={2.1}
                    className={`shrink-0 ${cat.iconColor}`}
                  />
                  <span className="truncate">{cat.label}</span>
                </button>
              );
            })}

            {activeCategory !== "all" && (
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className="mt-1 flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-[#073b82]"
              >
                <Compass size={14} />
                Show All Places
              </button>
            )}
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-3 gap-3 content-start">
          {visibleDestinations.map((dest) => (
            <button
              key={dest.name}
              type="button"
              onClick={() => onSelectDestination(dest.name)}
              className="group overflow-hidden rounded-xl border border-slate-100 bg-white text-left transition duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
            >
              <div className="relative h-[86px] w-full overflow-hidden bg-slate-100">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                {dest.popular && (
                  <span className="absolute right-1.5 top-1.5 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-2 py-0.5 text-[9px] font-bold text-white shadow-sm">
                    Popular
                  </span>
                )}
              </div>
              <div className="px-2.5 py-2">
                <p className="truncate text-[12px] font-bold text-[#073b82] group-hover:text-[#ff5f18]">
                  {dest.name}
                </p>
                <p className="truncate text-[10px] font-medium text-slate-500">
                  {dest.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PackagesMegaMenu = ({ onSelectPackage, onExploreAll }) => {
  const [activeFilter, setActiveFilter] = useState("all");

  const visiblePackages = PACKAGE_CARDS.filter((pkg) =>
    pkg.categories.includes(activeFilter)
  );

  return (
    <div className="raahi-megamenu w-[min(520px,calc(100vw-2rem))] overflow-hidden rounded-[22px] border border-slate-200/80 bg-white/98 p-4 shadow-[0_24px_60px_-15px_rgba(7,59,130,0.28)] backdrop-blur-xl sm:p-5">
      {/* Header */}
      <div className="mb-3.5 flex items-center gap-3 border-b border-slate-100 pb-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0876dd]">
          <Briefcase size={20} strokeWidth={2.3} />
        </span>
        <div>
          <h3 className="text-[16px] font-extrabold leading-tight text-[#073b82]">
            Find Your Perfect Experience
          </h3>
          <p className="mt-0.5 text-[11px] font-medium text-slate-500">
            Curated travel packages for every journey
          </p>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        {PACKAGE_FILTERS.map((filter) => {
          const active = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                active
                  ? "bg-gradient-to-r from-[#ff922d] to-[#ff5f18] text-white shadow-sm shadow-orange-500/25"
                  : "border border-slate-200 bg-slate-50 text-[#073b82] hover:border-orange-200 hover:bg-orange-50"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* 2x2 Package Cards */}
      <div className="grid grid-cols-2 gap-3">
        {visiblePackages.map((pkg) => (
          <button
            key={pkg.id}
            type="button"
            onClick={() => onSelectPackage(pkg.destination)}
            className="group overflow-hidden rounded-xl border border-slate-100 bg-white text-left transition duration-200 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md"
          >
            <div className="h-[100px] w-full overflow-hidden bg-slate-100">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="flex items-center justify-between gap-2 px-3 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-[12px] font-extrabold text-[#073b82] group-hover:text-[#ff5f18]">
                  {pkg.title}
                </p>
                <p className="truncate text-[10px] font-medium text-slate-500">
                  {pkg.subtitle}
                </p>
              </div>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#073b82] transition group-hover:border-[#ff5f18] group-hover:bg-[#ff5f18] group-hover:text-white">
                <ChevronRight size={13} strokeWidth={2.5} />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Footer CTA */}
      <button
        type="button"
        onClick={onExploreAll}
        className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-[12px] font-extrabold text-[#073b82] transition hover:border-orange-300 hover:bg-orange-50 hover:text-[#ff5f18]"
      >
        <Send size={13} className="text-[#ff5f18]" />
        Explore All Packages
        <ArrowRight
          size={13}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </button>
    </div>
  );
};
