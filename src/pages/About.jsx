
import { Link } from "react-router-dom";
import {
  Hotel, Heart, ShieldCheck, Compass, ArrowRight,
  ArrowUpRight, Sparkles, MapPin, CheckCircle2
} from "lucide-react";
import RevealOnScroll from "../components/RevealOnScroll";

const photos = {
  hero: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=90",
  hotel: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=90",
  room: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=90",
  resort: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=90",
};

const About = () => {
  const features = [
    {
      icon: <Hotel size={24} />,
      title: "Discover Better Stays",
      text: "Explore hotels and accommodation options for your next journey.",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Clear Information",
      text: "View hotel and room details before choosing your stay.",
    },
    {
      icon: <Heart size={24} />,
      title: "Made for Travellers",
      text: "A convenient platform to make finding a stay easier.",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#fcfaf6] text-[#123765]">

      <style>{`
        @keyframes floatImage {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes reveal {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .float-image { animation: floatImage 5s ease-in-out infinite; }
        .reveal { animation: reveal .8s ease-out both; }
        .marquee { animation: marquee 25s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .float-image, .reveal, .marquee { animation: none; }
        }
      `}</style>

      {/* HERO */}
      <section className="mx-auto max-w-[1450px] px-4 pb-12 pt-14 sm:px-6 sm:pt-20 lg:px-16 lg:pb-20 lg:pt-28">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3.5 py-2 text-[11px] font-bold uppercase tracking-widest text-orange-600 sm:px-4 sm:text-xs">
              <Sparkles size={15} /> Welcome to RaahiTrip
            </span>

            <h1 className="mt-5 text-[34px] font-extrabold leading-[1.12] sm:mt-6 sm:text-5xl lg:text-[64px]">
              More Than
              <br /> Just a <span className="text-[#ff922d]">Stay.</span>
              <br /> It's Your Journey.
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-600 sm:mt-6 sm:text-base sm:leading-8">
              Every journey deserves a comfortable place to stay.
              RaahiTrip brings travellers and hotels together to make
              discovering your next stay easier and more convenient.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
              <Link to="/hotels" className="btn-shine inline-flex items-center gap-2.5 rounded-full bg-[#073b82] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-500 sm:gap-3 sm:px-7 sm:py-4 sm:text-base">
                Explore Hotels <ArrowUpRight size={18} />
              </Link>
              <Link to="/vendor/register" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-500 sm:px-7 sm:py-4 sm:text-base">
                Join as Partner
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-4 text-xs font-medium text-slate-500 sm:mt-8 sm:gap-5 sm:text-sm">
              <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-orange-500" /> Easy Discovery</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-orange-500" /> Convenient Booking</span>
            </div>
          </div>

          {/* BIGGER PHOTO COLLAGE */}
          <div className="relative mx-auto h-[320px] w-full max-w-[620px] sm:h-[460px] md:h-[500px]">
            <div className="absolute right-0 top-0 h-[78%] w-[84%] overflow-hidden rounded-[26px] shadow-2xl sm:rounded-[35px]">
              <img src={photos.hero} alt="Beautiful hotel resort" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
            </div>

            <div className="float-image absolute bottom-0 left-0 z-10 h-[44%] w-[52%] overflow-hidden rounded-2xl border-[5px] border-[#fcfaf6] shadow-xl sm:rounded-3xl sm:border-[7px]">
              <img src={photos.room} alt="Comfortable hotel room" className="h-full w-full object-cover" />
            </div>

            <div className="animate-fade-up delay-300 absolute bottom-4 right-0 z-20 rounded-2xl bg-white p-3 shadow-xl sm:bottom-10 sm:right-[-6px] sm:p-4">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-500 sm:h-11 sm:w-11"><MapPin size={20} /></span>
                <div>
                  <p className="text-xs font-bold sm:text-sm">Your Next Destination</p>
                  <p className="text-[10px] text-slate-500 sm:text-xs">Find a stay worth remembering</p>
                </div>
              </div>
            </div>

            <div className="absolute left-[12%] top-[8%] hidden h-20 w-20 rounded-full border-[12px] border-orange-100/70 sm:block" />
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="overflow-hidden bg-[#073b82] py-5 text-white">
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="flex items-center gap-12 text-xl font-bold">
              <span>Travel More</span>
              <Sparkles className="text-orange-400" />
              <span className="text-orange-300">Stay Better</span>
              <span>Explore Freely</span>
              <span className="text-orange-400">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="mx-auto max-w-[1350px] px-4 py-14 sm:px-6 lg:px-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          <RevealOnScroll variant="left" className="relative">
            <img src={photos.hotel} alt="Beautiful hotel" className="h-[280px] w-full rounded-[24px] object-cover shadow-xl transition duration-700 hover:scale-[1.02] sm:h-[420px] sm:rounded-[28px]" />
            <div className="absolute -bottom-5 right-4 rounded-2xl bg-white p-4 shadow-xl sm:right-8 sm:p-5">
              <p className="text-xs font-bold text-orange-500 sm:text-sm">OUR PHILOSOPHY</p>
              <p className="mt-1 text-base font-extrabold text-[#073b82] sm:text-lg">Every Stay Matters.</p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll variant="right" delay={100} className="pt-5">
            <span className="text-xs font-bold tracking-[3px] text-orange-500">01 / OUR STORY</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">
              Making Your
              <br /> Journey Feel
              <span className="text-orange-500"> Like Home.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:mt-6 sm:text-base sm:leading-8">
              RaahiTrip is a hotel booking platform created to make
              finding and booking accommodation simple and convenient.
              We connect travellers looking for a comfortable stay with
              hotel owners who want to showcase their properties online.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Whether it is a family holiday, a weekend escape or a
              business visit, we want you to spend less time worrying
              about your stay and more time enjoying your journey.
            </p>

            <div className="mt-6 space-y-3 text-sm sm:mt-7 sm:text-base">
              {["Explore different hotel options", "Find room information easily", "Connect hotels with travellers"].map((item) => (
                <div key={item} className="flex items-center gap-3 font-semibold">
                  <CheckCircle2 size={20} className="shrink-0 text-orange-500" /> {item}
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#f0f4f9] px-4 py-14 sm:px-6 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-[1350px]">
          <RevealOnScroll variant="up" className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[3px] text-orange-500">02 / WHY RAAHITRIP</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:mt-4 sm:text-4xl lg:text-5xl">What Makes Us Different?</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-500 sm:text-base">
              Thoughtfully designed to make hotel discovery easier for everyone.
            </p>
          </RevealOnScroll>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
            {features.map((feature, i) => (
              <RevealOnScroll key={feature.title} variant="up" delay={i * 100}>
                <div className="group h-full rounded-3xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-8 lg:p-9">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 transition group-hover:scale-105 group-hover:bg-[#073b82] group-hover:text-white">
                    {feature.icon}
                  </div>
                  <p className="mt-6 text-xs font-bold tracking-widest text-orange-500 sm:mt-7">0{i + 1}</p>
                  <h3 className="mt-2 text-xl font-bold sm:text-2xl">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">{feature.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mx-auto max-w-[1350px] px-4 py-14 sm:px-6 lg:px-16 lg:py-20">
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          <RevealOnScroll variant="left">
            <div className="h-full rounded-[24px] bg-[#073b82] p-6 text-white transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-[28px] sm:p-10">
              <Compass size={32} className="text-orange-400" />
              <h2 className="mt-5 text-2xl font-extrabold sm:mt-6 sm:text-3xl">Our Mission</h2>
              <p className="mt-3 text-sm leading-7 text-white/80 sm:mt-4 sm:text-base sm:leading-8">
                To simplify hotel discovery and booking by connecting
                travellers with hotel partners through a convenient,
                accessible and user-friendly platform.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll variant="right" delay={100}>
            <div className="h-full rounded-[24px] bg-[#fff0df] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-[28px] sm:p-10">
              <Sparkles size={32} className="text-orange-500" />
              <h2 className="mt-5 text-2xl font-extrabold sm:mt-6 sm:text-3xl">Our Vision</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
                To build a trusted hotel booking platform where travellers
                can discover suitable stays and hotel businesses can grow
                their online presence.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* HOTEL PARTNERS */}
      <section className="px-4 pb-14 sm:px-6 lg:px-16 lg:pb-20">
        <RevealOnScroll variant="zoom">
          <div className="mx-auto grid max-w-[1350px] overflow-hidden rounded-[26px] bg-[#0b376d] sm:rounded-[30px] lg:grid-cols-2">
            <div className="p-6 text-white sm:p-10 lg:p-14">
              <span className="text-xs font-bold tracking-[3px] text-orange-300">GROW WITH US</span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">
                Your Hotel.
                <br /> Our Platform.
                <br /><span className="text-orange-400">More Possibilities.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/75 sm:mt-5 sm:text-base sm:leading-8">
                Are you a hotel owner? Register your property on RaahiTrip
                and make it easier for travellers to discover your hotel.
              </p>
              <Link to="/vendor/register" className="btn-shine mt-7 inline-flex items-center gap-3 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-600 sm:mt-8 sm:px-7 sm:py-4 sm:text-base">
                Become a Partner <ArrowUpRight size={19} />
              </Link>
            </div>

            <div className="relative min-h-[240px] sm:min-h-[300px]">
              <img src={photos.resort} alt="Hotel property" className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b376d]/60 to-transparent lg:bg-gradient-to-r" />
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* FINAL CTA */}
      <RevealOnScroll variant="up" as="section" className="px-4 pb-16 text-center sm:px-6 sm:pb-20">
        <span className="text-xs font-bold tracking-[3px] text-orange-500">YOUR NEXT JOURNEY STARTS HERE</span>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold sm:text-5xl lg:text-6xl">
          Find Your Place.
          <span className="text-orange-500"> Make Memories.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:mt-5 sm:text-base">
          Explore hotels and discover a comfortable stay for your next journey with RaahiTrip.
        </p>
        <Link to="/hotels" className="btn-shine mt-7 inline-flex items-center gap-3 rounded-full bg-[#073b82] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-orange-500 sm:mt-8 sm:px-8 sm:py-4 sm:text-base">
          Explore RaahiTrip <ArrowRight size={19} />
        </Link>
      </RevealOnScroll>

    </main>
  );
};

export default About;
