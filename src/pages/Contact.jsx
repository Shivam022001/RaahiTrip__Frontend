
import { useState } from "react";
import { Link } from "react-router-dom";
import RevealOnScroll from "../components/RevealOnScroll";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General Enquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactDetails = [
    {
      icon: "✉",
      title: "Email Support",
      description: "Have a question? Send us an email.",
      value: "Your official email",
    },
    {
      icon: "☎",
      title: "Call Our Team",
      description: "We are happy to assist you.",
      value: "Your contact number",
    },
    {
      icon: "⌖",
      title: "Our Location",
      description: "Connect with the RaahiTrip team.",
      value: "Your office address",
    },
  ];

  const faqs = [
    {
      question: "How can I book a hotel through RaahiTrip?",
      answer:
        "Explore available hotels, select your destination and dates, and follow the booking process on our website.",
    },
    {
      question: "How can I register my hotel with RaahiTrip?",
      answer:
        "Hotel owners can use the vendor registration option on our website to submit their details for review.",
    },
    {
      question: "How can I get help with my booking?",
      answer:
        "Send us your query using the contact form. Our support team can assist you with your booking questions.",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#f7faff] text-[#123765]">

      <style>{`
        @keyframes contactFade {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes contactFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        .contact-fade {
          animation: contactFade .8s ease both;
        }

        .contact-float {
          animation: contactFloat 5s ease-in-out infinite;
        }

        .contact-input {
          transition: all .25s ease;
        }

        .contact-input:focus {
          border-color: #ff922d;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(255,146,45,.12);
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-fade,
          .contact-float {
            animation: none !important;
          }
        }
      `}</style>

      {/* HERO SECTION */}

      <section
        className="relative flex min-h-[340px] items-center overflow-hidden bg-cover bg-center px-4 pb-20 pt-16 sm:min-h-[420px] sm:px-6 sm:pb-28 sm:pt-24 lg:px-16"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(236,247,255,.96) 0%, rgba(236,247,255,.82) 48%, rgba(236,247,255,.25) 100%), url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=85')",
        }}
      >

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f7faff]/60" />

        <div className="relative mx-auto w-full max-w-[1350px] contact-fade">

          <div className="max-w-[650px]">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff922d]/30 bg-white/75 px-3.5 py-2 text-[10px] font-extrabold tracking-[1.5px] text-[#e87919] shadow-sm backdrop-blur sm:px-4 sm:text-[11px] sm:tracking-[2px]">
              <span>✦</span>
              RAAHITRIP • WE'RE HERE TO HELP
            </div>

            <h1 className="mt-5 text-[32px] font-extrabold leading-tight text-[#073b82] sm:mt-7 sm:text-5xl lg:text-[62px]">
              Let's Connect &
              <br />
              Make Your Journey
              <br />
              <span className="text-[#ff7924]">
                Better.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#385b7c] sm:mt-5 sm:text-base">
              Have a question, need booking assistance or want to
              partner with us? We're always happy to hear from you.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
              <a
                href="#contact-form"
                className="btn-shine rounded-full bg-[#ff7924] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-1 hover:bg-[#ed6c18] sm:px-7 sm:py-3.5"
              >
                Contact Our Team →
              </a>

              <Link
                to="/hotels"
                className="rounded-full border border-[#073b82]/20 bg-white/80 px-6 py-3 text-sm font-bold text-[#073b82] transition hover:bg-white sm:px-7 sm:py-3.5"
              >
                Explore RaahiTrip
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* FLOATING CONTACT FORM */}

      <section className="relative z-10 px-4 pb-14 sm:px-8 sm:pb-20 lg:px-16">

        <div className="mx-auto -mt-12 grid max-w-[1250px] gap-5 sm:-mt-16 sm:gap-6 lg:grid-cols-[.8fr_1.2fr]">

          {/* LEFT SIDE */}

          <RevealOnScroll variant="left" className="rounded-[22px] bg-white p-5 shadow-[0_12px_45px_rgba(28,74,120,.10)] sm:rounded-[24px] sm:p-8 lg:p-9">

            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold tracking-[2px] text-[#ff922d]">
                GET IN TOUCH
              </span>
              <span className="rounded-full bg-[#fff3e8] px-3 py-1.5 text-xs font-bold text-[#ef7c21]">
                ✦ Support
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#073b82]">
              We'd Love To
              <br />
              Hear From You!
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              Our team is here to make your travel experience
              smooth and comfortable. Reach out whenever you need us.
            </p>

            <div className="mt-9 space-y-5">

              {contactDetails.map((item) => (
                <div
                  key={item.title}
                  className="group flex items-center gap-4 rounded-2xl border border-[#edf2f8] p-4 transition hover:border-orange-200 hover:bg-[#fffaf5]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eef6ff] text-xl text-[#073b82] transition group-hover:bg-[#ff922d] group-hover:text-white">
                    {item.icon}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#173e69]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {item.description}
                    </p>

                    <p className="mt-1 break-words text-sm font-semibold text-[#ff8329]">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            {/* SOCIAL */}

            <div className="mt-8 border-t border-slate-100 pt-6">

              <h3 className="text-sm font-bold text-[#073b82]">
                Follow Our Journey
              </h3>

              <p className="mt-2 text-xs text-slate-500">
                Stay connected with RaahiTrip on social media.
              </p>

              <div className="mt-4 flex gap-3">

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eef6ff] text-lg text-[#073b82] transition hover:bg-[#ff922d] hover:text-white"
                >
                  ◎
                </a>

                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eef6ff] text-lg text-[#073b82] transition hover:bg-[#ff922d] hover:text-white"
                >
                  ☎
                </a>

              </div>
            </div>

          </RevealOnScroll>

          {/* RIGHT SIDE FORM */}

          <RevealOnScroll
            variant="right"
            delay={100}
            className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_12px_45px_rgba(28,74,120,.10)] sm:rounded-[24px] sm:p-8 lg:p-10"
          >
            <div id="contact-form">

            <div className="flex items-start justify-between gap-4">

              <div>
                <span className="text-[11px] font-extrabold tracking-[2px] text-[#ff922d]">
                  SEND US A MESSAGE
                </span>

                <h2 className="mt-3 text-3xl font-extrabold text-[#073b82]">
                  Contact Us
                </h2>

                <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
                  Fill out the form below. Tell us what you need
                  and we'll be happy to assist you.
                </p>
              </div>

              <div className="contact-float hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#fff2e7] text-2xl text-[#ff922d] sm:flex">
                ✉
              </div>

            </div>

            <form onSubmit={handleSubmit} className="mt-9 space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-bold text-[#173e69]">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="contact-input w-full rounded-xl border border-slate-200 bg-[#f8fbff] px-4 py-4 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-[#173e69]">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="contact-input w-full rounded-xl border border-slate-200 bg-[#f8fbff] px-4 py-4 text-sm outline-none"
                  />
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#173e69]">
                  Select Subject
                </label>

                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="contact-input w-full rounded-xl border border-slate-200 bg-[#f8fbff] px-4 py-4 text-sm outline-none"
                >
                  <option>General Enquiry</option>
                  <option>Hotel Booking Support</option>
                  <option>Hotel Partnership</option>
                  <option>Technical Support</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#173e69]">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="contact-input w-full resize-none rounded-xl border border-slate-200 bg-[#f8fbff] px-4 py-4 text-sm outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-shine group flex w-full items-center justify-center gap-3 rounded-xl bg-[#ff7924] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-100 transition hover:-translate-y-1 hover:bg-[#ed6c18]"
              >
                Send Message
                <span className="text-lg transition group-hover:translate-x-1">
                  →
                </span>
              </button>

              {submitted && (
                <p
                  role="status"
                  className="rounded-xl border border-orange-100 bg-orange-50 p-4 text-sm leading-6 text-orange-800"
                >
                  Your details have been validated. The contact form
                  is not connected to the backend yet, so your message
                  has not been sent.
                </p>
              )}

            </form>
            </div>
          </RevealOnScroll>

        </div>
      </section>

      {/* WHY CONTACT RAAHITRIP */}

      <section className="px-6 pb-20 lg:px-16">

        <div className="mx-auto max-w-[1250px]">

          <div className="text-center">
            <span className="text-xs font-extrabold tracking-[3px] text-[#ff922d]">
              WE ARE HERE FOR YOU
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#073b82] sm:text-4xl">
              How Can We Help You?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">
              Whether you're planning a trip or managing a hotel,
              we're here to make things easier.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">

            {[
              {
                icon: "✓",
                title: "Booking Assistance",
                description:
                  "Get assistance with your hotel booking questions and travel plans.",
              },
              {
                icon: "♧",
                title: "Hotel Partnerships",
                description:
                  "Connect with us to explore hotel registration and partnership opportunities.",
              },
              {
                icon: "♡",
                title: "Customer Support",
                description:
                  "Share your concerns and get help with your RaahiTrip experience.",
              },
            ].map((item, i) => (
              <RevealOnScroll key={item.title} variant="up" delay={i * 100}>
                <div className="group h-full rounded-2xl border border-[#eaf0f7] bg-white p-6 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl sm:p-7">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf6ff] text-2xl font-bold text-[#073b82] transition group-hover:scale-105 group-hover:bg-[#ff922d] group-hover:text-white">
                    {item.icon}
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-[#073b82]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}

          </div>
        </div>
      </section>

      {/* FAQ */}

      <section className="bg-white px-6 py-20 lg:px-16">

        <div className="mx-auto max-w-[900px]">

          <div className="text-center">
            <span className="text-xs font-extrabold tracking-[3px] text-[#ff922d]">
              GOT QUESTIONS?
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#073b82] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-4">

            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-100 bg-[#f8fbff] p-5 transition open:border-orange-200 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#173e69] sm:text-base">
                  {faq.question}

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#ff922d] shadow-sm transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-500">
                  {faq.answer}
                </p>
              </details>
            ))}

          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-16">
        <RevealOnScroll variant="zoom">
          <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[24px] bg-[#073b82] px-6 py-10 text-center text-white sm:rounded-[28px] sm:px-12 sm:py-12">

            <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
            <div className="absolute -bottom-28 -left-16 h-64 w-64 rounded-full border-[35px] border-white/5" />

            <div className="relative">
              <span className="text-xs font-bold tracking-[3px] text-orange-300">
                YOUR JOURNEY STARTS HERE
              </span>

              <h2 className="mt-4 text-2xl font-extrabold sm:text-4xl">
                Ready to Explore with RaahiTrip?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
                Discover beautiful destinations and find your perfect stay.
                Your next memorable journey is waiting.
              </p>

              <Link
                to="/hotels"
                className="btn-shine mt-7 inline-flex items-center gap-3 rounded-full bg-[#ff7924] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#ed6c18] sm:px-8 sm:py-4"
              >
                Explore Hotels →
              </Link>
            </div>

          </div>
        </RevealOnScroll>
      </section>

    </main>
  );
};

export default Contact;
