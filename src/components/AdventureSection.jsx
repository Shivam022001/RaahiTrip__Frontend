import { ArrowRight, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const AdventureSection = () => {
  const cards = [
    {
      image: "/adventure1.png",
      location: "Haridwar",
      title: "Riverside Stay",
    },
    {
      image: "/adventure2.png",
      location: "Manali",
      title: "Mountain Retreat",
    },
    {
      image: "/adventure3.png",
      location: "Ayodhya",
      title: "Spiritual Journey",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 2600);

    return () => clearInterval(timerRef.current);
  }, [isPaused, cards.length]);

  const getCardStyle = (index, spread = 70) => {
    const total = cards.length;
    let offset = index - activeIndex;

    if (offset < -1) offset += total;
    if (offset > 1) offset -= total;

    const isActive = offset === 0;

    return {
      transform: `translateX(${offset * spread}px) rotate(${offset * 8}deg) scale(${isActive ? 1 : 0.88})`,
      zIndex: isActive ? 30 : 20,
      opacity: isActive ? 1 : 0.85,
      transition: "all 0.7s cubic-bezier(0.25, 1, 0.5, 1)",
    };
  };

  return (
    <section className="relative w-full max-w-none overflow-hidden">
      {/* Full Width Banner */}
      <div className="relative flex min-h-[380px] w-full flex-col justify-between gap-6 overflow-hidden px-5 py-8 sm:min-h-[320px] sm:flex-row sm:items-center sm:px-8 sm:py-10 md:min-h-[350px] lg:min-h-[390px] lg:px-[8%]">
        {/* Background Image */}
        <img
          src="/adventure.png"
          alt="Plan Your Next Adventure"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1600ms] ease-out hover:scale-[1.03]"
        />

        {/* Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-white/80 to-white/70 sm:bg-gradient-to-r sm:from-white/92 sm:via-white/60 sm:to-transparent" />

        {/* Left Content */}
        <div className="relative z-20 max-w-[420px]">
          <div className="mb-2 flex items-center gap-2">
            <span className="h-[3px] w-8 rounded-full bg-[#f58232]" />
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#f58232] sm:text-xs">
              Discover
            </span>
          </div>

          <h2 className="text-[26px] font-extrabold leading-[1.1] text-[#173b68] sm:text-[34px] md:text-[40px] lg:text-[46px]">
            Plan Your Next{" "}
            <span className="font-serif font-medium italic text-[#ed7d32]">
              Adventure
            </span>
          </h2>

          <p className="mt-3 max-w-[330px] text-xs leading-5 text-[#334155] sm:text-sm sm:leading-6">
            Discover amazing destinations, exciting experiences and exclusive
            travel deals.
          </p>

          <Link
            to="/hotels"
            className="btn-shine group mt-5 inline-flex items-center gap-2 rounded-full bg-[#f58232] px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(245,130,50,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e96f20] sm:px-6 sm:py-3"
          >
            Explore Now
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Swipe Cards Stack */}
        <div
          className="relative z-20 mx-auto flex h-[175px] w-full max-w-[260px] shrink-0 items-center justify-center sm:mx-0 sm:mr-6 sm:h-[200px] sm:max-w-[280px] md:mr-10 lg:mr-16 lg:h-[220px] lg:max-w-[320px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {cards.map((card, index) => (
            <button
              type="button"
              key={card.title}
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${card.location} - ${card.title}`}
              className="absolute h-[148px] w-[108px] cursor-pointer rounded-[15px] bg-white p-1.5 text-left shadow-[0_14px_32px_rgba(0,0,0,0.22)] focus:outline-none focus:ring-2 focus:ring-[#f58232] sm:h-[165px] sm:w-[120px] md:h-[180px] md:w-[134px] lg:h-[196px] lg:w-[148px]"
              style={getCardStyle(index, 62)}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[11px]">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2">
                  <div className="flex items-center gap-1 text-[8px] text-white/90 sm:text-[9px]">
                    <MapPin size={10} />
                    {card.location}
                  </div>
                  <p className="mt-0.5 text-[10px] font-bold leading-tight text-white sm:text-xs">
                    {card.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Label */}
        <div className="animate-float-slow absolute bottom-4 right-5 z-10 hidden rounded-full bg-white/80 px-4 py-2 text-[10px] font-semibold text-[#173b68] shadow-sm backdrop-blur-md md:block lg:right-10">
          Travel • Explore • Experience
        </div>
      </div>
    </section>
  );
};

export default AdventureSection;
