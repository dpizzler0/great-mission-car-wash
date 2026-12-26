import { useState } from 'react';
import {
  AlertTriangle,
  CarFront,
  Check,
  Clock,
  Copy,
  CreditCard,
  Droplets,
  ExternalLink,
  Gauge,
  MapPin,
  Navigation,
  Phone,
  Snowflake,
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

const TICKET_THEMES = {
  mission: {
    head: 'bg-forest text-[#FFF7EB]',
    tag: 'text-[#FDE68A]',
    price: 'text-forest',
    sub: 'IDX Big Time',
  },
  hydro: {
    head: 'bg-brick text-[#FFF7EB]',
    tag: 'text-[#FDE68A]',
    price: 'text-brick',
    sub: 'ULTRA 5-in-1',
  },
  sun: {
    head: 'bg-mustard text-ink',
    tag: 'text-ink/80',
    price: 'text-forest',
    sub: 'Tall Vehicles',
  },
  brick: {
    head: 'bg-ink text-cream',
    tag: 'text-mustard',
    price: 'text-brick',
    sub: 'Convenience',
  },
} as const;

const AMENITY_HIGHLIGHTS = [
  {
    icon: Clock,
    title: 'Open 24 Hours Daily',
    desc: 'Pull in early before work or late after a highway drive—open Monday through Sunday.',
    badge: 'bg-forest text-paper',
  },
  {
    icon: Truck,
    title: 'Raised Truck & RV Catwalk',
    desc: 'Elevated concrete bay with stainless handrail makes washing tall roofs straightforward.',
    badge: 'bg-mustard text-ink',
  },
  {
    icon: Droplets,
    title: 'Rainbow Triple Foam',
    desc: 'High-pressure soap, foaming brush, wax, and low-mineral spot-free final rinse.',
    badge: 'bg-brick text-paper',
  },
  {
    icon: CarFront,
    title: 'ULTRA 5-in-1 Vacuums',
    desc: 'Vacuum, turbo vacuum, shampoo/spot remover, and 3 car fragrance selections.',
    badge: 'bg-ink text-cream',
  },
  {
    icon: CreditCard,
    title: 'Cash, Coins & Cards',
    desc: 'Bill changers dispense quarters; credit, debit, and tap-to-pay terminals at wash bays.',
    badge: 'bg-forest text-paper',
  },
  {
    icon: Wind,
    title: 'Hot Air Dryer & Mat Clamps',
    desc: 'Hot air dryer for motorcycles and floor mats, plus four wall-mounted mat clamps.',
    badge: 'bg-mustard text-ink',
  },
  {
    icon: Gauge,
    title: 'Tire Air Hose & Vending',
    desc: 'On-site tire air hose with gauge and AMTEC supply vending machine for towels and care.',
    badge: 'bg-brick text-paper',
  },
  {
    icon: Snowflake,
    title: 'Kooler ICE Bagged Ice',
    desc: 'Grab 10 lb or 2×10 lb bagged ice right next to the catwalk bay (ice only).',
    badge: 'bg-ink text-cream',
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
              ? 'fill-mustard text-ink'
              : 'fill-sand text-ink/25'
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
    <div id="top" className="min-h-screen flex flex-col bg-cream text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:border-2 focus:border-ink focus:bg-mustard focus:px-4 focus:py-2 focus:text-ink focus:text-sm focus:font-bold"
      >
        Skip to main content
      </a>

      <StatusBar />
      <Header />

      <main id="main-content" className="flex-1">
        {/* CONCEPT B ARCHED POSTER HERO */}
        <section className="stucco-dots pt-11 pb-14 sm:pt-14 sm:pb-20 border-b-2 border-ink">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block rounded-full border-[1.5px] border-ink bg-mustard px-4 py-1.5 text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.14em] text-ink">
                Ontario’s Self-Serve Classic · Est. {BUSINESS.established}
              </span>

              <h1 className="mt-5 font-display text-[42px] sm:text-[60px] lg:text-[74px] font-extrabold tracking-[-0.03em] text-ink leading-[0.98]">
                Old-school care,{' '}
                <em className="italic text-brick">wide-open</em> 24-hour bays.
              </h1>

              <p className="mt-5 text-[16.5px] sm:text-[18.5px] text-walnut leading-relaxed max-w-2xl mx-auto">
                Roll onto West Mission Blvd for high-pressure soap, rainbow triple foam, a raised
                truck &amp; RV catwalk, bill changers, vacuum islands, and bagged ice—day or night.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3.5">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[15px] font-bold text-cream border-2 border-ink retro-shadow-mustard hover:-translate-y-0.5 transition"
                >
                  <Navigation className="h-4 w-4 text-mustard" />
                  Get Directions →
                </a>
                <a
                  href="#rates"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-6 py-3.5 text-[15px] font-bold text-ink border-2 border-ink hover:bg-butter transition"
                >
                  View Wash Tickets
                </a>
              </div>
            </div>

            {/* 3-Column Arched Centerpiece Grid */}
            <div className="mt-11 sm:mt-14 grid lg:grid-cols-12 gap-5 lg:gap-6 items-end">
              {/* Left Rating Card */}
              <div className="lg:col-span-3 rounded-2xl border-2 border-ink bg-paper p-5 retro-shadow-forest order-2 lg:order-1">
                <a
                  href={BUSINESS.googleShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="font-display font-extrabold text-[34px] leading-none text-forest tabular-nums">
                    {BUSINESS.ratings.google.score} ★
                  </div>
                  <p className="mt-2 text-[13.5px] text-walnut leading-relaxed">
                    <strong className="text-ink">{BUSINESS.ratings.google.count} Google reviews</strong>{' '}
                    &amp;{' '}
                    <span className="font-semibold text-brick">
                      {BUSINESS.ratings.yelp.score} ★ Yelp ({BUSINESS.ratings.yelp.count})
                    </span>
                    . Regulars praise the $5 / 12-min value and soapy brushes.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.08em] text-forest group-hover:text-brick">
                    Read reviews <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              </div>

              {/* Center Arched Hero Photo */}
              <figure className="lg:col-span-6 arch-frame border-2 border-ink bg-paper overflow-hidden shadow-[7px_7px_0_rgba(30,24,20,0.14)] order-1 lg:order-2">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="./assets/exterior-wide.jpg"
                    alt="Sunny exterior view of Great Mission Car Wash at 5511 W Mission Blvd in Ontario, CA with open bays, palm trees, and vacuum islands."
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="border-t-2 border-ink bg-paper px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <strong className="text-ink font-semibold">
                    {BUSINESS.addressLine1}, Ontario
                  </strong>
                  <span className="text-walnut">Photo: Yuanyuan T. · Yelp</span>
                </figcaption>
              </figure>

              {/* Right Bonus Card */}
              <div className="lg:col-span-3 rounded-2xl border-2 border-ink bg-butter p-5 retro-shadow-brick order-3">
                <div className="font-display font-extrabold text-[34px] leading-none text-forest tabular-nums">
                  $5 / 12m
                </div>
                <p className="mt-2 text-[13.5px] text-walnut leading-relaxed">
                  <strong className="text-ink">Posted bay bonus:</strong> insert $5 on the Big Time
                  meter for 12 minutes. Bring $1s &amp; $5s as backup; cards &amp; tap accepted.
                </p>
                <div className="mt-3 h-1.5 w-20 rounded-full rainbow-stripe" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* TICKET-STYLE RATES & ON-SITE STATIONS */}
        <section id="rates" className="scroll-mt-24 py-16 sm:py-24 bg-cream">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-brick">
                  On-Site Menu Board
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-[-0.025em] text-ink leading-[1.04]">
                  Honest, pay-as-you-go pricing.
                </h2>
                <p className="mt-3 text-[16px] text-walnut">
                  No membership or tunnel commitment. Drive straight into an open bay, pull up to
                  a vacuum island, or grab bagged ice on your way out.
                </p>
              </div>
              <p className="text-[13px] text-walnut max-w-sm lg:text-right">
                Rates shown match posted machine stickers and bay signage; confirm active pricing
                on the bay meter before starting.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 sm:gap-7">
              {STATION_CARDS.map((card) => {
                const theme = TICKET_THEMES[card.accent];
                return (
                  <article
                    key={card.id}
                    className="rounded-[20px] border-2 border-ink bg-paper retro-shadow-ink overflow-hidden flex flex-col"
                  >
                    <div
                      className={`px-6 py-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed ${
                        card.accent === 'sun' ? 'border-ink/40' : 'border-[#FFF7EB]/45'
                      } ${theme.head}`}
                    >
                      <h3 className="font-display font-extrabold text-[22px] sm:text-[24px] leading-tight">
                        {card.title}
                      </h3>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-[0.12em] ${theme.tag}`}
                      >
                        {card.badge}
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <p className="text-[14px] text-walnut leading-relaxed mb-4">
                        {card.subtitle}
                      </p>

                      <dl className="divide-y divide-dashed divide-ink/20 border-t border-dashed border-ink/20 flex-1">
                        {card.items.map((item) => (
                          <div
                            key={item.label}
                            className="py-3.5 flex items-baseline justify-between gap-4"
                          >
                            <div className="min-w-0">
                              <dt className="text-[15px] font-semibold text-ink">{item.label}</dt>
                              {item.note && (
                                <dd className="text-[12.5px] text-walnut mt-0.5">{item.note}</dd>
                              )}
                            </div>
                            <span
                              className={`font-display font-extrabold text-[18px] sm:text-[20px] tabular-nums whitespace-nowrap ${theme.price}`}
                            >
                              {item.price}
                            </span>
                          </div>
                        ))}
                      </dl>

                      <p className="mt-5 rounded-xl bg-cream border border-ink/20 px-4 py-2.5 text-[12.5px] text-walnut">
                        {card.footnote}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Warm payment callout */}
            <div className="mt-9 rounded-[20px] border-2 border-ink bg-butter p-5 sm:p-6 retro-shadow-forest flex flex-col sm:flex-row gap-4 items-start">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-mustard text-ink">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display font-extrabold text-[19px] text-ink">
                  Quick tips before you tap or insert cash
                </h3>
                <ul className="mt-2 grid sm:grid-cols-2 gap-x-8 gap-y-1.5 text-[14px] text-ink/85 list-disc pl-5">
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

        {/* INTERACTIVE 8-STEP BAY STICKER GUIDE */}
        <WashBayDial />

        {/* AMENITIES & GOOD TO KNOW */}
        <section
          id="amenities"
          className="scroll-mt-24 py-16 sm:py-24 bg-cream border-b-2 border-ink"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-brick">
                On-Site Setup
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.025em] text-ink leading-[1.05]">
                Built for quick refreshes &amp; big rigs.
              </h2>
              <p className="mt-2.5 text-[16px] text-walnut">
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
                    className="rounded-2xl border-2 border-ink bg-paper p-5 retro-shadow-sm"
                  >
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink ${item.badge}`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="mt-3.5 font-display font-bold text-[18px] text-ink leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-walnut leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 grid lg:grid-cols-2 gap-6">
              <figure className="overflow-hidden rounded-[20px] border-2 border-ink bg-paper retro-shadow-forest flex flex-col">
                <div className="aspect-[16/9] overflow-hidden border-b-2 border-ink">
                  <img
                    src="./assets/rv-catwalk-bay.jpg"
                    alt="Raised truck and RV catwalk bay with handrail and four red floor mat holders."
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-display font-extrabold text-[22px] text-ink">
                      Dedicated Truck &amp; RV Catwalk Bay
                    </h3>
                    <p className="mt-1.5 text-[14.5px] text-walnut leading-relaxed">
                      Step onto the raised concrete platform with stainless handrail to clean SUV
                      roof racks, lifted trucks, work vans, and RV tops—plus 4 built-in clamps for
                      floor mats.
                    </p>
                  </div>
                  <p className="text-[12px] text-walnut/80">
                    Photo: Great Mission Car Wash via Yelp
                  </p>
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-[20px] border-2 border-ink bg-paper retro-shadow-brick flex flex-col">
                <div className="aspect-[16/9] overflow-hidden border-b-2 border-ink">
                  <img
                    src="./assets/vending-change.jpg"
                    alt="AMTEC vending machine flanked by coin and bill changers dispensing quarters."
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-display font-extrabold text-[22px] text-ink">
                      Vending &amp; Bill Changers
                    </h3>
                    <p className="mt-1.5 text-[14.5px] text-walnut leading-relaxed">
                      Located at the front archway right beside the vacuum lane. Exchange $1, $5,
                      $10, or $20 bills into quarters or pick up car-care essentials from AMTEC
                      vending.
                    </p>
                  </div>
                  <p className="text-[12px] text-walnut/80">
                    Photo: Great Mission Car Wash via Yelp
                  </p>
                </figcaption>
              </figure>
            </div>

            {/* Good to know bar */}
            <div className="mt-8 rounded-2xl border-2 border-ink bg-forest text-[#FFF7EB] px-5 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <p className="font-display font-bold text-[17px] text-[#FDE68A] shrink-0">
                Good to know before arriving
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-[13.5px] text-[#FFF7EB]/90">
                <span>• Self-service open bays only (no tunnel or detail shop)</span>
                <span>• No public restroom on-site</span>
                <span>• No heavy mud dumping or engine degreasing</span>
                <span>• Bagged ice only (no water refill)</span>
              </div>
            </div>
          </div>
        </section>

        {/* EDITORIAL PULL-QUOTE REVIEWS */}
        <section id="reviews" className="scroll-mt-24 py-16 sm:py-24 bg-paper">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-brick">
                  Customer Voices
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.025em] text-ink leading-[1.05]">
                  What Ontario drivers say.
                </h2>
                <p className="mt-2.5 text-[16px] text-walnut">
                  Real feedback from Google and Yelp—both what regulars love and helpful tips for a
                  smooth visit.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={BUSINESS.googleShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl border-2 border-ink bg-cream px-4 py-3 retro-shadow-sm hover:bg-butter transition"
                >
                  <div>
                    <p className="font-display font-extrabold text-[22px] leading-none text-forest tabular-nums">
                      {BUSINESS.ratings.google.score}
                      <span className="text-[13px] font-semibold text-walnut"> / 5</span>
                    </p>
                    <p className="text-[11.5px] font-semibold text-walnut mt-1">
                      Google · {BUSINESS.ratings.google.count} reviews
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-ink/50" />
                </a>

                <a
                  href={BUSINESS.yelpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl border-2 border-ink bg-cream px-4 py-3 retro-shadow-sm hover:bg-butter transition"
                >
                  <div>
                    <p className="font-display font-extrabold text-[22px] leading-none text-brick tabular-nums">
                      {BUSINESS.ratings.yelp.score}
                      <span className="text-[13px] font-semibold text-walnut"> / 5</span>
                    </p>
                    <p className="text-[11.5px] font-semibold text-walnut mt-1">
                      Yelp · {BUSINESS.ratings.yelp.count} reviews
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-ink/50" />
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {REVIEWS.map((review, idx) => (
                <article
                  key={review.id}
                  className={`border-x border-b border-ink/20 bg-cream p-6 sm:p-7 flex flex-col justify-between border-t-4 ${
                    idx % 2 === 0 ? 'border-t-brick' : 'border-t-forest'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <StarRow rating={review.rating} />
                      <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-walnut">
                        {review.source}
                      </span>
                    </div>
                    <blockquote className="mt-4 font-display italic text-[19px] sm:text-[21px] text-ink leading-[1.42]">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <footer className="mt-5 pt-4 border-t border-dashed border-ink/20 flex items-center justify-between text-[13px]">
                    <span className="font-bold text-forest">— {review.author}</span>
                    <span className="text-walnut">{review.date}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* POLAROID PHOTO GALLERY */}
        <PhotoGallery />

        {/* FAQ */}
        <FaqSection />

        {/* VISIT & DIRECTIONS */}
        <section
          id="visit"
          className="scroll-mt-24 py-16 sm:py-24 bg-cream border-t-2 border-ink"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-7 items-stretch">
              <div className="lg:col-span-5 rounded-[20px] border-2 border-ink bg-paper p-6 sm:p-8 retro-shadow-ink flex flex-col justify-between">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-brick">
                    <MapPin className="h-3.5 w-3.5" />
                    Visit Us
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-[38px] font-extrabold tracking-[-0.025em] text-ink leading-tight">
                    Find us on W. Mission Blvd
                  </h2>
                  <p className="mt-3 text-[15.5px] text-walnut leading-relaxed">
                    Easy pull-in lot right along West Mission Boulevard in Ontario, CA—open around
                    the clock every day of the week.
                  </p>

                  <dl className="mt-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-butter text-ink">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-walnut">
                          Address
                        </dt>
                        <dd className="text-[15.5px] font-bold text-ink">
                          {BUSINESS.addressLine1}
                          <br />
                          {BUSINESS.addressLine2}
                        </dd>
                        <dd className="text-[12px] font-mono text-walnut mt-0.5">
                          Plus Code: {BUSINESS.plusCode}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-forest text-mustard">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-walnut">
                          Phone
                        </dt>
                        <dd>
                          <a
                            href={BUSINESS.phoneHref}
                            className="font-mono text-[16px] font-medium text-forest hover:text-brick tabular-nums"
                          >
                            {BUSINESS.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-brick text-[#FFF7EB]">
                        <Clock className="h-4 w-4" />
                      </span>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-walnut">
                          Hours
                        </dt>
                        <dd className="text-[15.5px] font-bold text-ink">
                          Mon–Sun: Open 24 Hours
                        </dd>
                        <dd className="text-[12.5px] text-walnut mt-0.5">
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
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-4 py-3 text-[14px] font-bold text-cream retro-shadow-mustard hover:-translate-y-0.5 transition"
                  >
                    <Navigation className="h-4 w-4 text-mustard" />
                    Directions
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-3 text-[14px] font-bold text-ink hover:bg-butter transition"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-forest" />
                        Address Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-brick" />
                        Copy Address
                      </>
                    )}
                  </button>
                  <a
                    href={BUSINESS.googleShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink/30 bg-cream px-4 py-2.5 text-[13px] font-bold text-forest hover:bg-sand transition"
                  >
                    Google Listing
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={BUSINESS.yelpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink/30 bg-cream px-4 py-2.5 text-[13px] font-bold text-brick hover:bg-sand transition"
                  >
                    Yelp Page
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 overflow-hidden rounded-[20px] border-2 border-ink bg-paper retro-shadow-forest flex flex-col">
                <iframe
                  title="Map showing Great Mission Car Wash at 5511 W Mission Blvd, Ontario, CA 91762"
                  src={BUSINESS.mapsEmbedUrl}
                  className="w-full flex-1 min-h-[340px] sm:min-h-[420px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-t-2 border-ink bg-cream text-[12.5px] text-walnut">
                  <span>
                    5511 W Mission Blvd · Map data ©{' '}
                    <a
                      href="https://www.openstreetmap.org/copyright"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-ink/35 hover:text-ink"
                    >
                      OpenStreetMap
                    </a>
                  </span>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-forest hover:text-brick"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONCEPT B BRICK CTA BAND */}
        <section className="bg-brick text-[#FFF7EB] border-t-2 border-ink py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl sm:text-[42px] font-extrabold tracking-[-0.02em] leading-tight">
                Come shine up on Mission Blvd.
              </h2>
              <p className="mt-2 text-[15.5px] text-[#FFF7EB]/90">
                5511 W Mission Blvd, Ontario, CA 91762 · Open 24 hours · No public restroom ·
                Holiday hours may vary.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-6 py-3 text-[14.5px] font-bold text-ink retro-shadow-mustard hover:-translate-y-0.5 transition"
              >
                <Navigation className="h-4 w-4 text-brick" />
                Directions
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFF7EB] bg-transparent px-6 py-3 text-[14.5px] font-bold font-mono text-[#FFF7EB] hover:bg-[#FFF7EB] hover:text-ink transition tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ESPRESSO INK FOOTER */}
      <footer className="bg-ink text-[#D6CCBF] pt-10 pb-28 md:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/15">
            <div className="inline-flex items-center gap-3">
              <BrandMark className="h-9 w-9" />
              <div>
                <p className="font-display font-extrabold text-[19px] text-cream leading-none">
                  Great Mission Car Wash
                </p>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-mustard mt-1">
                  Ontario, CA · Established {BUSINESS.established}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px]">
              <a href="#rates" className="hover:text-mustard transition-colors">
                Rates
              </a>
              <a href="#wash-guide" className="hover:text-mustard transition-colors">
                Bay Steps
              </a>
              <a href="#amenities" className="hover:text-mustard transition-colors">
                Amenities
              </a>
              <a href="#reviews" className="hover:text-mustard transition-colors">
                Voices
              </a>
              <a href="#photos" className="hover:text-mustard transition-colors">
                Photos
              </a>
              <a href="#faq" className="hover:text-mustard transition-colors">
                FAQ
              </a>
              <a
                href={BUSINESS.googleShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-mustard transition-colors"
              >
                Google
              </a>
              <a
                href={BUSINESS.yelpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-mustard transition-colors"
              >
                Yelp
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#B6ABA0]">
            <p>© 2026 Great Mission Car Wash · 5511 W Mission Blvd, Ontario, CA 91762</p>
            <p>Photos attributed to Yuanyuan T., Florine T., &amp; Great Mission Car Wash via Yelp.</p>
          </div>
        </div>
      </footer>

      <MobileActionBar />
    </div>
  );
}
