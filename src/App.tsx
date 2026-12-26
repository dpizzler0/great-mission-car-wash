import { useState } from 'react';
import {
  AlertTriangle,
  CarFront,
  Check,
  Clock,
  Coins,
  Copy,
  CreditCard,
  Droplets,
  ExternalLink,
  Gauge,
  MapPin,
  MessageSquareQuote,
  Navigation,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  Truck,
  Wind,
} from 'lucide-react';
import { BUSINESS, REVIEWS, STATION_CARDS } from './data/business';
import { BrandMark } from './components/BrandMark';
import { StatusBar } from './components/StatusBar';
import { Header } from './components/Header';
import { WashBayDial } from './components/WashBayDial';
import { PhotoGallery } from './components/PhotoGallery';
import { FaqSection } from './components/FaqSection';
import { MobileActionBar } from './components/MobileActionBar';

const ACCENT_STYLES = {
  mission: {
    bar: 'bg-mission-800',
    badge: 'bg-mission-100 text-mission-800',
    price: 'text-mission-900',
  },
  hydro: {
    bar: 'bg-hydro-600',
    badge: 'bg-hydro-100 text-hydro-700',
    price: 'text-hydro-700',
  },
  sun: {
    bar: 'bg-sun-500',
    badge: 'bg-sun-100 text-amber-800',
    price: 'text-amber-800',
  },
  brick: {
    bar: 'bg-brick-600',
    badge: 'bg-brick-50 text-brick-600 ring-1 ring-inset ring-brick-600/20',
    price: 'text-brick-600',
  },
} as const;

const AMENITY_HIGHLIGHTS = [
  {
    icon: Clock,
    title: 'Open 24 Hours Daily',
    desc: 'Pull in early before work or late after a highway drive—open Monday through Sunday.',
    tone: 'bg-mission-100 text-mission-800',
  },
  {
    icon: Truck,
    title: 'Raised Truck & RV Catwalk',
    desc: 'Elevated concrete bay with stainless handrail makes washing tall roofs straightforward.',
    tone: 'bg-sun-100 text-amber-800',
  },
  {
    icon: Droplets,
    title: 'Rainbow Triple Foam',
    desc: 'High-pressure soap, foaming brush, wax, and low-mineral spot-free final rinse.',
    tone: 'bg-hydro-100 text-hydro-700',
  },
  {
    icon: CarFront,
    title: 'ULTRA 5-in-1 Vacuums',
    desc: 'Vacuum, turbo vacuum, shampoo/spot remover, and 3 car fragrance selections.',
    tone: 'bg-emerald-100 text-emerald-800',
  },
  {
    icon: CreditCard,
    title: 'Cash, Coins & Cards',
    desc: 'Bill changers dispense quarters; credit, debit, and tap-to-pay terminals at wash bays.',
    tone: 'bg-sky-100 text-sky-800',
  },
  {
    icon: Wind,
    title: 'Hot Air Dryer & Mat Clamps',
    desc: 'Hot air dryer for motorcycles and floor mats, plus four wall-mounted mat clamps.',
    tone: 'bg-amber-100 text-amber-800',
  },
  {
    icon: Gauge,
    title: 'Tire Air Hose & Vending',
    desc: 'On-site tire air hose with gauge and AMTEC supply vending machine for towels and care.',
    tone: 'bg-teal-100 text-teal-800',
  },
  {
    icon: Snowflake,
    title: 'Kooler ICE Bagged Ice',
    desc: 'Grab 10 lb or 2×10 lb bagged ice right next to the catwalk bay (ice only).',
    tone: 'bg-cyan-100 text-cyan-800',
  },
];

function StarRow({ rating, size = 'h-4 w-4' }: { rating: number; size?: string }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${size} ${
            n <= Math.round(rating)
              ? 'fill-sun-400 text-sun-500'
              : 'fill-mission-100 text-mission-800/20'
          }`}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('textarea');
      input.value = BUSINESS.fullAddress;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6FAF8] text-[#0B201B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-mission-950 focus:px-4 focus:py-2 focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <StatusBar />
      <Header />

      <main id="main-content" className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden hero-grid-pattern pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div
            className="absolute -top-28 -right-24 h-80 w-80 rounded-full bg-hydro-500/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-mission-700/12 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-mission-800 border border-mission-800/15 shadow-xs">
                  <span className="h-2 w-2 rounded-full bg-brick-500" />
                  Ontario, CA · Est. {BUSINESS.established} · W. Mission Blvd
                </div>

                <h1 className="mt-5 font-display text-[40px] sm:text-[54px] lg:text-[60px] font-extrabold tracking-[-0.03em] text-mission-950 leading-[1.03]">
                  Wash on your schedule.{' '}
                  <span className="text-mission-700">Shine</span> on Mission Blvd.
                </h1>

                <p className="mt-5 text-[16.5px] sm:text-[18px] text-mission-950/75 leading-relaxed max-w-xl">
                  Spacious <strong className="text-mission-950">24-hour self-service wash bays</strong>{' '}
                  built for sedans, lifted trucks, vans, and RVs—complete with rainbow triple foam,
                  a raised catwalk bay, vacuum islands, bill changers, and bagged ice.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-mission-800 px-6 py-3.5 text-[15.5px] font-bold text-white shadow-md hover:bg-mission-700 active:scale-[0.98] transition"
                  >
                    <Navigation className="h-4.5 w-4.5 text-sun-400" />
                    Get Directions
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-[15.5px] font-bold text-mission-950 border border-mission-800/20 shadow-xs hover:bg-mission-50 active:scale-[0.98] transition"
                  >
                    <Phone className="h-4.5 w-4.5 text-hydro-600" />
                    <span className="font-mono tabular-nums">{BUSINESS.phoneDisplay}</span>
                  </a>
                </div>

                {/* Live Ratings Bar */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={BUSINESS.googleShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-2xl bg-white px-4 py-2.5 border border-mission-800/12 shadow-xs hover:border-hydro-500/50 transition"
                  >
                    <span className="font-display font-extrabold text-[18px] text-mission-950 tabular-nums">
                      {BUSINESS.ratings.google.score}
                    </span>
                    <div className="flex flex-col leading-tight">
                      <StarRow rating={4} size="h-3.5 w-3.5" />
                      <span className="text-[11.5px] font-semibold text-mission-950/65">
                        {BUSINESS.ratings.google.count} Google reviews
                      </span>
                    </div>
                  </a>

                  <a
                    href={BUSINESS.yelpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-2xl bg-white px-4 py-2.5 border border-mission-800/12 shadow-xs hover:border-brick-500/40 transition"
                  >
                    <span className="font-display font-extrabold text-[18px] text-mission-950 tabular-nums">
                      {BUSINESS.ratings.yelp.score}
                    </span>
                    <div className="flex flex-col leading-tight">
                      <StarRow rating={3} size="h-3.5 w-3.5" />
                      <span className="text-[11.5px] font-semibold text-mission-950/65">
                        {BUSINESS.ratings.yelp.count} Yelp reviews
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Right Hero Photo Collage */}
              <div className="lg:col-span-6 space-y-3.5">
                <div className="relative rounded-[28px] overflow-hidden border-[3px] border-white shadow-[0_28px_60px_-24px_rgba(7,44,35,0.4)] bg-mission-950">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src="./assets/exterior-wide.jpg"
                      alt="Sunny exterior view of Great Mission Car Wash at 5511 W Mission Blvd in Ontario, CA with open bays, palm trees, and vacuum islands."
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-mission-950/92 px-3.5 py-1.5 text-white text-[12px] font-bold shadow-lg border border-white/15 backdrop-blur-xs">
                    <Sparkles className="h-3.5 w-3.5 text-sun-400" />
                    $5 / 12-min bonus posted in bay
                  </div>
                  <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-sun-400 px-3 py-1 text-[11.5px] font-extrabold text-mission-950 shadow-md">
                    <Truck className="h-3.5 w-3.5" />
                    Catwalk Bay On-Site
                  </div>
                </div>

                {/* Below-image balanced caption + Rainbow Triple Foam card (zero overlap at all widths) */}
                <div className="grid sm:grid-cols-12 gap-3 items-stretch">
                  <div className="sm:col-span-6 flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-sm border border-mission-800/12">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                      <img
                        src="./assets/rainbow-foam.jpg"
                        alt="Rainbow triple foam spraying onto a sedan in the wash bay."
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 pr-1">
                      <div className="h-1.5 w-14 rounded-full rainbow-stripe mb-1.5" />
                      <p className="font-display font-bold text-[13.5px] text-mission-950 leading-tight">
                        Rainbow Triple Foam
                      </p>
                      <p className="text-[11px] text-mission-950/60 mt-0.5 truncate">
                        Photo: Florine T. · Yelp
                      </p>
                    </div>
                  </div>

                  <div className="sm:col-span-6 flex flex-col justify-center rounded-2xl bg-white/90 px-4 py-3 border border-mission-800/10 shadow-xs">
                    <p className="font-display font-bold text-[13.5px] text-mission-950 leading-snug">
                      {BUSINESS.addressLine1}, Ontario
                    </p>
                    <p className="text-[11.5px] text-mission-950/62 mt-0.5">
                      Exterior photo: Yuanyuan T. via Yelp
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK HIGHLIGHTS RIBBON */}
        <section aria-label="Facility highlights" className="bg-mission-800 text-white border-y border-mission-950/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-sun-400">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-bold text-[15px] leading-tight">Open 24 / 7</p>
                <p className="text-[12.5px] text-white/75">Every day, day or night</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-sky-300">
                <Truck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-bold text-[15px] leading-tight">Truck &amp; RV Bay</p>
                <p className="text-[12.5px] text-white/75">Raised catwalk platform</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-pink-300">
                <Droplets className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-bold text-[15px] leading-tight">Rainbow Foam</p>
                <p className="text-[12.5px] text-white/75">Plus wax &amp; spot-free rinse</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-emerald-300">
                <Coins className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-bold text-[15px] leading-tight">Cash &amp; Cards</p>
                <p className="text-[12.5px] text-white/75">Quarters, bills &amp; tap pay</p>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE WASH BAY DIAL */}
        <WashBayDial />

        {/* RATES & ON-SITE STATIONS */}
        <section id="rates" className="scroll-mt-24 py-16 sm:py-24 bg-[#F6FAF8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mission-100 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-mission-800">
                  <Coins className="h-3.5 w-3.5" />
                  Posted Rates &amp; Stations
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-mission-950 leading-[1.08]">
                  Pay only for the time &amp; tools you use
                </h2>
                <p className="mt-3 text-[16px] text-mission-950/70">
                  No membership or tunnel commitment. Drive straight into an open bay, pull up to
                  a vacuum island, or grab bagged ice on your way out.
                </p>
              </div>
              <p className="text-[13px] text-mission-950/60 max-w-sm lg:text-right">
                Prices below reflect posted on-site machine labels; confirm current rates on the
                bay meter before starting.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {STATION_CARDS.map((card) => {
                const style = ACCENT_STYLES[card.accent];
                return (
                  <article
                    key={card.id}
                    className="rounded-3xl bg-white border border-mission-800/12 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                  >
                    <div className={`h-2 w-full ${style.bar}`} />
                    <div className="p-6 sm:p-7 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.1em] ${style.badge}`}
                          >
                            {card.badge}
                          </span>
                          <h3 className="mt-3 font-display text-2xl font-extrabold text-mission-950">
                            {card.title}
                          </h3>
                          <p className="mt-1.5 text-[14.5px] text-mission-950/68 leading-relaxed">
                            {card.subtitle}
                          </p>
                        </div>
                      </div>

                      <dl className="mt-6 divide-y divide-mission-800/10 border-t border-mission-800/10 flex-1">
                        {card.items.map((item) => (
                          <div
                            key={item.label}
                            className="py-3.5 flex items-baseline justify-between gap-4"
                          >
                            <div className="min-w-0">
                              <dt className="text-[14.5px] font-semibold text-mission-950">
                                {item.label}
                              </dt>
                              {item.note && (
                                <dd className="text-[12.5px] text-mission-950/58 mt-0.5">
                                  {item.note}
                                </dd>
                              )}
                            </div>
                            <span
                              className={`font-mono text-[14px] sm:text-[15px] font-semibold tabular-nums whitespace-nowrap ${style.price}`}
                            >
                              {item.price}
                            </span>
                          </div>
                        ))}
                      </dl>

                      <p className="mt-5 rounded-xl bg-mission-50 px-3.5 py-2.5 text-[12.5px] text-mission-950/75 border border-mission-800/8">
                        {card.footnote}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Practical payment callout */}
            <div className="mt-8 rounded-3xl bg-amber-50 border border-amber-300/60 p-5 sm:p-6 flex flex-col sm:flex-row gap-4 items-start">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sun-400 text-mission-950">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display font-bold text-[17px] text-amber-950">
                  Quick tips before you tap or insert cash
                </h3>
                <ul className="mt-2 grid sm:grid-cols-2 gap-x-8 gap-y-1.5 text-[14px] text-amber-950/85 list-disc pl-5">
                  <li>
                    Bring a few <strong>$1 and $5 bills</strong> as backup in case a bill changer
                    runs low on quarters.
                  </li>
                  <li>
                    Check the <strong>card/tap screen prompt</strong> before paying—readers may
                    display a temporary pre-authorization hold (up to $20 reported).
                  </li>
                  <li>
                    Bay bill acceptors do <strong>not dispense change</strong>; use the changers on
                    the front of the building first.
                  </li>
                  <li>
                    Press <strong>Stop</strong> when finished and pack a microfiber towel to wipe
                    rear glass dry promptly.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* AMENITIES & GOOD TO KNOW */}
        <section
          id="amenities"
          className="scroll-mt-24 py-16 sm:py-24 bg-white border-y border-mission-800/10"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-hydro-50 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-hydro-700 ring-1 ring-inset ring-hydro-600/20">
                <ShieldCheck className="h-3.5 w-3.5" />
                On-Site Setup
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-mission-950">
                Built for quick refreshes &amp; big rigs
              </h2>
              <p className="mt-2.5 text-[16px] text-mission-950/70">
                Everything you need on one open lot—plus straightforward heads-ups so there are no
                surprises when you roll up.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AMENITY_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-mission-800/10 bg-[#FAFDFB] p-5 hover:border-mission-800/25 transition"
                  >
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${item.tone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3.5 font-display font-bold text-[17px] text-mission-950">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-mission-950/68 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Dual visual spotlight */}
            <div className="mt-10 grid lg:grid-cols-2 gap-6">
              <figure className="overflow-hidden rounded-3xl border border-mission-800/12 bg-[#FAFDFB] flex flex-col">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src="./assets/rv-catwalk-bay.jpg"
                    alt="Raised truck and RV catwalk bay with handrail and four red floor mat holders."
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-display font-extrabold text-[20px] text-mission-950">
                      Dedicated Truck &amp; RV Catwalk Bay
                    </h3>
                    <p className="mt-1 text-[14.5px] text-mission-950/72 leading-relaxed">
                      Step onto the raised concrete platform with stainless handrail to clean SUV
                      roof racks, lifted trucks, work vans, and RV tops—plus 4 built-in clamps for
                      floor mats.
                    </p>
                  </div>
                  <p className="text-[12px] text-mission-950/50">
                    Photo: Great Mission Car Wash via Yelp
                  </p>
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-3xl border border-mission-800/12 bg-[#FAFDFB] flex flex-col">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src="./assets/vending-change.jpg"
                    alt="AMTEC vending machine flanked by coin and bill changers dispensing quarters."
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-display font-extrabold text-[20px] text-mission-950">
                      Vending &amp; Bill Changers
                    </h3>
                    <p className="mt-1 text-[14.5px] text-mission-950/72 leading-relaxed">
                      Located at the front archway right beside the vacuum lane. Exchange $1, $5,
                      $10, or $20 bills into quarters or pick up car-care essentials from AMTEC
                      vending.
                    </p>
                  </div>
                  <p className="text-[12px] text-mission-950/50">
                    Photo: Great Mission Car Wash via Yelp
                  </p>
                </figcaption>
              </figure>
            </div>

            {/* Good to know strip */}
            <div className="mt-6 rounded-2xl bg-mission-950 text-white px-5 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="font-display font-bold text-[15.5px] text-sun-400 shrink-0">
                Good to know before arriving
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-white/85">
                <span>• Self-service open bays only (no tunnel or detail shop)</span>
                <span>• No public restroom on-site</span>
                <span>• No heavy mud dumping or engine degreasing</span>
                <span>• Bagged ice only (no water refill)</span>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="scroll-mt-24 py-16 sm:py-24 bg-[#F6FAF8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-100 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-amber-800">
                  <MessageSquareQuote className="h-3.5 w-3.5" />
                  Customer Voices
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-mission-950">
                  What Ontario drivers say
                </h2>
                <p className="mt-2.5 text-[16px] text-mission-950/70">
                  Real feedback pulled directly from Google and Yelp—both what regulars love and
                  helpful tips for a smooth wash.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={BUSINESS.googleShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 border border-mission-800/12 hover:border-hydro-500/50 transition"
                >
                  <div>
                    <p className="font-display font-extrabold text-[22px] leading-none text-mission-950 tabular-nums">
                      {BUSINESS.ratings.google.score}
                      <span className="text-[13px] font-semibold text-mission-950/50"> / 5</span>
                    </p>
                    <p className="text-[11.5px] font-semibold text-mission-950/65 mt-1">
                      Google · {BUSINESS.ratings.google.count} reviews
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-mission-950/40" />
                </a>

                <a
                  href={BUSINESS.yelpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 border border-mission-800/12 hover:border-brick-500/40 transition"
                >
                  <div>
                    <p className="font-display font-extrabold text-[22px] leading-none text-mission-950 tabular-nums">
                      {BUSINESS.ratings.yelp.score}
                      <span className="text-[13px] font-semibold text-mission-950/50"> / 5</span>
                    </p>
                    <p className="text-[11.5px] font-semibold text-mission-950/65 mt-1">
                      Yelp · {BUSINESS.ratings.yelp.count} reviews
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-mission-950/40" />
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="rounded-3xl bg-white border border-mission-800/12 p-6 sm:p-7 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <StarRow rating={review.rating} />
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] ${
                          review.source === 'Google'
                            ? 'bg-hydro-50 text-hydro-700'
                            : 'bg-brick-50 text-brick-600'
                        }`}
                      >
                        {review.source}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-display font-bold text-[18px] text-mission-950">
                      “{review.highlight}”
                    </h3>
                    <blockquote className="mt-2.5 text-[15px] text-mission-950/78 leading-relaxed">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <footer className="mt-5 pt-4 border-t border-mission-800/8 flex items-center justify-between text-[13px]">
                    <span className="font-bold text-mission-950">{review.author}</span>
                    <span className="text-mission-950/55">{review.date}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PHOTO GALLERY */}
        <PhotoGallery />

        {/* FAQ */}
        <FaqSection />

        {/* VISIT / DIRECTIONS */}
        <section
          id="visit"
          className="scroll-mt-24 py-16 sm:py-24 bg-[#F6FAF8] border-t border-mission-800/10"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 rounded-3xl bg-white border border-mission-800/12 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mission-100 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-mission-800">
                    <MapPin className="h-3.5 w-3.5" />
                    Visit Us
                  </span>
                  <h2 className="mt-3 font-display text-3xl sm:text-[36px] font-extrabold tracking-tight text-mission-950 leading-tight">
                    Find us on W. Mission Blvd
                  </h2>
                  <p className="mt-3 text-[15.5px] text-mission-950/70 leading-relaxed">
                    Easy pull-in lot right along West Mission Boulevard in Ontario, CA—open around
                    the clock every day of the week.
                  </p>

                  <dl className="mt-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mission-50 text-mission-800 border border-mission-800/10">
                        <MapPin className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <dt className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-mission-950/50">
                          Address
                        </dt>
                        <dd className="text-[15.5px] font-bold text-mission-950">
                          {BUSINESS.addressLine1}
                          <br />
                          {BUSINESS.addressLine2}
                        </dd>
                        <dd className="text-[12.5px] font-mono text-mission-950/55 mt-0.5">
                          Plus Code: {BUSINESS.plusCode}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mission-50 text-mission-800 border border-mission-800/10">
                        <Phone className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <dt className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-mission-950/50">
                          Phone
                        </dt>
                        <dd>
                          <a
                            href={BUSINESS.phoneHref}
                            className="font-mono text-[16px] font-semibold text-mission-800 hover:text-hydro-700 tabular-nums"
                          >
                            {BUSINESS.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mission-50 text-mission-800 border border-mission-800/10">
                        <Clock className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <dt className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-mission-950/50">
                          Hours
                        </dt>
                        <dd className="text-[15.5px] font-bold text-mission-950">
                          Mon–Sun: Open 24 Hours
                        </dd>
                        <dd className="text-[12.5px] text-mission-950/60 mt-0.5">
                          {BUSINESS.holidayNote}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-mission-800 px-4 py-3 text-[14.5px] font-bold text-white hover:bg-mission-700 transition"
                  >
                    <Navigation className="h-4 w-4 text-sun-400" />
                    Directions
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-mission-800/20 bg-white px-4 py-3 text-[14.5px] font-bold text-mission-950 hover:bg-mission-50 transition"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" />
                        Address Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-mission-800" />
                        Copy Address
                      </>
                    )}
                  </button>
                  <a
                    href={BUSINESS.googleShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-hydro-50 px-4 py-2.5 text-[13.5px] font-bold text-hydro-700 hover:bg-hydro-100 transition"
                  >
                    Google Listing
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={BUSINESS.yelpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brick-50 px-4 py-2.5 text-[13.5px] font-bold text-brick-600 hover:bg-red-100 transition"
                  >
                    Yelp Page
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 overflow-hidden rounded-3xl border border-mission-800/12 bg-white shadow-sm flex flex-col">
                <iframe
                  title="Map showing Great Mission Car Wash at 5511 W Mission Blvd, Ontario, CA 91762"
                  src={BUSINESS.mapsEmbedUrl}
                  className="w-full flex-1 min-h-[340px] sm:min-h-[420px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-t border-mission-800/10 bg-[#FAFDFB] text-[12.5px] text-mission-950/65">
                  <span>
                    5511 W Mission Blvd · Map data ©{' '}
                    <a
                      href="https://www.openstreetmap.org/copyright"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-mission-800/30 hover:text-mission-900"
                    >
                      OpenStreetMap
                    </a>
                  </span>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-hydro-700 hover:text-hydro-600"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-mission-950 text-white pt-12 pb-28 md:pb-12 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            <div className="sm:col-span-2">
              <div className="inline-flex items-center gap-2.5">
                <BrandMark className="h-9 w-9" />
                <div>
                  <p className="font-display font-extrabold text-[18px] text-white leading-none">
                    Great Mission Car Wash
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sun-400 mt-1">
                    Ontario, CA · Established {BUSINESS.established}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-[14px] text-white/72 leading-relaxed">
                24-hour self-service wash bays, raised truck &amp; RV catwalk, rainbow triple foam,
                vacuum stations, bill changers, and bagged ice at 5511 W Mission Blvd.
              </p>
            </div>

            <div>
              <h3 className="font-display font-bold text-[14px] uppercase tracking-[0.12em] text-white/60">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-[14px] text-white/85">
                <li>
                  <a href="#wash-guide" className="hover:text-sun-400 transition-colors">
                    Interactive Bay Guide
                  </a>
                </li>
                <li>
                  <a href="#rates" className="hover:text-sun-400 transition-colors">
                    Rates &amp; Stations
                  </a>
                </li>
                <li>
                  <a href="#amenities" className="hover:text-sun-400 transition-colors">
                    Amenities
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-sun-400 transition-colors">
                    Customer Reviews
                  </a>
                </li>
                <li>
                  <a href="#photos" className="hover:text-sun-400 transition-colors">
                    On-Site Photos
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-sun-400 transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-[14px] uppercase tracking-[0.12em] text-white/60">
                Contact &amp; Listings
              </h3>
              <ul className="mt-3 space-y-2 text-[14px] text-white/85">
                <li>{BUSINESS.addressLine1}</li>
                <li>{BUSINESS.addressLine2}</li>
                <li>
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-mono text-sun-400 hover:text-sun-100 tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li className="pt-1">
                  <a
                    href={BUSINESS.googleShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-sun-400 transition-colors"
                  >
                    Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS.yelpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-sun-400 transition-colors"
                  >
                    Yelp Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-white/55">
            <p>© 2026 Great Mission Car Wash · 5511 W Mission Blvd, Ontario, CA 91762</p>
            <p>Photos attributed to Yuanyuan T., Florine T., and Great Mission Car Wash via Yelp.</p>
          </div>
        </div>
      </footer>

      <MobileActionBar />
    </div>
  );
}
