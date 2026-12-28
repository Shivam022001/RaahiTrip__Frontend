import { ArrowRight, Heart, MapPin, Star } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { CUSTOMER_WISHLIST, formatINR } from "./customerData";

const CustomerWishlist = () => {
  const [items, setItems] = useState(CUSTOMER_WISHLIST);

  const removeStay = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#073b82] sm:text-3xl">
            Saved Stays
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            {items.length} properties saved for your upcoming journeys.
          </p>
        </div>

        <Link
          to="/hotels"
          className="btn-shine inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/20"
        >
          Discover More <ArrowRight size={15} />
        </Link>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((stay, idx) => (
            <article
              key={stay.id}
              className="animate-fade-up group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={stay.image}
                  alt={stay.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-3 py-1 text-[10px] font-bold text-white shadow-sm">
                  {stay.tag}
                </span>
                <button
                  type="button"
                  onClick={() => removeStay(stay.id)}
                  aria-label={`Remove ${stay.name} from saved stays`}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-rose-500 shadow-md transition hover:scale-110 hover:bg-rose-500 hover:text-white"
                >
                  <Heart size={16} fill="currentColor" />
                </button>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 font-bold text-[#073b82]">
                    {stay.type}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-amber-500">
                    <Star size={13} fill="currentColor" />
                    {stay.rating}
                    <span className="font-normal text-slate-400">
                      ({stay.reviews})
                    </span>
                  </span>
                </div>

                <h2 className="mt-2.5 text-base font-extrabold text-[#073b82] group-hover:text-[#ff5f18]">
                  {stay.name}
                </h2>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin size={13} className="text-[#ff5f18]" />
                  {stay.location}
                </p>

                <div className="mt-4 flex items-end justify-between gap-3 border-t border-slate-100 pt-3">
                  <div>
                    <p className="text-[10px] text-slate-400 line-through">
                      {formatINR(stay.oldPrice)}
                    </p>
                    <p className="text-lg font-extrabold text-[#073b82]">
                      {formatINR(stay.price)}
                      <span className="text-[10px] font-medium text-slate-400">
                        {" "}
                        / night
                      </span>
                    </p>
                  </div>

                  <Link
                    to={`/hotels?destination=${encodeURIComponent(stay.city)}`}
                    className="rounded-xl bg-[#073b82] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#ff5f18]"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Heart size={36} className="mx-auto text-slate-300" />
          <h3 className="mt-3 text-base font-bold text-[#073b82]">
            Your wishlist is empty
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Save hotels, tents or dharamshalas while exploring.
          </p>
          <button
            type="button"
            onClick={() => setItems(CUSTOMER_WISHLIST)}
            className="mt-4 rounded-full border border-slate-200 px-5 py-2 text-xs font-bold text-[#073b82] hover:bg-orange-50"
          >
            Restore Demo Items
          </button>
        </div>
      )}
    </div>
  );
};

export default CustomerWishlist;
