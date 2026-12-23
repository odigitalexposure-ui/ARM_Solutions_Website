import { createFileRoute } from "@tanstack/react-router";
import { Cog, IndianRupee, Mail, MapPin, Menu, Phone, Wrench, X } from "lucide-react";
import { useEffect, useState } from "react";
import heroAsset from "@/assets/hero.png";
import aboutUsAsset from "@/assets/about-us.png";
import testimonial1Asset from "@/assets/testimonial-1.png";
import testimonial2Asset from "@/assets/testimonial-2.png";
import testimonial3Asset from "@/assets/testimonial-3.png";
import testimonial4Asset from "@/assets/testimonial-4.png";
import testimonial5Asset from "@/assets/testimonial-5.png";
import testimonial6Asset from "@/assets/testimonial-6.png";
import gallery1Asset from "@/assets/gallery-1.png";
import gallery2Asset from "@/assets/gallery-2.png";
import gallery3Asset from "@/assets/gallery-3.png";
import gallery4Asset from "@/assets/gallery-4.png";
import gallery5Asset from "@/assets/gallery-5.png";
import gallery6Asset from "@/assets/gallery-6.png";
import gallery7Asset from "@/assets/gallery-7.png";
import gallery8Asset from "@/assets/gallery-8.png";
import gallery9Asset from "@/assets/gallery-9.jpeg";
import logoAsset from "@/assets/logo.png";
import testimonialRightAsset from "@/assets/testimonial-right.png";
import whyUsAsset from "@/assets/why-us.png";

const aboutFeatures = [
  {
    icon: Wrench,
    title: "Hi-end Equipments",
    text: "Our water tank cleaning equipments used are most modern and best brands in the market.",
  },
  {
    icon: Cog,
    title: "Six Stages Cleaning",
    text: "Mechanized De-watering, High-Pressure Cleaning, Rinsing, Sludge Removal, Anti Bacterial Spray, UV Radiation.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    text: "We offer very moderate rates for which our clients feel absolutely comfortable.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A. R. M. Solutions — Expert Water Tank Cleaning Services" },
      {
        name: "description",
        content:
          "A. R. M. Solutions provides efficient, eco-friendly water tank cleaning for homes and businesses with advanced, hygienic techniques.",
      },
      { property: "og:title", content: "A. R. M. Solutions — Expert Water Tank Cleaning" },
      {
        property: "og:description",
        content:
          "Safe, hygienic and eco-friendly water tank cleaning services tailored to homes and businesses.",
      },
    ],
  }),
  component: Index,
});

const navLinks = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "WHY US", href: "#why-us" },
  { label: "GALLERY", href: "#gallery" },

  { label: "TESTIMONIAL", href: "#testimonial" },
  { label: "CONTACT", href: "#contact" },
];

const stats = [
  { value: "1,000+", label: "Happy Customer" },
  { value: "20+", label: "Years of Experience" },
  { value: "5+", label: "Skilled Manpower" },
  { value: "3+", label: "Services" },
];

const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value:
      "C-302, Basant Bahar Apartment, 48 R.K. Ghosal Road, Kasba, West Bengal, Kolkata - 700042",
  },
  { icon: Phone, label: "Mobile", value: "+91 82402 71126" },
  { icon: Mail, label: "Email", value: "armsolutions.in@gmail.com" },
];

const cleaningStages = [
  "Mechanized De-watering",
  "Sludge Removal",
  "High-Pressure Cleaning",
  "Anti Bacterial Agent Spraying",
  "Rinsing",
  "UV Radiation",
];

const gallery = [
  { src: gallery1Asset, alt: "Overview of tank cleaning equipment and team" },
  { src: gallery2Asset, alt: "Technician preparing a rooftop water tank for cleaning" },
  { src: gallery3Asset, alt: "Professional cleaning services in action" },
  { src: gallery4Asset, alt: "Team inspecting a water tank during cleaning" },
  { src: gallery5Asset, alt: "Close-up of cleaning equipment and process" },
  { src: gallery6Asset, alt: "Technician performing high-pressure tank cleaning" },
  { src: gallery7Asset, alt: "Water tank cleaning finished with sparkling result" },
  { src: gallery8Asset, alt: "Clean water tank inspection by staff" },
  { src: gallery9Asset, alt: "Team performing water tank dewatering and maintenance" },
];

const testimonials = [
  {
    quote:
      "Reliable in emergency situation. They sent tank cleaning team within 2 hours in our apartment in Kasba. Underground reservoir needed urgent cleaning after waterlogging. Cleaning service quality is good. Very reliable in emergency situations. Thank you for your support A.R.M. Tank Cleaners. Good service on time.",
    name: "Amitava Ghosh",
    role: "Shree Villa, Bosepukur, Kasba, Kolkata",
    image: testimonial1Asset,
  },
  {
    quote:
      "Happy with A.R.M. Solutions. They did much quicker than I anticipated this job to be, they cleaned all our 3 tanks & dis infected those. Very impressive & very reasonable price too. I highly recommend.",
    name: "Bhaskar Majumdar",
    role: "Nakuleshwar Bhattacharya Lane, Kolkata",
    image: testimonial2Asset,
  },
  {
    quote:
      "Thanks A.R.M. team for your report on our water tank issues. Your tank cleaning service was greatly appreciated and we are more thankful that you have informed in your report about a minor crack developing in our underground reservoir. We have noted & will go for repair soon. I will not hesitate to recommend your services to my friends and neighbors. Once again many thanks.",
    name: "Avijit Nag",
    role: "Bosepukur Road, Kolkata",
    image: testimonial3Asset,
  },
  {
    quote:
      "Scientific & hygienic technology. Water tank cleaning job done well with modern machines. Good service in affordable price.",
    name: "Bhaskar Biswas",
    role: "Rajdanga Main Road, Kolkata",
    image: testimonial4Asset,
  },
  {
    quote:
      "Excellent service. The professionals are well equipped and clean tanks thoroughly. They're customer oriented. Would highly recommend, and obviously budget friendly.",
    name: "Raja Banerjee",
    role: "Gurudas Mansion, Gariahat, Kolkata",
    image: testimonial5Asset,
  },
  {
    quote:
      "New process for household tank cleaning. Upgraded service most methodical and cost friendly. they were on time and well behaved staff.",
    name: "Sujit Barua",
    role: "Neel Apt, Kendua, Garia, Kolkata",
    image: testimonial6Asset,
  },
];

const bottomTestimonial = {
  quote: "Nice job done. Thank you very much.",
  name: "Atlantis Rahul",
};

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = selectedGalleryIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedGalleryIndex]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openGallery = (index: number) => setSelectedGalleryIndex(index);
  const closeGallery = () => setSelectedGalleryIndex(null);
  const showPrevious = () =>
    setSelectedGalleryIndex((current) =>
      current === null ? null : (current + gallery.length - 1) % gallery.length,
    );
  const showNext = () =>
    setSelectedGalleryIndex((current) =>
      current === null ? null : (current + 1) % gallery.length,
    );
  const selectedGalleryItem =
    selectedGalleryIndex !== null ? gallery[selectedGalleryIndex] : undefined;

  return (
    <div id="home" className="min-h-screen bg-background">
      <header
        className={`sticky top-0 z-40 w-full border-b py-4 transition-colors duration-300 ${
          scrolled
            ? "bg-white/95 text-slate-950 shadow-sm border-slate-200"
            : "bg-transparent text-foreground border-hero-foreground/25"
        }`}
      >
        <div className="mx-auto max-w-[1300px] px-6">
          <div className="relative flex items-center justify-between gap-4">
            <a href="#home" className="shrink-0">
              <img src={logoAsset} alt="A. R. M. Solutions logo" className="h-16 w-16" />
            </a>

            <nav
              className={`hidden lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:flex lg:items-center lg:gap-8 lg:text-sm lg:font-semibold lg:tracking-wide ${
                scrolled ? "text-red-600" : "text-foreground"
              }`}
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`transition-colors ${
                    scrolled ? "text-red-600 hover:text-black" : "text-slate-950 hover:text-red-600"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-10 lg:flex">
              <a
                href="tel:+918240271126"
                className="rounded-sm bg-primary px-6 py-2.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Contact Us
              </a>
            </div>

            <div className="flex items-center gap-3 lg:hidden">
              <a
                href="tel:+918240271126"
                className="rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Contact
              </a>
              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white/10 text-foreground transition hover:bg-white/20"
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div
            className={`fixed inset-0 z-[999] overflow-hidden transition-all duration-300 ease-out lg:hidden ${
              menuOpen ? "visible opacity-100" : "invisible opacity-0"
            }`}
          >
            <div className="relative h-full overflow-hidden bg-slate-300/95 px-6 py-6 backdrop-blur-sm">
              <button
                type="button"
                className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-950 shadow hover:bg-white"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
              <nav className="mt-20 flex flex-col gap-8 text-2xl font-semibold text-slate-950">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="transition-colors hover:text-primary"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1300px] items-center gap-12 px-6 py-16 animate-fade-in-up lg:grid-cols-2 lg:py-28 lg:px-8">
        <div>
          <h1 className="text-4xl leading-[1.15] text-hero-foreground sm:text-5xl lg:text-6xl">
            Expert Tank Cleaning For Ultimate Hygiene
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-hero-foreground/95">
            A. R. M. Solutions provides efficient, eco-friendly tank cleaning services. We ensure
            safe, hygienic water tank cleaning with advanced techniques, delivering reliable
            solutions tailored to homes and businesses.
          </p>
          <a
            href="#contact"
            className="mt-10 inline-flex rounded-sm bg-primary px-8 py-3.5 text-lg text-primary-foreground transition-opacity hover:opacity-90"
          >
            Contact Us
          </a>
        </div>

        <img
          src={heroAsset}
          alt="A. R. M. Solutions technicians cleaning a rooftop water tank"
          loading="lazy"
          className="w-full max-h-[680px] rounded-2xl object-cover shadow-2xl"
        />
      </section>

      <section id="about" className="bg-card py-20 text-card-foreground animate-fade-in-up sm:py-24">
        <div className="mx-auto grid max-w-[1300px] items-start gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <img
            src={aboutUsAsset}
            alt="A. R. M. Solutions technician vacuum-cleaning an underground water tank"
            loading="lazy"
            className="w-full rounded-xl object-cover shadow-lg"
          />

          <div>
            <h2 className="text-3xl sm:text-4xl">About Us</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We, at A. R. M. Solutions, specialize in delivering professional and reliable tank
              cleaning services. With advanced equipment and experienced staff, we ensure clean and
              safe water tank cleaning solutions for homes and businesses. Trust us for efficient,
              eco-friendly, and top-notch tank cleaning tailored to your needs.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              <strong className="font-semibold text-card-foreground">Other services</strong> that we
              provide include Waterproofing, RCC Tank Repairing, and Water Treatment Solutions.
            </p>

            <div className="mt-10 space-y-6">
              {aboutFeatures.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-start gap-6 rounded-xl bg-surface-soft p-6 sm:p-8 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-icon-tint">
                    <Icon className="size-6 text-icon-ink" strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[1300px] px-6">
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={heroAsset}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-background/80" />
            <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 px-6 py-10 sm:px-12">
              <p className="min-w-0 text-xl font-bold text-hero-foreground sm:text-2xl">
                Reach us today for spotless tank cleaning solutions!
              </p>
              <a
                href="#contact"
                className="shrink-0 rounded-sm bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Contact us now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="why-us" className="bg-card py-20 text-card-foreground animate-fade-in-up sm:py-24">
        <div className="mx-auto grid max-w-[1300px] items-start gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <img
            src={whyUsAsset}
            alt="A. R. M. Solutions team cleaning a water tank setup"
            loading="lazy"
            className="w-full rounded-xl object-cover shadow-lg"
          />

          <div>
            <h2 className="text-3xl sm:text-4xl">Why Choose Us</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A. R. M. Solutions is your trusted partner for spotless and hygienic water tank
              cleaning. We use advanced tools and eco-friendly methods to deliver efficient cleaning
              tailored to your needs. Our experienced team ensures thorough cleaning for
              residential, commercial, and industrial water tanks, prioritizing health and safety.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              We stand out with our commitment to quality, reliability, and customer satisfaction.
              With cost-effective solutions and punctual service, we ensure the best value for your
              investment. Choose us for expertise, professionalism, and peace of mind. Let us keep
              your water tanks clean, safe, and ready for everyday use.
            </p>

            <h3 className="mt-10 text-xl sm:text-2xl">Mechanized 6-Stage Cleaning Process :</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {cleaningStages.map((stage) => (
                <li key={stage} className="flex items-center gap-3 text-muted-foreground">
                  <span className="size-2.5 shrink-0 rounded-full bg-icon-ink" />
                  {stage}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background py-14 animate-fade-in-up">
        <img
          src={heroAsset}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-background/75" />
        <div className="relative mx-auto grid max-w-[1300px] grid-cols-2 gap-10 px-6 text-center text-hero-foreground md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl sm:text-4xl">{s.value}</p>
              <p className="mt-2 font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="gallery" className="bg-white py-20 animate-fade-in-up sm:py-24">
        <div className="mx-auto max-w-[1300px] px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-5xl font-display tracking-tight text-slate-950 sm:text-6xl">
              Gallery
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              Explore our recent tank cleaning work, equipment, and happy clients captured across
              real projects.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((item, index) => (
              <button
                key={item.src}
                type="button"
                onClick={() => openGallery(index)}
                className="overflow-hidden rounded-lg transition duration-500 ease-out hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonial" className="relative overflow-hidden bg-slate-50 py-20 text-slate-950 animate-fade-in-up sm:py-24">
        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),transparent_45%),radial-gradient(circle_at_10%_20%,_rgba(56,189,248,0.18),transparent_25%)]" />
        <div className="absolute inset-x-0 bottom-0 h-60 bg-[radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.15),transparent_35%),radial-gradient(circle_at_90%_80%,_rgba(14,165,233,0.12),transparent_30%)]" />
        <div className="relative mx-auto max-w-[1300px] px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              What people say about us
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Whatever we do, is to enhance our quality. There are few words from our clients. So,
              let’s see what was their experience with us.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="rounded-3xl border border-slate-200/60 bg-[radial-gradient(circle_at_top_left,_rgba(219,234,254,0.92),transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(236,249,255,0.96),transparent_40%)] p-8 shadow-xl"
              >
                <blockquote className="text-base leading-8 text-slate-800 sm:text-lg">
                  {t.quote}
                </blockquote>
                <div className="mt-10 flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={`Photo of ${t.name}`}
                    loading="lazy"
                    className="h-16 w-16 rounded-full border-4 border-white object-cover shadow-sm"
                  />
                  <div>
                    <p className="text-xl font-semibold text-rose-600">{t.name}</p>
                    <p className="mt-1 text-sm text-slate-600">{t.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-[2.5rem] bg-white shadow-[0_30px_90px_-45px_rgba(15,23,42,0.2)]">
            <img
              src={testimonialRightAsset}
              alt="Decorative water droplet"
              loading="lazy"
              className="w-full min-h-[260px] object-contain object-left"
            />
          </div>
        </div>
      </section>

      {selectedGalleryItem ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
            <button
              type="button"
              className="absolute right-4 top-4 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-lg ring-1 ring-slate-200 transition hover:bg-white"
              onClick={closeGallery}
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative bg-slate-950 px-4 py-10 sm:px-6">
              <div className="mx-auto mb-6 max-w-3xl text-center text-white">
                <h3 className="text-2xl font-semibold sm:text-3xl">Gallery Preview</h3>
                <p className="mt-2 text-sm text-slate-300">Use the controls to move between images.</p>
              </div>
              <img
                src={selectedGalleryItem.src}
                alt={selectedGalleryItem.alt}
                className="mx-auto h-[60vh] max-h-[720px] w-full rounded-3xl object-contain"
              />
              <p className="mt-4 text-center text-sm text-slate-200">
                {selectedGalleryItem.alt}
              </p>
              <div className="absolute inset-x-0 top-1/2 flex items-center justify-between px-4">
                <button
                  type="button"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow hover:bg-white"
                  onClick={showPrevious}
                  aria-label="Previous image"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow hover:bg-white"
                  onClick={showNext}
                  aria-label="Next image"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <section id="contact" className="bg-[#1f4d73] py-12 text-white animate-fade-in-up sm:py-16">
        <div className="mx-auto max-w-[1300px] px-6">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr_1.3fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-semibold">Contact Info</h2>
              <div className="mt-10 space-y-10">
                {contactDetails.map((item) => {
                  const Icon = item.icon;
                  const isPhone = item.label === "Mobile";
                  const isEmail = item.label === "Email";
                  const valueElement = isPhone ? (
                    <a href="tel:+918240271126" className="mt-3 inline-block text-base leading-7 text-slate-100 transition hover:text-sky-200">
                      {item.value}
                    </a>
                  ) : isEmail ? (
                    <a href="mailto:armsolutions.in@gmail.com" className="mt-3 inline-block text-base leading-7 text-slate-100 transition hover:text-sky-200">
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-3 max-w-lg text-base leading-7 text-slate-100">{item.value}</p>
                  );

                  return (
                    <div key={item.label} className="flex items-start gap-5 rounded-3xl bg-white/5 p-4 transition duration-500 ease-out hover:-translate-y-1 hover:bg-white/10 sm:p-5">
                      <span className="mt-1 rounded-full bg-white/10 p-3 text-sky-300">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">
                          {item.label}:
                        </p>
                        {valueElement}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-semibold">Main Menu</h2>
              <nav className="mt-8 grid gap-3 text-lg text-slate-100 sm:grid-cols-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block rounded-xl px-3 py-2 text-base font-medium transition hover:text-sky-200"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_40px_120px_-80px_rgba(0,0,0,0.55)]">
              <iframe
                title="A. R. M. Solutions Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.2879389643087!2d88.40794401492151!3d22.516893385310777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277c77455349d%3A0x00a7dfbde2cc70de!2sKasba%2C%20Kolkata%2C%20West%20Bengal%20700042!5e0!3m2!1sen!2sin!4v1700000000000"
                className="h-full min-h-[260px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 py-4 text-center text-slate-200 text-sm">
            Copyright © 2026 - A. R. M. Solutions Powered by Digital Exposure Online Services
          </div>
        </div>
      </section>

    </div>
  );
}
