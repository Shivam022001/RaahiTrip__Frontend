
import { Link } from "react-router-dom";
import {
  Hotel, Heart, ShieldCheck, Compass, ArrowRight,
  ArrowUpRight, Sparkles, Building2, MapPin, CheckCircle2
} from "lucide-react";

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
      <section className="mx-auto max-w-[1450px] px-6 pb-14 pt-24 lg:px-16 lg:pb-20 lg:pt-28">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-600">
              <Sparkles size={15} /> Welcome to RaahiTrip
            </span>

            <h1 className="mt-6 text-5xl font-extrabold leading-[1.1] sm:text-6xl lg:text-[68px]">
              More Than
              <br /> Just a <span className="text-[#ff922d]">Stay.</span>
              <br /> It's Your Journey.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
              Every journey deserves a comfortable place to stay.
              RaahiTrip brings travellers and hotels together to make
              discovering your next stay easier and more convenient.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/" className="inline-flex items-center gap-3 rounded-full bg-[#073b82] px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-500">
                Explore Hotels <ArrowUpRight size={18} />
              </Link>
              <Link to="/register" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-7 py-4 font-bold transition hover:border-orange-400 hover:text-orange-500">
                Join as Partner
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium text-slate-500">
              <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-orange-500" /> Easy Discovery</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-orange-500" /> Convenient Booking</span>
            </div>
          </div>

          {/* BIGGER PHOTO COLLAGE */}
          <div className="relative mx-auto h-[420px] w-full max-w-[620px] sm:h-[500px]">
            <div className="absolute right-0 top-0 h-[78%] w-[82%] overflow-hidden rounded-[35px] shadow-2xl">
              <img src={photos.hero} alt="Beautiful hotel resort" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
            </div>

            <div className="float-image absolute bottom-0 left-0 z-10 h-[43%] w-[49%] overflow-hidden rounded-3xl border-[7px] border-[#fcfaf6] shadow-xl">
              <img src={photos.room} alt="Comfortable hotel room" className="h-full w-full object-cover" />
            </div>

            <div className="absolute bottom-10 right-0 z-20 rounded-2xl bg-white p-4 shadow-xl sm:right-[-10px]">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-500"><MapPin size={23} /></span>
                <div>
                  <p className="font-bold">Your Next Destination</p>
                  <p className="text-xs text-slate-500">Find a stay worth remembering</p>
                </div>
              </div>
            </div>

            <div className="absolute left-[12%] top-[8%] h-20 w-20 rounded-full border-[12px] border-orange-100/70" />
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
      <section className="mx-auto max-w-[1350px] px-6 py-16 lg:px-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          <div className="relative">
            <img src={photos.hotel} alt="Beautiful hotel" className="h-[350px] w-full rounded-[28px] object-cover shadow-xl sm:h-[440px]" />
            <div className="absolute -bottom-5 right-5 rounded-2xl bg-white p-5 shadow-xl sm:right-8">
              <p className="text-sm font-bold text-orange-500">OUR PHILOSOPHY</p>
              <p className="mt-1 text-lg font-extrabold text-[#073b82]">Every Stay Matters.</p>
            </div>
          </div>

          <div className="pt-5">
            <span className="text-xs font-bold tracking-[3px] text-orange-500">01 / OUR STORY</span>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Making Your
              <br /> Journey Feel
              <span className="text-orange-500"> Like Home.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              RaahiTrip is a hotel booking platform created to make
              finding and booking accommodation simple and convenient.
              We connect travellers looking for a comfortable stay with
              hotel owners who want to showcase their properties online.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Whether it is a family holiday, a weekend escape or a
              business visit, we want you to spend less time worrying
              about your stay and more time enjoying your journey.
            </p>

            <div className="mt-7 space-y-3">
              {["Explore different hotel options", "Find room information easily", "Connect hotels with travellers"].map((item) => (
                <div key={item} className="flex items-center gap-3 font-semibold">
                  <CheckCircle2 size={20} className="text-orange-500" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#f0f4f9] px-6 py-16 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[3px] text-orange-500">02 / WHY RAAHITRIP</span>
              <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">What Makes Us Different?</h2>
            </div>
            <p className="max-w-md leading-7 text-slate-500">
              Thoughtfully designed to make hotel discovery easier for everyone.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {features.map((feature, i) => (
              <div key={feature.title} className="group rounded-3xl bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-9">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 transition group-hover:bg-[#073b82] group-hover:text-white">
                  {feature.icon}
                </div>
                <p className="mt-7 text-xs font-bold tracking-widest text-orange-500">0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-bold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-500">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mx-auto max-w-[1350px] px-6 py-16 lg:px-16 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] bg-[#073b82] p-8 text-white sm:p-10">
            <Compass size={32} className="text-orange-400" />
            <h2 className="mt-6 text-3xl font-extrabold">Our Mission</h2>
            <p className="mt-4 leading-8 text-white/80">
              To simplify hotel discovery and booking by connecting
              travellers with hotel partners through a convenient,
              accessible and user-friendly platform.
            </p>
          </div>

          <div className="rounded-[28px] bg-[#fff0df] p-8 sm:p-10">
            <Sparkles size={32} className="text-orange-500" />
            <h2 className="mt-6 text-3xl font-extrabold">Our Vision</h2>
            <p className="mt-4 leading-8 text-slate-600">
              To build a trusted hotel booking platform where travellers
              can discover suitable stays and hotel businesses can grow
              their online presence.
            </p>
          </div>
        </div>
      </section>

      {/* HOTEL PARTNERS */}
      <section className="px-6 pb-16 lg:px-16 lg:pb-20">
        <div className="mx-auto grid max-w-[1350px] overflow-hidden rounded-[30px] bg-[#0b376d] lg:grid-cols-2">
          <div className="p-8 text-white sm:p-12 lg:p-14">
            <span className="text-xs font-bold tracking-[3px] text-orange-300">GROW WITH US</span>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
              Your Hotel.
              <br /> Our Platform.
              <br /><span className="text-orange-400">More Possibilities.</span>
            </h2>
            <p className="mt-5 max-w-md leading-8 text-white/75">
              Are you a hotel owner? Register your property on RaahiTrip
              and make it easier for travellers to discover your hotel.
            </p>
            <Link to="/register" className="mt-8 inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600">
              Become a Partner <ArrowUpRight size={19} />
            </Link>
          </div>

          <div className="relative min-h-[300px]">
            <img src={photos.resort} alt="Hotel property" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b376d]/60 to-transparent" />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-20 text-center">
        <span className="text-xs font-bold tracking-[3px] text-orange-500">YOUR NEXT JOURNEY STARTS HERE</span>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl">
          Find Your Place.
          <span className="text-orange-500"> Make Memories.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
          Explore hotels and discover a comfortable stay for your next journey with RaahiTrip.
        </p>
        <Link to="/" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#073b82] px-8 py-4 font-bold text-white transition hover:bg-orange-500">
          Explore RaahiTrip <ArrowRight size={19} />
        </Link>
      </section>

    </main>
  );
};

export default About;
