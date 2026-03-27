import { Toaster } from "@/components/ui/sonner";
import {
  ChevronRight,
  Clock,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  Star,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ─── Scroll-Fade Hook ────────────────────────────────────────────────────────
function useSectionFade() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const waffles = [
  {
    name: "Nutella Triple Treat Waffle",
    desc: "Triple layers of Nutella heaven on a crispy golden waffle.",
  },
  {
    name: "Hazelnut Hug Waffle",
    desc: "Roasted hazelnuts, rich cream, and golden waffle goodness.",
  },
  {
    name: "Cookie and Cream Waffle",
    desc: "Crushed Oreos, white cream, and chocolate drizzle.",
  },
  {
    name: "Dark Chocolate Waffle",
    desc: "Pure dark chocolate indulgence on a fluffy waffle.",
  },
  {
    name: "Milky Way Melt Waffle",
    desc: "Milky caramel and nougat melted into every bite.",
  },
  {
    name: "Strawberry Kiss Waffle",
    desc: "Fresh strawberries, cream, and a sweet drizzle.",
  },
];

const brownies = [
  {
    name: "Brownie Waffle — White Chocolate",
    desc: "Fudgy brownie base with creamy white chocolate swirl.",
  },
  {
    name: "Brownie Waffle — Dark Chocolate",
    desc: "Deep dark chocolate on a rich brownie waffle.",
  },
  {
    name: "Brownie Waffle — Double Chocolate",
    desc: "Double the chocolate, double the joy.",
  },
  {
    name: "Brownie Waffle — Triple Chocolate",
    desc: "Three chocolates, one legendary brownie waffle.",
  },
];

const snacks = [
  {
    name: "Egg Maggie",
    desc: "Spicy Maggi noodles with a perfectly cooked egg. A classic comfort snack.",
  },
  {
    name: "French Fries",
    desc: "Crispy golden fries seasoned to perfection.",
  },
  {
    name: "Jalapeno Cheese Pops",
    desc: "Fiery jalapeños stuffed with melted cheese.",
  },
  {
    name: "Veg Cheese Nuggets",
    desc: "Crunchy nuggets filled with gooey cheese and veggies.",
  },
];

const reviewsData = [
  {
    name: "Priya R.",
    location: "Ganapathy",
    text: "The Nutella waffle is unreal! Crispy outside, soft inside. Best dessert spot in Coimbatore.",
    stars: 5,
  },
  {
    name: "Karthik M.",
    location: "Peelamedu",
    text: "Affordable and delicious. My office team orders from Sweet11 every week!",
    stars: 5,
  },
  {
    name: "Divya S.",
    location: "Saibaba Colony",
    text: "Love the brownie waffles! Perfect for evening cravings.",
    stars: 5,
  },
  {
    name: "Rahul T.",
    location: "RS Puram",
    text: "Quick service, fresh food. The jalapeño pops are addictive!",
    stars: 5,
  },
];

// ─── Menu List Item ───────────────────────────────────────────────────────────
function MenuListItem({
  name,
  desc,
  index,
}: { name: string; desc: string; index: number }) {
  const isEven = index % 2 === 0;
  return (
    <div
      className="flex items-start gap-4 px-5 py-4 rounded-xl transition-colors"
      style={{ backgroundColor: isEven ? "white" : "#FDF6EE" }}
    >
      <div
        className="flex-shrink-0 w-2.5 h-2.5 rounded-full mt-1.5"
        style={{ backgroundColor: "#D9A24A" }}
      />
      <div className="flex-1 min-w-0">
        <p
          className="font-heading font-semibold text-sm leading-snug"
          style={{ color: "#2B1A12" }}
        >
          {name}
        </p>
        <p
          className="text-xs mt-0.5 leading-relaxed"
          style={{ color: "#6F625A" }}
        >
          {desc}
        </p>
      </div>
    </div>
  );
}

// ─── Menu Category Card ───────────────────────────────────────────────────────
function MenuCategory({
  emoji,
  title,
  items,
  accentColor,
}: {
  emoji: string;
  title: string;
  items: { name: string; desc: string }[];
  accentColor: string;
}) {
  return (
    <div
      className="rounded-2xl overflow-hidden sweet-shadow"
      style={{ border: `2px solid ${accentColor}22` }}
    >
      <div
        className="px-6 py-4 flex items-center gap-3"
        style={{ backgroundColor: `${accentColor}18` }}
      >
        <span className="text-2xl">{emoji}</span>
        <h3
          className="font-heading font-bold text-lg"
          style={{ color: "#2B1A12" }}
        >
          {title}
        </h3>
        <span
          className="ml-auto text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
        >
          {items.length} items
        </span>
      </div>
      <div className="p-3 flex flex-col gap-1.5">
        {items.map((item, i) => (
          <MenuListItem
            key={item.name}
            name={item.name}
            desc={item.desc}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const { actor } = useActor();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formReq, setFormReq] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const refAbout = useSectionFade();
  const refMenu = useSectionFade();
  const refWhy = useSectionFade();
  const refOrder = useSectionFade();
  const refReviews = useSectionFade();
  const refEnquiry = useSectionFade();
  const refBanner = useSectionFade();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navLinks = [
    { label: "Our Story", href: "#our-story" },
    { label: "Menu", href: "#menu" },
    { label: "Why Us", href: "#why-us" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formName.trim() || !formPhone.trim() || !formReq.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      if (!actor) throw new Error("Not connected");
      await actor.submitEnquiry(formName, formPhone, formReq);
      setSubmitted(true);
      setFormName("");
      setFormPhone("");
      setFormReq("");
      toast.success("Enquiry submitted! We'll contact you soon.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF7F2" }}>
      <Toaster position="top-center" />

      {/* ── Navbar ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-sweet bg-white/95 backdrop-blur-sm" : "bg-white/90"
        }`}
        style={{ borderBottom: "1px solid #E8E1DA" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2 font-heading font-bold text-xl"
            style={{ color: "#2B1A12" }}
            data-ocid="nav.link"
          >
            <span className="text-2xl">🧇</span> Sweet11
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium transition-colors hover:text-sweet-brown"
                style={{ color: "#6F625A" }}
                data-ocid="nav.link"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#menu"
              className="px-4 py-2 text-sm font-semibold rounded-full text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#3B2014" }}
              data-ocid="nav.primary_button"
            >
              View Menu
            </a>
            <a
              href="https://wa.me/919790436260"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#25D366" }}
              data-ocid="nav.secondary_button"
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <a
              href="https://www.instagram.com/sweet11cafe?igsh=b2JhcXk4N2Z0aG5v"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#E1306C" }}
              data-ocid="nav.secondary_button"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
          </div>

          <button
            type="button"
            className="md:hidden p-2"
            style={{ color: "#2B1A12" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div
            className="md:hidden bg-white px-4 pb-4 pt-2"
            style={{ borderTop: "1px solid #E8E1DA" }}
          >
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="block py-2.5 text-sm font-medium"
                style={{ color: "#2B1A12", borderBottom: "1px solid #E8E1DA" }}
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.link"
              >
                {l.label}
              </a>
            ))}
            <div className="flex gap-3 mt-3">
              <button
                type="button"
                className="flex-1 text-center py-2.5 text-sm font-semibold rounded-full text-white"
                style={{ backgroundColor: "#3B2014" }}
                onClick={() => {
                  setMobileOpen(false);
                  document
                    .getElementById("menu")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="nav.primary_button"
              >
                View Menu
              </button>
              <a
                href="https://wa.me/919790436260"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2.5 text-sm font-semibold rounded-full text-white"
                style={{ backgroundColor: "#25D366" }}
                data-ocid="nav.secondary_button"
              >
                WhatsApp
              </a>
              <a
                href="https://www.instagram.com/sweet11cafe?igsh=b2JhcXk4N2Z0aG5v"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0"
                style={{ backgroundColor: "#E1306C" }}
                data-ocid="nav.secondary_button"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ── Hero ── */}
      <section style={{ backgroundColor: "#FAF7F2", paddingTop: "64px" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-20 flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <div className="flex-1 animate-fade-in-up">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5"
              style={{ backgroundColor: "#F0CFA8", color: "#3B2014" }}
            >
              🍫 Now Accepting WhatsApp Orders
            </div>
            <h1
              className="font-heading font-extrabold leading-tight mb-5"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.25rem)",
                color: "#2B1A12",
              }}
            >
              Fresh Waffles,
              <br />
              Snacks &amp; Sweet
              <br />
              Cravings in <span style={{ color: "#D9A24A" }}>Coimbatore</span>
            </h1>
            <p
              className="text-base sm:text-lg leading-relaxed mb-8 max-w-md"
              style={{ color: "#6F625A" }}
            >
              Your local destination for delicious waffles, quick snacks, and
              affordable sweet treats — made fresh, served fast.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href="tel:+919790436260"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#D9A24A" }}
                data-ocid="hero.primary_button"
              >
                <Phone size={17} /> Call Now
              </a>
              <a
                href="https://wa.me/919790436260"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#3B2014" }}
                data-ocid="hero.secondary_button"
              >
                <MessageCircle size={17} /> WhatsApp Order
              </a>
              <a
                href="#menu"
                className="flex items-center gap-2 px-5 py-3 rounded-full font-semibold border-2 transition-colors hover:bg-sweet-brown hover:text-white"
                style={{ borderColor: "#3B2014", color: "#3B2014" }}
                data-ocid="hero.secondary_button"
              >
                View Menu <ChevronRight size={15} />
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { icon: "🛵", label: "Swiggy Available" },
                { icon: "\u2764\uFE0F", label: "Local Favourite" },
                { icon: "\uD83D\uDD25", label: "Fresh Preparation" },
                { icon: "\uD83D\uDCB0", label: "Affordable Pricing" },
              ].map((p) => (
                <span
                  key={p.label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white sweet-shadow"
                  style={{ border: "1px solid #E8E1DA", color: "#3A2418" }}
                >
                  {p.icon} {p.label}
                </span>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full">
            <div
              className="relative rounded-3xl overflow-hidden sweet-shadow"
              style={{ aspectRatio: "4/3" }}
            >
              <img
                src="/assets/generated/waffle-hero.dim_800x600.jpg"
                alt="Delicious waffles at Sweet11"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute bottom-4 left-4 right-4 rounded-xl px-4 py-3 flex items-center justify-between sweet-shadow"
                style={{ backgroundColor: "rgba(255,255,255,0.92)" }}
              >
                <div>
                  <p
                    className="font-heading font-bold text-sm"
                    style={{ color: "#2B1A12" }}
                  >
                    Signature Nutella Waffle
                  </p>
                  <p className="text-xs" style={{ color: "#6F625A" }}>
                    Our #1 bestseller
                  </p>
                </div>
                <span className="text-lg">⭐ 4.9</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section
        id="our-story"
        style={{ backgroundColor: "#F3DCC8", padding: "64px 0" }}
      >
        <div
          ref={refAbout}
          className="section-fade max-w-6xl mx-auto px-4 sm:px-6"
        >
          <p
            className="text-sm font-semibold tracking-wider uppercase mb-2"
            style={{ color: "#D9A24A" }}
          >
            Our Story
          </p>
          <h2
            className="font-heading font-bold mb-5"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              color: "#2B1A12",
            }}
          >
            Made with love in Coimbatore
          </h2>
          <p
            className="text-base md:text-lg leading-relaxed max-w-2xl"
            style={{ color: "#6F625A" }}
          >
            At Sweet11, we believe every craving deserves a fresh, delicious
            answer. From golden waffles to quick snacks, we&apos;re
            Coimbatore&apos;s go-to spot for affordable dessert happiness — made
            fresh, served fast, loved daily. Born from a passion for great food
            at honest prices, Sweet11 is more than a cafe — it&apos;s your
            neighbourhood comfort zone for sweet cravings and casual hangouts.
          </p>
        </div>
      </section>

      {/* ── Menu ── */}
      <section
        id="menu"
        style={{ backgroundColor: "#FAF7F2", padding: "64px 0" }}
      >
        <div
          ref={refMenu}
          className="section-fade max-w-6xl mx-auto px-4 sm:px-6"
        >
          <p
            className="text-sm font-semibold tracking-wider uppercase mb-2"
            style={{ color: "#D9A24A" }}
          >
            Our Menu
          </p>
          <h2
            className="font-heading font-bold mb-4"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              color: "#2B1A12",
            }}
          >
            Signature Delights
          </h2>
          <p className="text-sm mb-10" style={{ color: "#6F625A" }}>
            Handcrafted with care — browse our full menu below.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <MenuCategory
              emoji="🧇"
              title="Waffle Collection"
              items={waffles}
              accentColor="#D9A24A"
            />
            <MenuCategory
              emoji="🍫"
              title="Brownie Waffles"
              items={brownies}
              accentColor="#8B4513"
            />
            <MenuCategory
              emoji="🍟"
              title="Quick Snacks"
              items={snacks}
              accentColor="#E07B39"
            />
          </div>
        </div>
      </section>

      {/* ── Why Sweet11 ── */}
      <section
        id="why-us"
        style={{ backgroundColor: "#F3DCC8", padding: "64px 0" }}
      >
        <div
          ref={refWhy}
          className="section-fade max-w-6xl mx-auto px-4 sm:px-6"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p
                className="text-sm font-semibold tracking-wider uppercase mb-2"
                style={{ color: "#D9A24A" }}
              >
                Why Choose Us
              </p>
              <h2
                className="font-heading font-bold mb-8"
                style={{
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  color: "#2B1A12",
                }}
              >
                Why Sweet11?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: "🍽\uFE0F",
                    title: "Freshly Prepared",
                    desc: "Every order made fresh, never pre-made or reheated.",
                  },
                  {
                    icon: "💸",
                    title: "Affordable Pricing",
                    desc: "Delicious food that doesn't break the bank.",
                  },
                  {
                    icon: "⚡",
                    title: "Quick Service",
                    desc: "Fast preparation so you never wait long.",
                  },
                  {
                    icon: "🏠",
                    title: "Cozy Local Experience",
                    desc: "Your neighbourhood cafe with a warm, friendly vibe.",
                  },
                ].map((f) => (
                  <div key={f.title} className="flex gap-4">
                    <span className="text-3xl flex-shrink-0">{f.icon}</span>
                    <div>
                      <p
                        className="font-heading font-bold text-base mb-1"
                        style={{ color: "#2B1A12" }}
                      >
                        {f.title}
                      </p>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "#6F625A" }}
                      >
                        {f.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div
                className="rounded-2xl overflow-hidden sweet-shadow"
                style={{ aspectRatio: "3/4" }}
              >
                <img
                  src="/assets/generated/waffle-strawberry.dim_600x500.jpg"
                  alt="Strawberry waffle"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="rounded-2xl overflow-hidden sweet-shadow"
                style={{ aspectRatio: "3/4", marginTop: "2rem" }}
              >
                <img
                  src="/assets/generated/brownie-waffle.dim_600x500.jpg"
                  alt="Brownie waffle"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Order Options ── */}
      <section style={{ backgroundColor: "#FAF7F2", padding: "64px 0" }}>
        <div
          ref={refOrder}
          className="section-fade max-w-6xl mx-auto px-4 sm:px-6"
        >
          <p
            className="text-sm font-semibold tracking-wider uppercase mb-2"
            style={{ color: "#D9A24A" }}
          >
            How to Order
          </p>
          <h2
            className="font-heading font-bold mb-8"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              color: "#2B1A12",
            }}
          >
            Order Your Favourite
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                iconEl: <UtensilsCrossed size={24} color="white" />,
                title: "Dine In",
                desc: "For dine-in and bulk enquiries, reach us directly on WhatsApp.",
                cta: "Chat on WhatsApp",
                href: "https://wa.me/919790436260",
                bg: "#3B2014",
              },
              {
                iconEl: <ShoppingBag size={24} color="white" />,
                title: "Takeaway",
                desc: "Order ahead and pick up your fresh waffles hot and ready.",
                cta: "Call to Order",
                href: "tel:+919790436260",
                bg: "#3B2014",
              },
              {
                iconEl: <MessageCircle size={24} color="white" />,
                title: "WhatsApp Order",
                desc: "Chat with us on WhatsApp to place your order quickly.",
                cta: "Order on WhatsApp",
                href: "https://wa.me/919790436260",
                bg: "#25D366",
              },
              {
                iconEl: <span style={{ fontSize: "22px" }}>🛵</span>,
                title: "Swiggy Order",
                desc: "Find Sweet11 on Swiggy for doorstep delivery.",
                cta: "Order on Swiggy",
                href: "https://www.swiggy.com/city/coimbatore/sweet-11-cafe-coi-ganapathy-rest1299935?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder",
                bg: "#FC8019",
              },
            ].map((opt, i) => (
              <div
                key={opt.title}
                className="card-hover bg-white rounded-2xl p-6 border border-sweet-border sweet-shadow flex flex-col gap-4"
                data-ocid={`order.item.${i + 1}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: opt.bg }}
                >
                  {opt.iconEl}
                </div>
                <div className="flex-1">
                  <h4
                    className="font-heading font-bold text-lg mb-2"
                    style={{ color: "#2B1A12" }}
                  >
                    {opt.title}
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#6F625A" }}
                  >
                    {opt.desc}
                  </p>
                </div>
                <a
                  href={opt.href}
                  target={opt.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    opt.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="text-sm font-semibold flex items-center gap-1 transition-opacity hover:opacity-75"
                  style={{ color: opt.bg }}
                  data-ocid="order.primary_button"
                >
                  {opt.cta} <ChevronRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section
        id="reviews"
        style={{ backgroundColor: "#FAF7F2", padding: "64px 0" }}
      >
        <div
          ref={refReviews}
          className="section-fade max-w-6xl mx-auto px-4 sm:px-6"
        >
          <p
            className="text-sm font-semibold tracking-wider uppercase mb-2"
            style={{ color: "#D9A24A" }}
          >
            Happy Customers
          </p>
          <h2
            className="font-heading font-bold mb-8"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              color: "#2B1A12",
            }}
          >
            What Locals Say
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviewsData.map((r, i) => (
              <div
                key={r.name}
                className="rounded-2xl p-5 flex flex-col gap-3 sweet-shadow card-hover"
                style={{ backgroundColor: "#F3DCC8" }}
                data-ocid={`reviews.item.${i + 1}`}
              >
                <div
                  className="text-4xl font-serif leading-none"
                  style={{ color: "#D9A24A" }}
                >
                  &ldquo;
                </div>
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "#2B1A12" }}
                >
                  {r.text}
                </p>
                <div className="flex">
                  {Array.from({ length: r.stars }).map((_s, si) => (
                    <Star
                      key={`star-${r.name}-${si}`}
                      size={13}
                      fill="#D9A24A"
                      stroke="none"
                    />
                  ))}
                </div>
                <div>
                  <p
                    className="font-heading font-semibold text-sm"
                    style={{ color: "#2B1A12" }}
                  >
                    {r.name}
                  </p>
                  <p
                    className="text-xs flex items-center gap-1"
                    style={{ color: "#6F625A" }}
                  >
                    <MapPin size={11} /> {r.location}, Coimbatore
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Enquiry + Contact ── */}
      <section
        id="contact"
        style={{ backgroundColor: "#F3DCC8", padding: "64px 0" }}
      >
        <div
          ref={refEnquiry}
          className="section-fade max-w-6xl mx-auto px-4 sm:px-6"
        >
          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Form */}
            <div
              className="rounded-3xl p-7 sm:p-10"
              style={{ backgroundColor: "#F0CFA8" }}
            >
              <p
                className="text-sm font-semibold tracking-wider uppercase mb-1"
                style={{ color: "#C9923B" }}
              >
                Bulk Orders
              </p>
              <h2
                className="font-heading font-bold text-2xl md:text-3xl mb-6"
                style={{ color: "#2B1A12" }}
              >
                Bulk &amp; Party Orders
              </h2>
              {submitted ? (
                <div
                  className="text-center py-8"
                  data-ocid="enquiry.success_state"
                >
                  <div className="text-5xl mb-4">🎉</div>
                  <p
                    className="font-heading font-bold text-lg"
                    style={{ color: "#2B1A12" }}
                  >
                    Enquiry Received!
                  </p>
                  <p className="text-sm mt-2" style={{ color: "#6F625A" }}>
                    We&apos;ll call you back shortly to confirm your order.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-sm font-semibold underline"
                    style={{ color: "#C9923B" }}
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                  data-ocid="enquiry.modal"
                >
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "#2B1A12" }}
                    >
                      Your Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Priya Kumar"
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow"
                      style={{
                        backgroundColor: "white",
                        borderColor: "#E8E1DA",
                        color: "#2B1A12",
                      }}
                      data-ocid="enquiry.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "#2B1A12" }}
                    >
                      Phone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="+91 97904 36260"
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow"
                      style={{
                        backgroundColor: "white",
                        borderColor: "#E8E1DA",
                        color: "#2B1A12",
                      }}
                      data-ocid="enquiry.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-req"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "#2B1A12" }}
                    >
                      Order Requirement
                    </label>
                    <textarea
                      id="enquiry-req"
                      value={formReq}
                      onChange={(e) => setFormReq(e.target.value)}
                      placeholder="e.g. 30 waffles for office party on 15th March..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-shadow resize-none"
                      style={{
                        backgroundColor: "white",
                        borderColor: "#E8E1DA",
                        color: "#2B1A12",
                      }}
                      data-ocid="enquiry.textarea"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl font-heading font-semibold text-white transition-opacity disabled:opacity-60"
                    style={{ backgroundColor: "#3B2014" }}
                    data-ocid="enquiry.submit_button"
                  >
                    {submitting ? "Submitting..." : "Submit Enquiry"}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-8">
              <div>
                <p
                  className="text-sm font-semibold tracking-wider uppercase mb-1"
                  style={{ color: "#D9A24A" }}
                >
                  Find Us
                </p>
                <h2
                  className="font-heading font-bold text-2xl md:text-3xl mb-6"
                  style={{ color: "#2B1A12" }}
                >
                  Visit Sweet11
                </h2>
                <div className="flex flex-col gap-5">
                  {[
                    {
                      icon: <Phone size={16} color="white" />,
                      title: "Phone",
                      content: (
                        <a
                          href="tel:+919790436260"
                          className="text-sm hover:underline"
                          style={{ color: "#6F625A" }}
                        >
                          +91 97904 36260
                        </a>
                      ),
                    },
                    {
                      icon: <MapPin size={16} color="white" />,
                      title: "Address",
                      content: (
                        <p className="text-sm" style={{ color: "#6F625A" }}>
                          7/7A, MG Rd, Kamaraj Nagar, Avarampalayam,
                          <br />
                          Illango Nagar, Coimbatore,
                          <br />
                          Tamil Nadu 641006
                        </p>
                      ),
                    },
                    {
                      icon: <Clock size={16} color="white" />,
                      title: "Hours",
                      content: (
                        <div>
                          <p className="text-sm" style={{ color: "#6F625A" }}>
                            Mon – Sun: 11:00 AM – 11:00 PM
                          </p>
                          <p
                            className="text-xs italic mt-1"
                            style={{ color: "#9B8B7E" }}
                          >
                            *Tuesday hours may differ (Mahavir Janma Kalyanak)
                          </p>
                        </div>
                      ),
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: "#3B2014" }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p
                          className="font-semibold text-sm mb-0.5"
                          style={{ color: "#2B1A12" }}
                        >
                          {item.title}
                        </p>
                        {item.content}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div
                className="rounded-2xl overflow-hidden sweet-shadow"
                style={{ height: "220px" }}
              >
                <iframe
                  title="Sweet11 Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.265!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba858b4b2e3a1e9%3A0x3ac929d2a49fa4dd!2sGanapathy%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Conversion Banner ── */}
      <section style={{ backgroundColor: "#D9A24A", padding: "56px 0" }}>
        <div
          ref={refBanner}
          className="section-fade max-w-6xl mx-auto px-4 sm:px-6 text-center"
        >
          <h2
            className="font-heading font-extrabold text-white mb-3"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
          >
            Craving something sweet?
          </h2>
          <p
            className="text-base mb-7"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            Order now in minutes — fresh, hot, and made just for you.
          </p>
          <a
            href="https://wa.me/919790436260"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-heading font-bold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#3B2014" }}
            data-ocid="banner.primary_button"
          >
            <MessageCircle size={19} /> Order on WhatsApp
          </a>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ backgroundColor: "#2B1A12", padding: "48px 0 32px" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 font-heading font-bold text-xl text-white mb-3">
                <span>🧇</span> Sweet11
              </div>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                Your local waffle shop &amp; dessert cafe in Coimbatore. Fresh,
                fast, affordable.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://wa.me/919790436260"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#25D366" }}
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={16} color="white" />
                </a>
                <a
                  href="tel:+919790436260"
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#D9A24A" }}
                  aria-label="Call"
                >
                  <Phone size={16} color="white" />
                </a>
                <a
                  href="https://www.instagram.com/sweet11cafe?igsh=b2JhcXk4N2Z0aG5v"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#E1306C" }}
                  aria-label="Instagram"
                >
                  <Instagram size={16} color="white" />
                </a>
              </div>
            </div>

            <div>
              <h5 className="font-heading font-semibold text-white text-sm mb-4">
                Contact
              </h5>
              <div className="flex flex-col gap-2">
                <a
                  href="tel:+919790436260"
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  +91 97904 36260
                </a>
                <p
                  className="text-sm"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  7/7A, MG Rd, Kamaraj Nagar,
                  <br />
                  Avarampalayam, Illango Nagar,
                  <br />
                  Coimbatore, Tamil Nadu 641006
                </p>
              </div>
            </div>

            <div>
              <h5 className="font-heading font-semibold text-white text-sm mb-4">
                Hours
              </h5>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                Monday – Sunday
              </p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                11:00 AM – 11:00 PM
              </p>
              <p
                className="text-xs italic mt-2"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                *Tue hours may differ
              </p>
            </div>

            <div>
              <h5 className="font-heading font-semibold text-white text-sm mb-4">
                Quick Links
              </h5>
              <div className="flex flex-col gap-2">
                {navLinks.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                    data-ocid="footer.link"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}
          >
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              &copy; {new Date().getFullYear()} Sweet11. All rights reserved.
            </p>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs transition-colors hover:text-white/70"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>

      {/* ── Sticky Mobile CTA ── */}
      <div
        className="fixed bottom-0 left-0 right-0 md:hidden z-50 flex"
        style={{ backgroundColor: "#3B2014" }}
        data-ocid="mobile_cta.panel"
      >
        <a
          href="tel:+919790436260"
          className="flex-1 flex items-center justify-center gap-2 py-4 text-white font-semibold text-sm"
          style={{ borderRight: "1px solid rgba(255,255,255,0.15)" }}
          data-ocid="mobile_cta.primary_button"
        >
          <Phone size={17} /> Call Us
        </a>
        <a
          href="https://wa.me/919790436260"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-4 font-semibold text-sm text-white"
          style={{ backgroundColor: "#25D366" }}
          data-ocid="mobile_cta.secondary_button"
        >
          <MessageCircle size={17} /> WhatsApp
        </a>
      </div>
      <div className="h-14 md:hidden" />
    </div>
  );
}
