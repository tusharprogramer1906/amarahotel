import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Users,
  UtensilsCrossed,
  Wind,
  Lightbulb,
  Palette,
  CalendarCheck,
  Phone,
  Star,
  Quote,
} from "lucide-react"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Best Banquet Hall in GK1, South Delhi | Amara Banquets – Packages & Pricing",
  description:
    "Host weddings, engagements & corporate events at Amara Banquet Hall in Greater Kailash 1. View transparent per-plate pricing, guest capacity & request an instant WhatsApp quote.",
  openGraph: {
    title: "Best Banquet Hall in GK1, South Delhi | Amara Banquets – Packages & Pricing",
    description:
      "Premium banquet hall in Greater Kailash 1 for weddings, engagements & corporate events. Capacity up to 80–100 guests. Request an instant WhatsApp quote.",
    url: `${siteConfig.url}/banquet-hall-gk1`,
    images: ["/amara-hotel-event-banquet-gk1.webp"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Banquet Hall in GK1, South Delhi | Amara Banquets",
    description:
      "Host weddings, engagements & corporate events at Amara Banquet Hall GK1. Up to 80–100 guests. Request an instant WhatsApp quote.",
    images: ["/amara-hotel-event-banquet-gk1.webp"],
  },
  alternates: {
    canonical: `${siteConfig.url}/banquet-hall-gk1`,
  },
}

// ── WhatsApp numbers ──────────────────────────────────────────────────
const WA_NUMBER_1 = "919268140219"
const WA_NUMBER_2 = "919971124279"
const WA_MESSAGE = encodeURIComponent(
  "Hi, I'd like to enquire about banquet hall packages and availability at Amara Hotel GK1."
)
const WA_URL_1 = `https://wa.me/${WA_NUMBER_1}?text=${WA_MESSAGE}`
const WA_URL_2 = `https://wa.me/${WA_NUMBER_2}?text=${WA_MESSAGE}`

// ── Package tiers ─────────────────────────────────────────────────────
const packages = [
  {
    type: "Wedding Reception",
    icon: "💍",
    capacity: "Up to 80–100 guests",
    includes: [
      "Dedicated event coordinator",
      "Flexible hall layout (banquet or cocktail)",
      "In-house multi-cuisine catering",
      "Custom décor options available",
      "On-site accommodation for family",
    ],
    cta: "Get Wedding Quote",
    highlight: true,
  },
  {
    type: "Engagement / Roka",
    icon: "💐",
    capacity: "30–60 guests",
    includes: [
      "Intimate hall setup",
      "Floral & décor coordination",
      "Welcome drinks & snack service",
      "Multi-course catering available",
      "Photography-friendly interiors",
    ],
    cta: "Get Engagement Quote",
    highlight: false,
  },
  {
    type: "Corporate Event",
    icon: "💼",
    capacity: "30–50 seats (boardroom / theatre)",
    includes: [
      "AV: projector, screen, microphone",
      "High-speed Wi-Fi",
      "Tea, coffee & working-session catering",
      "Dedicated coordinator",
      "On-site accommodation for outstation delegates",
    ],
    cta: "Get Corporate Quote",
    highlight: false,
  },
]

// ── FAQ data ──────────────────────────────────────────────────────────
const faqs = [
  {
    question: "How many guests can the Amara banquet hall accommodate?",
    answer:
      "The banquet hall at Amara Hotel, Greater Kailash 1, comfortably accommodates up to 80–100 guests for social celebrations such as weddings, engagements, and birthday parties. For corporate events in boardroom or theatre configuration, the capacity is 30–50 seats.",
  },
  {
    question: "Does Amara Hotel offer in-house catering for banquet events?",
    answer:
      "Yes. Amara Hotel provides in-house catering with customisable vegetarian and non-vegetarian multi-cuisine menus. Menus can be tailored to suit your event type, guest preferences, and dietary requirements. Live counters and extended menu options are available as add-ons.",
  },
  {
    question: "Is parking available at Amara Hotel GK1 for banquet guests?",
    answer:
      "Yes, parking coordination is available for banquet guests at Amara Hotel. The hotel's GK1 location also benefits from the residential neighbourhood's comparatively calmer road access — particularly convenient for guests arriving from Nehru Place, Kailash Colony, C R Park, and Defence Colony.",
  },
  {
    question: "What is the starting per-plate pricing for banquet events?",
    answer:
      "Banquet pricing at Amara Hotel is structured transparently around your guest count, menu selection, event type, and duration. We do not publish fixed per-plate rates because every event is different — but all proposals are fully itemised with no hidden costs. Contact us via WhatsApp or the enquiry form for a custom quote within hours.",
  },
  {
    question: "What types of events can be hosted at the Amara Banquet Hall GK1?",
    answer:
      "Amara Hotel's banquet hall is suitable for weddings and receptions, engagement ceremonies, Roka functions, birthday and anniversary celebrations, corporate meetings and conferences, product launches, and private family gatherings. The team has experience coordinating a full range of social and professional events.",
  },
  {
    question: "How early should I book the banquet hall at Amara Hotel?",
    answer:
      "We recommend enquiring at least 4–6 weeks in advance for social events, and 2–3 weeks for corporate bookings. November through March is peak wedding season in Delhi — preferred dates fill quickly during this period. Early enquiry also allows more time for menu customisation, décor planning, and coordination.",
  },
]

// ── Schema ────────────────────────────────────────────────────────────
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

const venueSchema = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: "Amara Hotel Banquet Hall GK1",
  image: `${siteConfig.url}/amara-hotel-event-banquet-gk1.webp`,
  description:
    "Premium banquet hall in Greater Kailash 1 (GK1), South Delhi. Ideal for weddings, engagements, corporate events and private celebrations. Capacity up to 80–100 guests.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C-30, Hansraj Gupta Rd, Greater Kailash-1",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110048",
    addressCountry: "IN",
  },
  telephone: "+91-9268140219",
  url: `${siteConfig.url}/banquet-hall-gk1`,
  maximumAttendeeCapacity: 100,
  priceRange: "₹₹",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Air Conditioned Hall", value: true },
    { "@type": "LocationFeatureSpecification", name: "Custom Decoration", value: true },
    { "@type": "LocationFeatureSpecification", name: "In-house Catering", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking Coordination", value: true },
    { "@type": "LocationFeatureSpecification", name: "AV Equipment", value: true },
    { "@type": "LocationFeatureSpecification", name: "On-site Accommodation", value: true },
  ],
  sameAs: [
    "https://amara.heaven-hotels.com/banquet",
    "https://www.instagram.com/hotelamaragk/",
  ],
}

// ── Testimonials ──────────────────────────────────────────────────────
const testimonials = [
  {
    name: "Riya S.",
    event: "Wedding Reception",
    rating: 5,
    text: "Perfect venue for an intimate wedding in GK1. The coordination team was excellent, food was delicious, and our guests loved the ambience. Highly recommend Amara for receptions.",
  },
  {
    name: "Amit K.",
    event: "Corporate Conference",
    rating: 5,
    text: "Professional setup, AV worked flawlessly, catering was on point. Very convenient location near Nehru Place — made it easy for the whole team to attend.",
  },
  {
    name: "Priya M.",
    event: "Engagement Ceremony",
    rating: 5,
    text: "Beautifully arranged engagement at Amara. The décor suggestions were spot-on and the team handled everything smoothly. The WhatsApp response was fast and very helpful.",
  },
]

export default function BanquetHallGk1Page() {
  return (
    <>
      {/* ── Structured Data ────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venueSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/amara-hotel-event-banquet-gk1.webp"
          alt="Premium banquet hall at Amara Hotel Greater Kailash 1 South Delhi — weddings, engagements and corporate events"
          fill
          priority
          fetchPriority="high"
          quality={85}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 z-[1]" />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#c89347] to-transparent z-[2]" />

        <div className="relative z-10 container text-center text-white px-4 pt-24 pb-20">
          <div className="inline-flex items-center gap-2 bg-[#c89347]/90 backdrop-blur-sm text-white text-xs font-semibold uppercase tracking-widest px-4 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse inline-block" />
            Limited Dates Available — Peak Season
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-tight">
            Best Banquet Hall in<br className="hidden sm:block" /> GK1, South Delhi
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/85 mb-4 max-w-2xl mx-auto leading-relaxed">
            Weddings · Engagements · Corporate Events · Private Celebrations
          </p>
          <p className="text-sm text-white/65 mb-10 max-w-xl mx-auto">
            Capacity: 80–100 guests · C-30, Hansraj Gupta Rd, Greater Kailash-1, New Delhi 110048
          </p>

          <div className="flex flex-col items-center mb-10">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-4">
              {/* Primary: WhatsApp instant quote */}
              <a
                href={WA_URL_1}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-2 px-10 py-4 bg-[#25D366] text-white font-semibold text-base uppercase tracking-widest hover:bg-[#1ebe5d] transition-all duration-300 shadow-lg shadow-[#25D366]/30 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                Get Quote on WhatsApp
              </a>
              <Link
                href="/contact"
                className="px-10 py-4 border-2 border-white/70 text-white font-semibold text-base uppercase tracking-widest hover:bg-white hover:text-[#1a1a1a] transition-all duration-300"
              >
                Check Availability
              </Link>
            </div>
            <p className="text-white/55 text-xs font-medium tracking-wide">
              ✓ Custom Décor &nbsp;·&nbsp; ✓ In-house Catering &nbsp;·&nbsp; ✓ Dedicated Coordinator &nbsp;·&nbsp; ✓ No Hidden Charges
            </p>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-1.5">
              <div className="w-1 h-2.5 bg-white/60 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ─────────────────────────────────────────── */}
      <section className="bg-[#1a1a1a] border-y border-white/5 py-5">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-center">
            {[
              { label: "Events Hosted", value: "100+" },
              { label: "Max Guest Capacity", value: "80–100" },
              { label: "Google Rating", value: "4.0 ★" },
              { label: "Response Time", value: "< 2 hrs" },
            ].map(({ label, value }, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-[#c89347]">{value}</span>
                <span className="text-white/50 text-xs uppercase tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PACKAGES & CAPACITY ───────────────────────────────── */}
      <section className="py-16 md:py-24 bg-[#faf7f4]">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#c89347] mb-3 font-semibold">Packages & Capacity</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">
              Event Packages at Amara Banquet Hall
            </h2>
            <p className="text-[#666] text-base max-w-2xl mx-auto leading-relaxed">
              Every event is different. All packages are fully itemised — no bundled pricing that
              obscures individual line items. Request a custom quote via WhatsApp for exact figures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg, i) => (
              <div
                key={i}
                className={`rounded-2xl p-7 flex flex-col gap-5 border transition-all duration-300 ${
                  pkg.highlight
                    ? "bg-[#1a1a1a] border-[#c89347]/40 shadow-xl shadow-black/20"
                    : "bg-white border-[#e8e1d8] hover:border-[#c89347]/40 hover:shadow-md"
                }`}
              >
                <div>
                  <span className="text-3xl mb-3 block">{pkg.icon}</span>
                  <h3 className={`font-serif text-xl font-bold mb-1 ${pkg.highlight ? "text-white" : "text-[#1a1a1a]"}`}>
                    {pkg.type}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <Users className={`w-4 h-4 shrink-0 ${pkg.highlight ? "text-[#c89347]" : "text-[#c89347]"}`} />
                    <span className={`text-sm font-semibold ${pkg.highlight ? "text-[#c89347]" : "text-[#c89347]"}`}>
                      {pkg.capacity}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 flex-1">
                  {pkg.includes.map((item, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.highlight ? "text-[#c89347]" : "text-[#c89347]"}`} />
                      <span className={`text-sm leading-relaxed ${pkg.highlight ? "text-white/80" : "text-[#555]"}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3">
                  <div className={`text-center text-xs font-medium py-2 px-3 rounded-lg border ${
                    pkg.highlight ? "border-[#c89347]/30 text-[#c89347]" : "border-[#e8e1d8] text-[#888]"
                  }`}>
                    Pricing on request · Fully itemised proposal
                  </div>
                  <a
                    href={WA_URL_1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 py-3 px-5 font-semibold text-sm uppercase tracking-wide rounded-lg transition-colors ${
                      pkg.highlight
                        ? "bg-[#c89347] text-white hover:bg-[#b8813a]"
                        : "bg-[#25D366] text-white hover:bg-[#1ebe5d]"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    {pkg.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Second WhatsApp number */}
          <div className="text-center mt-10">
            <p className="text-[#888] text-sm mb-3">Two dedicated banquet enquiry lines:</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={WA_URL_1}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold text-sm rounded-lg hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                +91 92681 40219
              </a>
              <a
                href={WA_URL_2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold text-sm rounded-lg hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                +91 99711 24279
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── VENUE FEATURES ────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-[#0f0f0f]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[420px] rounded-2xl overflow-hidden">
              <Image
                src="/amara-hotel-banquet-decoration-delhi.webp"
                alt="Elegantly decorated banquet hall at Amara Hotel GK1 for weddings and events in South Delhi"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={80}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#c89347] mb-3 font-semibold">Venue Specifications</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-8">
                What's Included at Amara Banquet Hall
              </h2>

              <ul className="space-y-4">
                {[
                  { icon: Wind, text: "Fully Air-Conditioned Indoor Hall" },
                  { icon: Users, text: "Capacity: 80–100 guests (social) · 30–50 seats (corporate)" },
                  { icon: Lightbulb, text: "Modern Interiors with Elegant Lighting" },
                  { icon: Palette, text: "Custom Decoration & Décor Coordination" },
                  { icon: UtensilsCrossed, text: "In-house Multi-Cuisine Catering" },
                  { icon: MapPin, text: "Prime GK1 Location — 10 min from Nehru Place" },
                ].map(({ icon: Icon, text }, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[#c89347]/15 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#c89347]" />
                    </div>
                    <span className="text-white/85 text-base">{text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href={WA_URL_1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#25D366] text-white font-bold text-sm uppercase tracking-widest hover:bg-[#1ebe5d] transition-colors rounded"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Quote
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#c89347] text-white font-bold text-sm uppercase tracking-widest hover:bg-[#b8813a] transition-colors rounded"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-[#faf7f4]">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#c89347] mb-3 font-semibold">Guest Reviews</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1a1a1a]">
              What Our Guests Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white border border-[#e8e1d8] rounded-2xl p-7 flex flex-col gap-5 hover:shadow-md transition-shadow"
              >
                <Quote className="w-7 h-7 text-[#c89347] opacity-70" />
                <p className="text-[#555] text-sm leading-relaxed flex-1 italic">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <div className="flex gap-0.5 mb-2">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s < t.rating ? "fill-[#c89347] text-[#c89347]" : "fill-[#e8e1d8] text-[#e8e1d8]"}`} />
                    ))}
                  </div>
                  <p className="font-semibold text-[#1a1a1a] text-sm">{t.name}</p>
                  <p className="text-[#888] text-xs">{t.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOCATION SEO ─────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-[#1a1a1a]">
        <div className="container max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#c89347] mb-3 font-semibold">Location</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
            Banquet Hall Near Nehru Place &amp; Kalkaji, GK1
          </h2>
          <p className="text-white/65 text-base leading-relaxed max-w-2xl mx-auto mb-8">
            Amara Hotel's banquet hall is situated at <strong className="text-white">C-30, Hansraj Gupta Road,
            Greater Kailash 1</strong> — one of South Delhi's most prestigious addresses. Guests arrive from
            Nehru Place (~10 min), Kailash Colony Metro Station (~5 min walk), Kalkaji (~12 min),
            and Saket (~15 min) without navigating congested commercial zones.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[
              "10 min from Nehru Place",
              "5 min from GK Metro Station",
              "12 min from Kalkaji Mandir",
              "Near C R Park & Defence Colony",
              "Easy NCR Access via Ring Road",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/[0.06] border border-white/10 rounded-full px-5 py-2.5 text-sm text-white/70 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#c89347] shrink-0" />
                {item}
              </div>
            ))}
          </div>

          {/* Internal links */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/banquet"
              className="inline-flex items-center gap-2 text-sm text-[#c89347] hover:underline font-medium"
            >
              ← Full Banquet Hall Details at Amara Hotel
            </Link>
            <Link
              href="/blog/banquet-hall-packages-greater-kailash"
              className="inline-flex items-center gap-2 text-sm text-[#c89347] hover:underline font-medium"
            >
              Banquet Package Pricing Breakdown →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ACCORDION ────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-[#faf7f4]">
        <div className="container max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-[#c89347] mb-3 font-semibold">Questions & Answers</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1a1a1a]">
              Banquet Hall FAQs — GK1
            </h2>
            <p className="text-[#666] text-base mt-3 max-w-xl mx-auto">
              Common questions about capacity, catering, parking, and pricing at Amara Banquet Hall.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl px-6 py-5 border border-[#e8e1d8] shadow-sm">
                <h3 className="font-semibold text-[#1a1a1a] mb-2 text-base">{faq.question}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-[#c89347] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: "repeating-linear-gradient(45deg,#fff 0,#fff 1px,transparent 0,transparent 50%)", backgroundSize: "20px 20px" }}
          aria-hidden
        />
        <div className="container relative text-center max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-black/20 backdrop-blur-sm text-white text-xs font-semibold px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse shrink-0" />
            Limited event slots available — book early
          </div>

          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Plan Your Event?
          </h2>
          <p className="text-white/85 text-lg mb-10 leading-relaxed">
            Get an instant quote on WhatsApp or submit an enquiry. Our banquet team responds
            within 2 hours with availability, package details, and a no-obligation proposal.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <a
              href={WA_URL_1}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#25D366] text-white font-bold text-sm uppercase tracking-widest hover:bg-[#1ebe5d] transition-colors rounded-lg shadow-lg shadow-black/20"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp: +91 92681 40219
            </a>
            <a
              href={WA_URL_2}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#25D366] text-white font-bold text-sm uppercase tracking-widest hover:bg-[#1ebe5d] transition-colors rounded-lg shadow-lg shadow-black/20"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp: +91 99711 24279
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 border-2 border-white text-white font-semibold text-sm uppercase tracking-widest hover:bg-white hover:text-[#c89347] transition-colors rounded-lg"
            >
              <CalendarCheck className="w-4 h-4" />
              Submit Enquiry Form
            </Link>
            <a
              href="tel:+919268140219"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#1a1a1a] text-white font-semibold text-sm uppercase tracking-widest hover:bg-black transition-colors rounded-lg"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>

          <p className="text-white/60 text-xs mt-6">
            ✓ Instant response &nbsp;·&nbsp; ✓ No booking fees &nbsp;·&nbsp; ✓ Fully itemised proposals &nbsp;·&nbsp; ✓ No hidden charges
          </p>
        </div>
      </section>
    </>
  )
}
