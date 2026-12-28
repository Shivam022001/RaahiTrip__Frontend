import {
  ShieldCheck,
  Headphones,
  Smile,
  MapPin,
  BadgeCheck,
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: BadgeCheck,
      title: "Verified Stay Options",
      subtitle: "Explore trusted properties",
      iconClass: "text-[#0876dd]",
    },
    {
      icon: ShieldCheck,
      title: "Safe & Secure",
      subtitle: "Plan your stay confidently",
      iconClass: "text-green-500",
    },
    {
      icon: Headphones,
      title: "Booking Assistance",
      subtitle: "We're here to help",
      iconClass: "text-[#0876dd]",
    },
    {
      icon: Smile,
      title: "Easy Stay Booking",
      subtitle: "Simple booking experience",
      iconClass: "text-yellow-500",
    },
    {
      icon: MapPin,
      title: "Multiple Stay Options",
      subtitle: "Hotels, rooms & dharamshalas",
      iconClass: "text-red-500",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.07)]">
      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const isLast = index === features.length - 1;

          return (
            <div
              key={feature.title}
              className={`group flex min-h-[68px] items-center justify-start gap-3 px-4 py-3 transition-all duration-300 hover:bg-orange-50/40 md:justify-center ${
                isLast ? "min-[420px]:col-span-2 md:col-span-1" : ""
              } ${
                index < features.length - 1
                  ? "border-b border-gray-100 lg:border-b-0 lg:border-r"
                  : ""
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-50 transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:shadow-sm ${feature.iconClass}`}
              >
                <Icon size={20} strokeWidth={2.2} />
              </div>

              <div className="min-w-0">
                <p className="text-[12px] font-bold leading-tight text-[#073b82] sm:text-[13px]">
                  {feature.title}
                </p>

                <p className="mt-0.5 text-[11px] font-medium leading-tight text-gray-500">
                  {feature.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FeaturesSection;
