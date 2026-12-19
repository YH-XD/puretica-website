import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleDollarSign,
  Droplet,
  ExternalLink,
  Filter,
  FlaskConical,
  Grid3X3,
  Handshake,
  Headphones,
  Home,
  Layers,
  MapPin,
  Medal,
  MessageCircle,
  Phone,
  Play,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import Sidebar from './components/Sidebar';
import PureticaLogo from './components/PureticaLogo';
import { ClocheIcon } from './components/ProductIllustrations';
import {
  AWARDS,
  BRAND,
  HERO_SLIDES,
  NEW_PRODUCTS,
  ONLINE_IMAGES,
  SERVICES,
  TESTIMONIALS,
  WHY_CHOOSE,
} from './data/siteData';

function SmartOnlineImage({ src, fallback, alt, className = '' }) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (fallback && imgSrc !== fallback) setImgSrc(fallback);
      }}
      className={className}
    />
  );
}

export default function App() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);

  // Auto-advance the 4-slide Hero Carousel every 4.5 seconds (pauses on hover)
  useEffect(() => {
    if (heroPaused) return undefined;
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroPaused, heroIdx]);

  // Bottom Inquiry Form state (tracks Name, Area, optional Event, and Clicked Button source)
  const [formData, setFormData] = useState({
    name: '',
    area: '',
    event: '',
    clickedButton: '',
  });
  const [buttonFlash, setButtonFlash] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const formSectionRef = useRef(null);
  const nameInputRef = useRef(null);

  const handleSelectCta = (buttonLabel) => (e) => {
    e.preventDefault();
    setSubmittedRecord(null);
    setFormData((prev) => ({
      ...prev,
      clickedButton: buttonLabel,
    }));
    setButtonFlash(true);
    setTimeout(() => setButtonFlash(false), 1400);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 450);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.area.trim()) return;
    setSubmittedRecord({
      name: formData.name.trim(),
      area: formData.area.trim(),
      event: formData.event.trim(),
      clickedButton: formData.clickedButton.trim() || 'Direct Form Inquiry',
      submittedAt: new Date().toLocaleTimeString(),
    });
  };

  const slide = HERO_SLIDES[heroIdx];

  const visibleDesktopReviews = [
    TESTIMONIALS[reviewIdx % TESTIMONIALS.length],
    TESTIMONIALS[(reviewIdx + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(reviewIdx + 2) % TESTIMONIALS.length],
  ];
  const currentMobileReview = TESTIMONIALS[reviewIdx % TESTIMONIALS.length];

  return (
    <div id="top" className="min-h-screen bg-[#ececec] text-[#222222] relative overflow-x-hidden">
      <div className="lg:flex lg:items-stretch">
        {/* Left Sidebar (Desktop sticky 331px column + Mobile floating drawer) */}
        <Sidebar />

        {/* Main Content Column */}
        <main className="flex-1 min-w-0 bg-white">
          {/* =========================================================
              1. HERO BANNER CAROUSEL (Real Online Villa & Puretica Photos)
          ========================================================= */}
          <section
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
            className="relative min-h-[786px] lg:min-h-[742px] overflow-hidden flex flex-col justify-between"
          >
            {/* Real Online Modern Villa & Water Backdrop Photo */}
            <img
              src={ONLINE_IMAGES.heroVillaWater}
              alt="Modern Malaysian Home with Pure Water"
              className="absolute inset-0 w-full h-full object-cover object-center scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(7,34,109,0.88) 0%, rgba(15,58,145,0.78) 46%, rgba(13,94,148,0.78) 76%, rgba(6,28,84,0.94) 100%)',
              }}
            />

            {/* Desktop Left & Right Framed Real Photos */}
            <div className="hidden xl:block absolute left-7 bottom-14 z-10 w-[195px] rounded-2xl overflow-hidden border-2 border-white/40 shadow-2xl bg-white/10 backdrop-blur-sm">
              <SmartOnlineImage
                src={ONLINE_IMAGES.pureticaWomanSinkFilter}
                fallback={ONLINE_IMAGES.handTapWaterGlass}
                alt="Woman in kitchen with Puretica Under-Sink Water Filter"
                className="w-full h-[215px] object-cover object-top"
              />
              <div className="bg-[#1c1d4e]/90 px-3 py-2 text-center">
                <p className="text-[11px] font-bold text-[#5eead4] tracking-wider uppercase">
                  INDOOR UNDER-SINK
                </p>
              </div>
            </div>

            <div className="hidden xl:block absolute right-7 bottom-14 z-10 w-[195px] rounded-2xl overflow-hidden border-2 border-white/40 shadow-2xl bg-white/10 backdrop-blur-sm">
              <SmartOnlineImage
                src={ONLINE_IMAGES.pureticaWomanMintShirt}
                fallback={ONLINE_IMAGES.personHoldingWaterWindow}
                alt="Puretica Free Klang Valley Installation"
                className="w-full h-[215px] object-cover object-bottom"
              />
              <div className="bg-[#1c1d4e]/90 px-3 py-2 text-center">
                <p className="text-[11px] font-bold text-[#ffd644] tracking-wider uppercase">
                  FREE KLANG VALLEY INSTALL
                </p>
              </div>
            </div>

            {/* Top Hero Content */}
            <div className="relative z-10 pt-6 sm:pt-8 px-4 flex flex-col items-center text-center">
              <PureticaLogo size="md" showBadge />

              <span className="mt-4 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-teal-400/20 border border-teal-300/50 text-teal-100 text-[12px] font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-[#5eead4]" />
                <span>{BRAND.tagline} • Klang Valley</span>
              </span>

              <h2 className="mt-4 sm:mt-5 leading-[1.02] tracking-tight uppercase max-w-[820px]">
                <span className="block text-[34px] sm:text-[56px] lg:text-[64px] font-extrabold hero-gold-text">
                  {slide.titleGold}
                </span>
                <span className="block text-[36px] sm:text-[58px] lg:text-[68px] font-extrabold text-white drop-shadow-[0_4px_14px_rgba(6,18,62,0.75)]">
                  {slide.titleWhite}
                </span>
              </h2>

              <p className="mt-3.5 text-[13.5px] sm:text-[20px] lg:text-[22px] font-semibold tracking-[0.05em] text-sky-100 drop-shadow max-w-[720px]">
                {slide.subtitleEn}
              </p>
              <p className="mt-2 text-[16px] sm:text-[23px] lg:text-[25px] font-bold text-white drop-shadow max-w-[760px]">
                {slide.subtitleZh}
              </p>

              {/* Mobile Real Product & People Showcase Grid */}
              <div className="sm:hidden mt-6 w-full max-w-[352px] mx-auto grid grid-cols-3 gap-2.5 items-stretch pt-2">
                <div className="rounded-xl overflow-hidden border border-white/35 bg-[#1c1d4e]/80 shadow-lg">
                  <SmartOnlineImage
                    src={ONLINE_IMAGES.pureticaOutdoorSystem}
                    fallback={ONLINE_IMAGES.pureWaterPouring}
                    alt="Outdoor SUS304 Filter"
                    className="w-full h-24 object-cover"
                  />
                  <span className="block py-1.5 text-[9px] font-bold text-[#ffd644] text-center">
                    SUS304 RM888
                  </span>
                </div>
                <div className="rounded-xl overflow-hidden border border-white/35 bg-[#1c1d4e]/80 shadow-lg">
                  <SmartOnlineImage
                    src={ONLINE_IMAGES.pureticaWomanSinkFilter}
                    fallback={ONLINE_IMAGES.handTapWaterGlass}
                    alt="Indoor Under-Sink Filter"
                    className="w-full h-24 object-cover object-top"
                  />
                  <span className="block py-1.5 text-[9px] font-bold text-[#5eead4] text-center">
                    UNDER-SINK
                  </span>
                </div>
                <div className="rounded-xl overflow-hidden border border-white/35 bg-[#1c1d4e]/80 shadow-lg">
                  <SmartOnlineImage
                    src={ONLINE_IMAGES.pureticaCartridges4Pack}
                    fallback={ONLINE_IMAGES.pureWaterPouring}
                    alt="Puretica AIR Cartridges"
                    className="w-full h-24 object-cover"
                  />
                  <span className="block py-1.5 text-[9px] font-bold text-white text-center">
                    PURETICA AIR
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom CTA & Carousel Pagination */}
            <div className="relative z-10 pb-0 sm:pb-6 px-4 flex flex-col items-center text-center">
              {/* Desktop Glossy Royal-Blue & Gold Rim Pill CTA */}
              <button
                type="button"
                onClick={handleSelectCta(slide.ctaDesktop)}
                className="hidden sm:inline-flex items-center gap-3 px-9 py-3.5 rounded-full bg-gradient-to-b from-[#165b9c] to-[#08245c] border-[2.5px] border-[#e7be6e] shadow-[0_8px_24px_rgba(3,14,46,0.65)] text-white text-[21px] lg:text-[24px] font-bold hover:brightness-110 transition cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow">
                  <MessageCircle className="w-5 h-5 fill-white/25" />
                </span>
                <span>{slide.ctaDesktop}</span>
                <ChevronRight className="w-6 h-6 text-[#ffe29a]" />
              </button>

              {/* Mobile Soft Wave Footer + CTA Button */}
              <div className="sm:hidden w-[calc(100%+2rem)] -mx-4 mt-5 pt-6 pb-7 px-4 bg-gradient-to-b from-[#dcebf7] via-white to-[#e8f0f8] rounded-t-[36px] flex flex-col items-center">
                <button
                  type="button"
                  onClick={handleSelectCta(slide.ctaMobile)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-[10px] bg-[#142d7c] text-white text-[14px] font-semibold shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#25d366]" />
                  <span>{slide.ctaMobile}</span>
                </button>
                <a
                  href="#aicares"
                  aria-label="Scroll to next section"
                  className="mt-6 text-[#35528a] flex flex-col items-center"
                >
                  <ChevronDown className="w-5 h-5 -mb-2.5" />
                  <ChevronDown className="w-5 h-5" />
                </a>
              </div>

              {/* Desktop Promo Sub-captions & Dots */}
              <div className="hidden sm:flex flex-col items-center mt-3">
                <div className="flex items-center gap-3 text-[#ffe3a3] text-[15.5px] font-semibold">
                  <span className="w-12 h-[1px] bg-[#ffe3a3]/60" />
                  <span>{slide.promoZh}</span>
                  <span className="w-12 h-[1px] bg-[#ffe3a3]/60" />
                </div>
                <p className="mt-1 text-[13.5px] text-white/90">{slide.promoEn}</p>

                <div className="mt-3 flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={heroIdx === idx}
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => setHeroIdx(idx)}
                      className={`w-2.5 h-2.5 rounded-full border border-white transition ${
                        heroIdx === idx ? 'bg-white scale-110' : 'bg-transparent hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              2. PURETICA KLANG VALLEY PROMO & FREE INSTALLATION CARD
          ========================================================= */}
          <section
            id="aicares"
            className="bg-[#e0e8f1] px-5 sm:px-9 py-12 lg:py-14 flex flex-col justify-center"
          >
            <div className="max-w-[1040px] w-full mx-auto">
              <p className="text-[13px] font-semibold tracking-[0.04em] text-[#1c1d4e]">
                Puretica Water Filter — Untuk Semua Rakyat Malaysia
              </p>
              <h2 className="mt-1.5 text-[26px] sm:text-[36px] lg:text-[38px] font-bold text-[#1c1d4e] leading-tight">
                Clean, Safe Water for Every Malaysian Home.
              </h2>

              <div className="mt-6 bg-[#5e718b] rounded-[18px] px-6 sm:px-8 py-7 text-white shadow-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <p className="text-[14.5px] text-white/90">SUS304 Outdoor Filter Promo</p>
                    <div className="mt-1 flex items-baseline gap-2.5">
                      <span className="text-[40px] sm:text-[44px] font-bold leading-none text-[#ffd644]">
                        RM888
                      </span>
                      <span className="text-sm text-white/70 line-through">RM1,299</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[14.5px] text-white/90">Klang Valley Installation</p>
                    <p className="mt-1 text-[38px] sm:text-[42px] font-bold leading-none">
                      PERCUMA
                    </p>
                  </div>
                  <div>
                    <p className="text-[14.5px] text-white/90">Official Protection</p>
                    <p className="mt-1 text-[36px] sm:text-[40px] font-bold leading-none text-[#5eead4]">
                      1 Tahun
                    </p>
                  </div>
                </div>

                <div className="mt-7">
                  <div className="flex flex-wrap items-center justify-between text-[13px] sm:text-[14px] text-white/95 gap-2">
                    <span>Water’s Journey: Plant → Old Pipes → Storage Tank → Puretica 0.01μm Filter</span>
                    <span className="font-semibold text-[#ffd644]">100% Final Home Protection</span>
                  </div>
                  <div className="mt-2 w-full h-3 bg-white/25 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-r from-[#38bdf8] via-[#5eead4] to-[#ffd644]" />
                  </div>
                  <p className="mt-2 text-right text-[13px] text-white/90">
                    FREE Home Water Check & Consultation in Klang Valley
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSelectCta(`WhatsApp ${BRAND.phoneDisplay} for FREE Water Check`)}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-2.5 rounded-[9px] bg-[#ffd644] hover:bg-[#f6ca2d] text-[#1c1d4e] text-[13.5px] font-semibold transition cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp {BRAND.phoneDisplay} for FREE Water Check</span>
                  </button>
                  <a
                    href={BRAND.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 px-5 py-2.5 rounded-[9px] bg-white/15 hover:bg-white/25 text-white text-[13px] font-medium transition"
                  >
                    <span>Visit Puretica Facebook</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              3. DISCOVER PURETICA SOLUTIONS (6 REAL PHOTO PRODUCT CARDS)
          ========================================================= */}
          <section id="whats-new" className="bg-white px-5 sm:px-9 py-14 lg:py-18">
            <div className="max-w-[1040px] w-full mx-auto">
              <div className="text-center max-w-[700px] mx-auto">
                <h2 className="text-[26px] sm:text-[35px] font-bold text-[#1c1d4e] leading-snug">
                  Discover Puretica Water Solutions
                </h2>
                <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#444444]">
                  Penapis air dalaman & luaran untuk seisi rumah — Pemasangan PERCUMA di seluruh
                  Klang Valley.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {NEW_PRODUCTS.map((product) => (
                  <article
                    key={product.id}
                    className="bg-[#dfe8f3] rounded-[20px] p-5 pb-8 flex flex-col items-center text-center justify-between shadow-sm hover:shadow-md transition"
                  >
                    <div className="w-full">
                      <div className="relative w-full h-[240px] rounded-[16px] overflow-hidden bg-white shadow-inner">
                        <SmartOnlineImage
                          src={product.image}
                          fallback={product.fallbackImage}
                          alt={product.name}
                          className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1c1d4e]/90 text-[#5eead4] text-[11px] font-semibold shadow">
                          {product.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 text-[20px] font-bold text-[#1c1d4e]">{product.name}</h3>
                      <p className="mt-2.5 text-[13.5px] text-[#3a3f4b] leading-relaxed px-1">
                        {product.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleSelectCta(product.cta)}
                      className="mt-6 inline-flex items-center justify-center gap-1.5 px-6 py-2.5 min-w-[195px] rounded-[8px] bg-[#1c1d4e] hover:bg-[#282a6b] text-white text-[13px] font-medium transition cursor-pointer"
                    >
                      <span>{product.cta}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================
              4. REAL LUXURY HOME DUSK BANNER — PURETICA KLANG VALLEY
          ========================================================= */}
          <section className="relative min-h-[540px] lg:min-h-[580px] px-5 py-16 flex items-center justify-center text-center overflow-hidden">
            <img
              src={ONLINE_IMAGES.twilightLuxuryHome}
              alt="Modern Malaysian Home at Twilight"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0d1636]/80 via-[#15224d]/75 to-[#0d1636]/85" />

            <div className="relative z-10 max-w-[760px] mx-auto flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full border border-white/80 bg-white/10 backdrop-blur-sm text-white text-[12px] font-medium">
                <Droplet className="w-3.5 h-3.5 fill-[#5eead4] text-[#5eead4]" />
                <span>Penjagaan Air Seisi Rumah • Klang Valley</span>
              </span>

              <h1 className="mt-5 text-[28px] sm:text-[38px] lg:text-[42px] font-bold text-white leading-tight">
                Trusted Home Water Filters in <span className="text-[#6bb8ff]">Klang Valley</span>
              </h1>

              <h2 className="mt-3 text-[24px] sm:text-[32px] font-semibold tracking-[0.08em] text-[#5eead4] uppercase">
                BY PURETICA HOME APPLIANCES
              </h2>

              <p className="mt-4 text-[18px] sm:text-[22px] italic font-medium text-white/95">
                “Water is not just for survival — it’s for living better.”
              </p>

              <p className="mt-5 text-[14px] sm:text-[15px] text-white/90 max-w-[650px] leading-relaxed">
                Tap water may look clear, yet still carry chlorine, rust, sediments, and bacteria
                from ageing pipes and storage tanks. Puretica filters your water before it enters
                your body — not after.
              </p>

              <button
                type="button"
                onClick={handleSelectCta('Book FREE Home Water Check')}
                className="mt-9 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[#1c1d4e] text-[15px] font-semibold shadow-lg hover:bg-sky-50 transition cursor-pointer"
              >
                <span>Book FREE Home Water Check</span>
                <span className="w-5 h-5 rounded-full bg-[#1c1d4e] text-white flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </button>
            </div>
          </section>

          {/* =========================================================
              5. WHAT WE OFFER — OUR SOLUTIONS (REAL ONLINE PHOTOS)
          ========================================================= */}
          <section id="solutions" className="bg-white px-4 sm:px-8 py-16 lg:py-20">
            <div className="max-w-[1040px] w-full mx-auto">
              <div className="text-center">
                <p className="text-[12px] font-semibold tracking-[0.18em] text-[#1c1d4e] uppercase">
                  PENJAGAAN AIR SEISI RUMAH
                </p>
                <h2 className="mt-1.5 text-[32px] sm:text-[40px] font-bold text-[#1c1d4e]">
                  Our Water Solutions
                </h2>
                <p className="mt-2 text-[14.5px] text-[#333333]">
                  Pilihan penapis luar & dalam rumah — cleaner, safer, better-tasting water every
                  day.
                </p>
              </div>

              <div className="mt-11 grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Card 1: Outdoor & Indoor Water Filters (Real Person Hand Filling Water Glass at Tap) */}
                <article className="rounded-t-[36px] rounded-b-[16px] overflow-hidden bg-[#1c1d4e] flex flex-col shadow-md">
                  <div className="w-full h-[270px] sm:h-[320px] overflow-hidden">
                    <img
                      src={ONLINE_IMAGES.handTapWaterGlass}
                      alt="Hand pouring fresh filtered water from kitchen tap into glass"
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 sm:p-10 text-white flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <Droplet className="w-7 h-7 text-[#6bb8ff] fill-[#6bb8ff]" />
                        <h3 className="text-[23px] sm:text-[26px] font-bold">
                          Outdoor & Indoor Filters
                        </h3>
                      </div>
                      <p className="mt-4 text-[14.5px] text-white/90 leading-relaxed">
                        Weatherproof SUS304 0.01 micron outdoor filtration paired with 2-stage &
                        3-stage indoor under-sink systems. High water flow for the entire household
                        while retaining natural minerals.
                      </p>
                    </div>
                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={handleSelectCta('Consult via WhatsApp')}
                        className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full border border-white/80 text-white text-[14px] font-medium hover:bg-white hover:text-[#1c1d4e] transition cursor-pointer"
                      >
                        <span>Consult via WhatsApp</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>

                {/* Card 2: Modern Kitchen & Family Hydration (Real Luxury White Marble Kitchen Photo) */}
                <article className="rounded-t-[36px] rounded-b-[16px] overflow-hidden bg-[#1c1d4e] flex flex-col shadow-md">
                  <div className="w-full h-[270px] sm:h-[320px] overflow-hidden">
                    <img
                      src={ONLINE_IMAGES.modernMarbleKitchen}
                      alt="Modern Malaysian kitchen with clean filtered water"
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 sm:p-10 text-white flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <ClocheIcon className="w-7 h-7" />
                        <h3 className="text-[23px] sm:text-[26px] font-bold">
                          Kitchen & Daily Living
                        </h3>
                      </div>
                      <p className="mt-4 text-[14.5px] text-white/90 leading-relaxed">
                        Say goodbye to chlorine odor, yellowish tap water, and rust stains. Enjoy
                        pure water for drinking, washing fruits & vegetables, cooking, and baby
                        formula preparation.
                      </p>
                    </div>
                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={handleSelectCta('View Filter Models')}
                        className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full border border-white/80 text-white text-[14px] font-medium hover:bg-white hover:text-[#1c1d4e] transition cursor-pointer"
                      >
                        <span>View Filter Models</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* =========================================================
              6. PURETICA QUALITY HIGHLIGHTS STRIP
          ========================================================= */}
          <section className="bg-white pb-12">
            <h2 className="text-center text-[21px] sm:text-[25px] font-bold text-[#1c1d4e] tracking-wide uppercase px-4">
              PURETICA QUALITY & KLANG VALLEY PROMISE
            </h2>
            <div className="mt-5 w-full border-y border-slate-200 bg-slate-50/70 flex items-center justify-around px-6 py-6 gap-6 flex-wrap">
              {[
                'SUS304 Stainless Steel',
                '0.01 Micron Membrane',
                'Natural Minerals Retained',
                'FREE Klang Valley Install',
                '1-Year Warranty',
                'FREE Water Check',
              ].map((badge) => (
                <div
                  key={badge}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-sky-100 shadow-xs text-[#1c1d4e] font-semibold text-[12.5px] tracking-wide"
                >
                  <ShieldCheck className="w-4 h-4 text-[#0ea5e9]" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </section>

          {/* =========================================================
              7. SERVICES PROVIDED (SERVIS MESRA PURETICA)
          ========================================================= */}
          <section id="services" className="bg-[#e0e8f1] px-4 sm:px-8 py-16 lg:py-20">
            <div className="max-w-[1040px] w-full mx-auto">
              <div className="text-center">
                <h2 className="text-[30px] sm:text-[38px] font-bold text-[#1c1d4e]">
                  Puretica Care & Services
                </h2>
                <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#3a3f4b]">
                  Beli dengan tenang, guna dengan yakin — Perlindungan anda keutamaan kami
                </p>
              </div>

              <div className="mt-11 grid grid-cols-1 md:grid-cols-3 gap-6">
                {SERVICES.map((srv) => (
                  <article
                    key={srv.id}
                    className="bg-white rounded-[18px] p-7 sm:p-8 shadow-[0_3px_0_0_#8fd3ff] border border-sky-100 flex flex-col justify-between"
                  >
                    <div className="w-[74px] h-[74px] rounded-[18px] bg-[#1c1d4e] flex items-center justify-center text-[#6bb8ff]">
                      {srv.icon === 'shield' && (
                        <Shield className="w-9 h-9 fill-[#6bb8ff]/45 stroke-[2.2]" />
                      )}
                      {srv.icon === 'headset' && <Headphones className="w-9 h-9 stroke-[2.2]" />}
                      {srv.icon === 'handshake' && <Handshake className="w-9 h-9 stroke-[2.2]" />}
                    </div>
                    <div className="mt-6">
                      <h3 className="text-[17.5px] font-bold text-[#1c1d4e]">{srv.title}</h3>
                      <p className="mt-2.5 text-[13.5px] text-[#4a4f5c] leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================
              8. ENJOY CRYSTAL CLEAR HYDRATION (2-COL + REAL WATER PHOTO)
          ========================================================= */}
          <section id="purifiers" className="bg-[#1c1d4e] px-5 sm:px-9 py-16 lg:py-20 text-white">
            <div className="max-w-[1040px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <h2 className="text-[27px] sm:text-[35px] font-bold leading-[1.24]">
                  Enjoy <span className="text-[#6bb8ff]">Crystal Clear Hydration</span> with
                  Puretica Water Filters
                </h2>

                <p className="mt-5 text-[14.5px] text-white/90 leading-relaxed">
                  Does your home tap water have a chlorine smell, strange taste, yellowish/cloudy
                  color, or rust stains? Even treated water collects impurities inside ageing
                  underground pipes and roof tanks. Puretica gives your home the final safety layer.
                </p>

                <p className="mt-7 text-[12.5px] tracking-[0.14em] text-[#5eead4] font-semibold uppercase">
                  HOW PURETICA PROTECTS YOUR WATER
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    { label: '0.01μm Ultra-Filtration', Icon: Filter },
                    { label: 'Chlorine & Odor Removal', Icon: FlaskConical },
                    { label: 'Rust & Sediment Defense', Icon: Layers },
                    { label: 'Natural Mineral Retention', Icon: Droplet },
                  ].map(({ label, Icon }) => (
                    <div
                      key={label}
                      className="bg-[#2a2c5d] rounded-[14px] px-4 py-3.5 flex items-center gap-3.5"
                    >
                      <span className="w-11 h-11 rounded-[10px] bg-[#33467c] text-[#6bb8ff] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[14px] font-semibold text-white">{label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={handleSelectCta('Request FREE Water Check')}
                    className="inline-flex items-center justify-center gap-2.5 px-9 py-3 rounded-full bg-white text-[#1c1d4e] text-[15px] font-semibold hover:bg-slate-100 transition cursor-pointer"
                  >
                    <span>Request FREE Water Check</span>
                    <span className="w-5 h-5 rounded-full bg-[#1c1d4e] text-white flex items-center justify-center">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[24px] overflow-hidden border border-white/20 shadow-2xl">
                  <img
                    src={ONLINE_IMAGES.pureWaterPouring}
                    alt="Crystal clear purified drinking water pouring into glass"
                    loading="lazy"
                    className="w-full h-[360px] lg:h-[430px] object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              9. EXPERIENCE FILTERED EXCELLENCE — REAL PERSON PHOTO!
          ========================================================= */}
          <section
            id="filters"
            className="relative bg-[#eaf0f6] px-5 sm:px-9 py-16 lg:py-20 overflow-hidden"
          >
            <div className="max-w-[1040px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <h2 className="text-[27px] sm:text-[35px] font-bold text-[#1c1d4e] leading-[1.25]">
                  Experience <span className="text-[#2576d1]">Filtered Excellence</span> — Filter
                  Before You Drink
                </h2>

                <p className="mt-5 text-[14.5px] text-[#2d3139] leading-relaxed">
                  Puretica Outdoor & Indoor Water Filters combine heavy-duty SUS304 stainless steel
                  construction with ultra-fine membrane technology tailored for Malaysian water
                  conditions.
                </p>

                {/* 3 Filter Media Types */}
                <div className="mt-7 flex flex-wrap items-center gap-6 sm:gap-10 text-[13.5px] font-semibold text-[#1c1d4e]">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 fill-[#1c1d4e]" />
                    <span>SUS304 Stainless Casing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#1c1d4e]" />
                    <span>Activated Carbon</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Grid3X3 className="w-4 h-4 text-[#1c1d4e]" />
                    <span>0.01μm Ultra Membrane</span>
                  </div>
                </div>

                {/* 0.01μm Navy Callout Card */}
                <div className="mt-7 bg-[#1c1d4e] rounded-[16px] px-7 py-5 text-white flex flex-col sm:flex-row items-center gap-5 shadow-sm">
                  <span className="text-[36px] sm:text-[40px] font-bold text-[#5eead4] leading-none shrink-0">
                    0.01μm
                  </span>
                  <div className="text-center sm:text-left">
                    <p className="text-[14px] font-semibold leading-snug">
                      Penapisan ultra halus sehingga 0.01 mikron — perlindungan bakteria & karat.
                    </p>
                    <p className="mt-1.5 text-[12px] text-white/75 leading-relaxed">
                      Mengekalkan mineral semula jadi untuk air lebih sihat, dengan aliran air besar
                      sesuai untuk seisi rumah.
                    </p>
                  </div>
                </div>

                {/* 3 Checkmark Benefits */}
                <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-8 text-[13px] font-medium text-[#1c1d4e]">
                  {[
                    'Odor & Chlorine-Free',
                    'Weather & Rust-Proof SUS304',
                    'All Malaysian Home Types',
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0ea5e9]" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Outlined Call / WhatsApp Pill Button */}
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleSelectCta(`Call / WhatsApp ${BRAND.phoneDisplay}`)}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-2.5 rounded-full border-2 border-[#1c1d4e] text-[#1c1d4e] text-[14.5px] font-semibold hover:bg-[#1c1d4e] hover:text-white transition cursor-pointer"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call / WhatsApp {BRAND.phoneDisplay}</span>
                  </button>
                </div>
              </div>

              {/* REAL PERSON HOLDING GLASS OF PURE WATER */}
              <div className="lg:col-span-5">
                <div className="relative rounded-[24px] overflow-hidden shadow-xl border-4 border-white bg-white">
                  <SmartOnlineImage
                    src={ONLINE_IMAGES.pureticaSeniorWomanWater}
                    fallback={ONLINE_IMAGES.personHoldingWaterWindow}
                    alt="Smiling woman holding a clear glass of Puretica filtered water"
                    className="w-full h-[420px] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              10. PROTECT EVERY GENERATION — REAL FAMILY PHOTO + DARK NAVY
          ========================================================= */}
          <section id="generations" className="bg-[#1c1d4e] px-5 sm:px-9 py-16 lg:py-20 text-white">
            <div className="max-w-[1040px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left: REAL HUMAN FAMILY PHOTO (Father & Two Children) */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="relative rounded-[24px] overflow-hidden border-2 border-white/20 shadow-2xl">
                  <img
                    src={ONLINE_IMAGES.happyFatherKids}
                    alt="Happy Malaysian family enjoying healthy living"
                    loading="lazy"
                    className="w-full h-[390px] lg:h-[460px] object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1033]/90 via-[#0b1033]/50 to-transparent p-5">
                    <p className="text-[13px] font-semibold text-[#5eead4]">
                      Penjagaan Air Seisi Rumah
                    </p>
                    <p className="text-[12px] text-white/85 mt-0.5">
                      Protecting kids, parents, and every generation at home.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Puretica Family Care Copy */}
              <div className="lg:col-span-7 order-1 lg:order-2">
                <h2 className="text-[27px] sm:text-[35px] font-bold leading-[1.25]">
                  <span className="text-[#6bb8ff]">Protect Every Generation</span> with Clean,
                  Safe Drinking Water
                </h2>

                <p className="mt-5 text-[14.5px] text-white/90 leading-relaxed">
                  You drink it. Your kids drink it. Your parents drink it — and their bodies are
                  more sensitive. Clean water is one of the simplest, most meaningful ways to care
                  for your loved ones every single day.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      title: 'For Landed Homes, Condos & Apartments',
                      sub: 'Flexible outdoor SUS304 and compact indoor under-sink filter options',
                      Icon: Home,
                    },
                    {
                      title: 'Final Safety Layer Before Drinking',
                      sub: 'Eliminates pipe rust, sediment, chlorine odor, and hidden bacteria',
                      Icon: Shield,
                    },
                    {
                      title: 'Easy Maintenance & Friendly Support',
                      sub: 'Simple filter upkeep with responsive Klang Valley after-sales care',
                      Icon: Droplet,
                    },
                  ].map(({ title, sub, Icon }) => (
                    <div
                      key={title}
                      className="bg-[#2a2c5d] rounded-[14px] p-4 flex items-center gap-4"
                    >
                      <span className="w-12 h-12 rounded-[11px] bg-[#33467c] text-[#6bb8ff] flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </span>
                      <div>
                        <h3 className="text-[15.5px] font-bold text-white">{title}</h3>
                        <p className="text-[13px] text-white/75 mt-0.5">{sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={handleSelectCta('DM Us for FREE Consultation')}
                    className="inline-flex items-center justify-center gap-2.5 px-9 py-3 rounded-full bg-white text-[#1c1d4e] text-[15px] font-semibold hover:bg-slate-100 transition cursor-pointer"
                  >
                    <span>DM Us for FREE Consultation</span>
                    <span className="w-5 h-5 rounded-full bg-[#1c1d4e] text-white flex items-center justify-center">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              11. CUSTOMER REVIEWS (WITH REAL HUMAN PORTRAIT PHOTOS!)
          ========================================================= */}
          <section id="reviews" className="bg-[#e0e8f1] px-3 sm:px-6 py-12 lg:py-14">
            <div className="max-w-[1070px] w-full mx-auto">
              <h2 className="text-center text-[22px] sm:text-[31px] font-bold text-[#1c1d4e] uppercase tracking-wide">
                TRUSTED BY KLANG VALLEY HOMES
              </h2>

              <div className="mt-6 bg-[#f9f9f9] rounded-[10px] p-5 sm:p-7 shadow-sm relative">
                <div className="flex flex-col lg:flex-row items-center gap-6">
                  {/* Left Rating Summary */}
                  <div className="lg:w-[235px] shrink-0 text-center py-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <span className="text-[#f27c22] font-bold text-[18px]">5.0</span>
                      <div className="flex items-center text-[#f27c22]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#f27c22]" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1.5 text-[13px] font-semibold text-[#1c1d4e]">
                      Puretica Home Appliances
                    </p>
                    <p className="text-[12px] text-[#666666] mt-0.5">
                      Servis Mesra • Klang Valley
                    </p>
                  </div>

                  {/* Desktop 3-Card Carousel with REAL Human Avatars */}
                  <div className="hidden lg:grid flex-1 grid-cols-3 gap-4 relative">
                    {visibleDesktopReviews.map((rev) => (
                      <article
                        key={rev.name}
                        className="bg-white border border-slate-200/90 rounded-[10px] p-4 min-h-[240px] shadow-xs flex flex-col"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={rev.avatar}
                            alt={rev.name}
                            loading="lazy"
                            className="w-11 h-11 rounded-full object-cover border-2 border-sky-200 shrink-0"
                          />
                          <div>
                            <p className="text-[13.5px] font-bold text-[#154fc1] leading-tight">
                              {rev.name}
                            </p>
                            <p className="text-[11.5px] text-[#777777] mt-0.5">{rev.time}</p>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center gap-0.5 text-[#f27c22]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-[#f27c22]" />
                          ))}
                        </div>

                        <p className="mt-2.5 text-[13px] text-[#333333] leading-relaxed line-clamp-5">
                          {rev.text}
                        </p>
                      </article>
                    ))}
                  </div>

                  {/* Mobile Single-Card Carousel with REAL Human Avatar */}
                  <div className="lg:hidden w-full">
                    <article className="bg-white border border-slate-200 rounded-[10px] p-5 min-h-[245px] shadow-xs">
                      <div className="flex items-center gap-3">
                        <img
                          src={currentMobileReview.avatar}
                          alt={currentMobileReview.name}
                          loading="lazy"
                          className="w-12 h-12 rounded-full object-cover border-2 border-sky-200"
                        />
                        <div>
                          <p className="text-[14px] font-bold text-[#154fc1]">
                            {currentMobileReview.name}
                          </p>
                          <p className="text-[12px] text-[#777777]">{currentMobileReview.time}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-0.5 text-[#f27c22]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#f27c22]" />
                        ))}
                      </div>
                      <p className="mt-3 text-[13px] text-[#333333] leading-relaxed">
                        {currentMobileReview.text}
                      </p>
                    </article>
                  </div>
                </div>

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  aria-label="Previous customer review"
                  onClick={() =>
                    setReviewIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  className="absolute left-2 lg:left-[252px] top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-300 shadow flex items-center justify-center text-slate-500 hover:text-slate-800"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next customer review"
                  onClick={() => setReviewIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-slate-300 shadow flex items-center justify-center text-slate-500 hover:text-slate-800"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="mt-4 flex items-center justify-center gap-2">
                  {TESTIMONIALS.map((rev, dot) => (
                    <button
                      key={rev.name}
                      type="button"
                      aria-label={`Review ${dot + 1}`}
                      onClick={() => setReviewIdx(dot)}
                      className={`w-2 h-2 rounded-full transition ${
                        reviewIdx % TESTIMONIALS.length === dot
                          ? 'bg-[#e68041] scale-125'
                          : 'bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              12. THE PURETICA PROMISE STAGE (SPOTLIGHT + OFFICIAL COVER)
          ========================================================= */}
          <section
            id="glory"
            className="glory-stage px-5 py-16 lg:py-20 text-white flex flex-col justify-between items-center text-center"
          >
            <div>
              <h2 className="text-[28px] sm:text-[40px] font-bold tracking-tight">
                Perlindungan Anda, Keutamaan Kami
              </h2>
              <p className="mt-2 text-[14px] sm:text-[15.5px] text-white/85">
                Every Puretica installation comes backed by quality materials and our 1-Year
                Official Warranty.
              </p>
            </div>

            {/* Official Puretica Cover Banner Preview */}
            <div className="my-10 w-full max-w-[760px] rounded-2xl overflow-hidden border-2 border-white/25 shadow-2xl">
              <SmartOnlineImage
                src={ONLINE_IMAGES.pureticaCover}
                fallback={ONLINE_IMAGES.pureWaterPouring}
                alt="Puretica AIR Official Cover — Pemasangan PERCUMA di Klang Valley & 1 Year Warranty"
                className="w-full h-auto max-h-[320px] object-cover"
              />
            </div>

            <div className="max-w-[900px] mx-auto flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[13px] sm:text-[13.5px] text-white/95">
                {AWARDS.map((aw) => (
                  <div key={aw.title} className="inline-flex items-center gap-2">
                    {aw.icon === 'trophy' && <Trophy className="w-4 h-4 text-[#e9b95b]" />}
                    {aw.icon === 'ribbon' && <Award className="w-4 h-4 text-[#e9b95b]" />}
                    {aw.icon === 'medal' && <Medal className="w-4 h-4 text-[#e9b95b]" />}
                    {aw.icon === 'star' && <Star className="w-4 h-4 text-[#e9b95b]" />}
                    <span>{aw.title}</span>
                  </div>
                ))}
              </div>

              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 px-8 py-3 rounded-[8px] bg-white text-[#1c1d4e] text-[13.5px] font-semibold shadow hover:bg-slate-100 transition"
              >
                <span>View More on Puretica Facebook</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </section>

          {/* =========================================================
              13. WHY CHOOSE PURETICA? (REAL HAPPY COUPLE KITCHEN PHOTO!)
          ========================================================= */}
          <section id="why-choose" className="bg-white px-5 sm:px-9 py-16 lg:py-20">
            <div className="max-w-[1040px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Heading + Real Happy Couple Kitchen Photo & Reel Showcase */}
              <div className="lg:col-span-6 text-center">
                <h2 className="text-[30px] sm:text-[38px] font-bold text-[#1c1d4e]">
                  Why Choose PURETICA?
                </h2>
                <p className="mt-3 text-[14.5px] text-[#333333]">
                  Penyelesaian air bersih untuk rumah rakyat Malaysia — mudah, jujur & berpatutan.
                </p>

                <div
                  onClick={() => setVideoPlaying((v) => !v)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setVideoPlaying((v) => !v)}
                  aria-label="Watch Puretica Klang Valley Free Installation Reel"
                  className="mt-8 w-full aspect-[16/11] rounded-[18px] relative overflow-hidden cursor-pointer group shadow-lg border border-slate-200"
                >
                  {videoPlaying ? (
                    <div className="p-6 text-center text-white bg-gradient-to-br from-[#0f2557] to-[#1c1d4e] w-full h-full flex flex-col items-center justify-center">
                      <PureticaLogo size="sm" showBadge />
                      <p className="mt-4 text-[15px] text-[#5eead4] font-semibold">
                        ✅ FREE Installation in Klang Valley!
                      </p>
                      <p className="mt-2 text-xs text-white/85 max-w-[340px] leading-relaxed">
                        “Air bersih untuk seisi rumah kini lebih mudah dengan Puretica Water Filter
                        💧”
                      </p>
                      <a
                        href={BRAND.reelUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#ffd644] text-[#1c1d4e] text-xs font-bold"
                      >
                        <span>Watch Official Facebook Reel (6.6K Views)</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ) : (
                    <>
                      <img
                        src={ONLINE_IMAGES.happyCoupleKitchen}
                        alt="Happy couple enjoying clean water in their modern kitchen"
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1636]/75 via-black/20 to-transparent flex flex-col items-center justify-center">
                        <span className="w-16 h-16 rounded-full bg-white/90 text-[#1c1d4e] shadow-xl flex items-center justify-center group-hover:scale-110 transition">
                          <Play className="w-7 h-7 fill-[#1c1d4e] ml-0.5" />
                        </span>
                        <span className="mt-3 px-3.5 py-1 rounded-full bg-black/55 text-white text-xs font-medium backdrop-blur-xs">
                          Watch Puretica Klang Valley Reel
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Right 3 Value Cards */}
              <div className="lg:col-span-6 space-y-6">
                {WHY_CHOOSE.map((item) => (
                  <article
                    key={item.title}
                    className="bg-[#f4f6fb] rounded-[20px] p-7 sm:p-8 flex flex-col sm:flex-row items-start gap-5"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#1c1d4e] text-[#5eead4] flex items-center justify-center shrink-0">
                      {item.icon === 'award' && <Award className="w-7 h-7" />}
                      {item.icon === 'shield' && <Shield className="w-7 h-7" />}
                      {item.icon === 'dollar' && <CircleDollarSign className="w-7 h-7" />}
                    </div>
                    <div>
                      <h3 className="text-[20px] font-bold text-[#1c1d4e] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] text-[#3a3f4b] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================
              14. HEALTHY HYDRATION + INTERACTIVE INQUIRY FORM
          ========================================================= */}
          <section
            id="contact"
            ref={formSectionRef}
            className="relative px-5 py-16 lg:py-20 overflow-hidden bg-gradient-to-b from-[#d8e3ef] via-[#cbd8e8] to-[#bfd0e3]"
          >
            <div className="relative z-10 max-w-[1000px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Copy & Direct Contact */}
              <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start">
                <span className="px-4 py-1 rounded-full bg-[#1c1d4e]/10 text-[#1c1d4e] text-xs font-bold tracking-wider uppercase">
                  FREE KLANG VALLEY SITE CHECK & CONSULTATION
                </span>

                <h2 className="mt-4 text-[28px] sm:text-[36px] font-bold text-[#1c1d4e] leading-tight">
                  Healthy Hydration Starts with Puretica
                </h2>

                <h3 className="mt-4 text-[17px] sm:text-[20px] font-bold text-[#1c1d4e] leading-snug">
                  Jangan tunggu sampai paip berkarat baru nak bertindak — pasang minggu ini juga!
                </h3>

                <p className="mt-4 text-[14px] sm:text-[15px] text-[#2c3340] leading-relaxed">
                  Fill in your <strong>Name</strong> and <strong>Area</strong> (Event / Inquiry is
                  optional). Any button you click on this page automatically populates the bottom{' '}
                  <strong>Selected Button</strong> field for you!
                </p>

                <p className="mt-5 text-[15px] sm:text-[17px] font-bold italic text-[#1c1d4e]">
                  Penjagaan Air Seisi Rumah — Beli Dengan Tenang, Guna Dengan Yakin.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1c1d4e] hover:bg-[#282a6e] text-white text-[13.5px] font-semibold tracking-wide shadow-md transition"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25d366]" />
                    <span>WHATSAPP {BRAND.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-[#1c1d4e] border border-[#1c1d4e]/20 text-[13.5px] font-semibold transition"
                  >
                    <span>Email Us</span>
                  </a>
                </div>
              </div>

              {/* Right Inquiry Form Card */}
              <div
                id="inquiry-form"
                className="lg:col-span-6 bg-white rounded-[22px] p-7 sm:p-8 shadow-xl border border-white/80 text-left"
              >
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-[20px] font-bold text-[#1c1d4e]">
                      Book Consultation / Inquiry Form
                    </h3>
                    <p className="text-[12.5px] text-slate-500 mt-0.5">
                      Puretica Home Appliances • Klang Valley
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                    FREE Check
                  </span>
                </div>

                {submittedRecord ? (
                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5">
                      <div className="flex items-center gap-2 text-emerald-800 font-bold text-[15px]">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span>Thank you, {submittedRecord.name}! Inquiry Recorded</span>
                      </div>
                      <dl className="mt-4 space-y-2 text-[13.5px]">
                        <div className="flex justify-between gap-4 border-b border-emerald-200/60 pb-1.5">
                          <dt className="text-slate-600 font-medium">Name:</dt>
                          <dd className="text-[#1c1d4e] font-semibold">{submittedRecord.name}</dd>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-emerald-200/60 pb-1.5">
                          <dt className="text-slate-600 font-medium">Area:</dt>
                          <dd className="text-[#1c1d4e] font-semibold">{submittedRecord.area}</dd>
                        </div>
                        {submittedRecord.event && (
                          <div className="flex justify-between gap-4 border-b border-emerald-200/60 pb-1.5">
                            <dt className="text-slate-600 font-medium">Event / Inquiry:</dt>
                            <dd className="text-[#1c1d4e] font-semibold">
                              {submittedRecord.event}
                            </dd>
                          </div>
                        )}
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-600 font-medium">Selected Button:</dt>
                          <dd className="text-[#0284c7] font-bold">
                            {submittedRecord.clickedButton}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                          `Hi Puretica! Name: ${submittedRecord.name} | Area: ${submittedRecord.area}${
                            submittedRecord.event ? ` | Event: ${submittedRecord.event}` : ''
                          } | Button: ${submittedRecord.clickedButton}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25d366] hover:bg-[#1fb85a] text-white text-[13.5px] font-bold shadow transition"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRecord(null);
                          setFormData({ name: '', area: '', event: '', clickedButton: '' });
                        }}
                        className="px-5 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-[13px] font-semibold transition cursor-pointer"
                      >
                        Fill Again
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
                    {/* Column 1: Name */}
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-[13px] font-semibold text-[#1c1d4e] mb-1.5"
                      >
                        Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="lead-name"
                        ref={nameInputRef}
                        type="text"
                        required
                        placeholder="Enter your name (e.g. Alex Tan)"
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-2.5 text-[14px] text-[#1c1d4e] placeholder:text-slate-400 focus:border-[#0ea5e9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/25 transition"
                      />
                    </div>

                    {/* Column 2: Area */}
                    <div>
                      <label
                        htmlFor="lead-area"
                        className="block text-[13px] font-semibold text-[#1c1d4e] mb-1.5"
                      >
                        Area <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="lead-area"
                        type="text"
                        required
                        placeholder="Enter your area (e.g. Petaling Jaya, Subang Jaya, Puchong)"
                        value={formData.area}
                        onChange={(e) => setFormData((prev) => ({ ...prev, area: e.target.value }))}
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-2.5 text-[14px] text-[#1c1d4e] placeholder:text-slate-400 focus:border-[#0ea5e9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/25 transition"
                      />
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {[
                          'Petaling Jaya',
                          'Subang Jaya',
                          'Puchong',
                          'Shah Alam',
                          'Cheras',
                          'Kajang',
                          'Kuala Lumpur',
                          'Klang',
                        ].map((loc) => (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, area: loc }))}
                            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-100 text-[11px] font-medium text-slate-700 hover:text-[#1c1d4e] transition cursor-pointer"
                          >
                            {loc}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Column 3: Event / Inquiry (Optional) */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="lead-event"
                          className="block text-[13px] font-semibold text-[#1c1d4e]"
                        >
                          Event / Inquiry
                        </label>
                        <span className="text-[11px] text-slate-400 font-medium">Optional</span>
                      </div>
                      <input
                        id="lead-event"
                        type="text"
                        placeholder="Optional: e.g. Home Water Check, RM888 Promo, New House Move-In"
                        value={formData.event}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, event: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-2.5 text-[14px] text-[#1c1d4e] placeholder:text-slate-400 focus:border-[#0ea5e9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/25 transition"
                      />
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {[
                          'FREE Home Water Check',
                          'RM888 Outdoor Filter Promo',
                          'Under-Sink Filter Install',
                          '1-Year Warranty Support',
                        ].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, event: preset }))}
                            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-100 text-[11px] font-medium text-slate-700 hover:text-[#1c1d4e] transition cursor-pointer"
                          >
                            + {preset}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Column 3 (Bottom Column): Auto-filled Clicked Button Source */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="lead-button"
                          className="block text-[13px] font-semibold text-[#1c1d4e]"
                        >
                          Selected Button / Action
                        </label>
                        <span className="text-[11px] font-medium text-[#0284c7]">
                          Auto-filled when you click any button
                        </span>
                      </div>
                      <input
                        id="lead-button"
                        type="text"
                        placeholder="Click any button above (e.g. Consult via WhatsApp, View Filter Models, Book FREE Check)"
                        value={formData.clickedButton}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, clickedButton: e.target.value }))
                        }
                        className={`w-full rounded-xl border px-4 py-2.5 text-[14px] font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/30 ${
                          buttonFlash
                            ? 'border-[#0ea5e9] bg-sky-50 text-[#0369a1] ring-4 ring-[#38bdf8]/40'
                            : 'border-slate-300 bg-[#f0f7ff] text-[#1c1d4e]'
                        }`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1c1d4e] hover:bg-[#282a6e] text-white text-[14.5px] font-bold shadow-md transition cursor-pointer"
                    >
                      <span>Submit Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* =========================================================
          15. FULL-WIDTH DARK NAVY FOOTER (#1c1c4c)
      ========================================================= */}
      <footer id="footer" className="relative z-30 bg-[#1c1c4c] text-white">
        <div className="lg:ml-[331px] px-6 sm:px-10 pt-14 pb-10">
          <div className="max-w-[1040px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9">
            <div>
              <PureticaLogo size="sm" showBadge />
              <p className="mt-4 text-[13.5px] text-white/85 leading-relaxed">
                <strong>{BRAND.fullName}</strong> ({BRAND.productLine}) — Penjagaan Air Seisi Rumah.
                Indoor & outdoor water filtration specialists serving Klang Valley with FREE
                installation and 1-Year Official Warranty.
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={BRAND.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Puretica Facebook"
                  className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#5eead4]/25 flex items-center gap-1.5 text-xs font-semibold transition"
                >
                  <span>Facebook</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={BRAND.reelUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Puretica Reels"
                  className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#5eead4]/25 flex items-center gap-1.5 text-xs font-semibold transition"
                >
                  <span>Reels</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-[18px] font-semibold">Water Filters</h2>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/85">
                <li>
                  <a href="#whats-new" className="hover:text-[#5eead4]">
                    SUS304 Outdoor Filter (RM888)
                  </a>
                </li>
                <li>
                  <a href="#whats-new" className="hover:text-[#5eead4]">
                    2-Stage Under-Sink Purifier
                  </a>
                </li>
                <li>
                  <a href="#whats-new" className="hover:text-[#5eead4]">
                    3-Stage Multi-Filtration System
                  </a>
                </li>
                <li>
                  <a href="#whats-new" className="hover:text-[#5eead4]">
                    Puretica AIR 4-Pack Cartridges
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[18px] font-semibold">Customer Care</h2>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/85">
                <li>
                  <a href="#aicares" className="hover:text-[#5eead4]">
                    FREE Klang Valley Installation
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#5eead4]">
                    FREE Home Water Check
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#5eead4]">
                    1-Year Warranty (Waranti 1 Tahun)
                  </a>
                </li>
                <li>
                  <a href="#why-choose" className="hover:text-[#5eead4]">
                    Why Choose Puretica
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[18px] font-semibold">Contact Puretica</h2>
              <ul className="mt-4 space-y-3 text-[13.5px] text-white/85">
                <li className="flex items-start gap-2 text-white/80">
                  <MapPin className="w-4 h-4 text-[#5eead4] shrink-0 mt-0.5" />
                  <span>Klang Valley, Malaysia (Pemasangan PERCUMA)</span>
                </li>
                <li>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#ffd644] hover:text-[#5eead4]"
                  >
                    WhatsApp: {BRAND.phoneFull}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${BRAND.email}`} className="hover:text-[#5eead4] break-all">
                    {BRAND.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 px-6 text-center text-[12.5px] text-white/75 lg:ml-[331px]">
          Copyright ⓒ {new Date().getFullYear()} {BRAND.fullName} ({BRAND.productLine}) | All rights
          reserved.
        </div>
      </footer>

      {/* =========================================================
          FLOATING RIGHT ACTION BUTTONS (WhatsApp, Call, Scroll-Up)
      ========================================================= */}
      <div className="fixed right-3.5 bottom-6 z-40 flex flex-col items-center gap-3">
        <a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Puretica 016-326 9989"
          className="w-11 h-11 rounded-full bg-[#25d366] text-white shadow-lg flex items-center justify-center hover:scale-105 transition"
        >
          <MessageCircle className="w-5 h-5 fill-white/20" />
        </a>
        <a
          href={BRAND.phoneTel}
          aria-label="Call Puretica 016-326 9989"
          className="w-11 h-11 rounded-full bg-[#00b4d8] text-white shadow-lg flex items-center justify-center hover:scale-105 transition"
        >
          <Phone className="w-5 h-5 fill-white" />
        </a>
        <a
          href="#top"
          aria-label="Back to top"
          className="w-10 h-10 rounded-full bg-[#535878] text-white shadow-md flex items-center justify-center hover:bg-[#1c1d4e] transition"
        >
          <ChevronUp className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
