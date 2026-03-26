import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  Clock,
  Flame,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────
type DietType = "veg" | "nonveg" | "neutral";

interface MenuItem {
  name: string;
  price: string;
  diet: DietType;
  note?: string;
}

interface MenuCategory {
  name: string;
  priceLabel?: string;
  items: MenuItem[];
}

// ── Indian Menu Data ──────────────────────────────────────────────────────────
const indianMenu: MenuCategory[] = [
  {
    name: "MAIN COURSE (VEG)",
    priceLabel: "Half / Full",
    items: [
      { name: "Aloo Jeera", price: "₹100 / ₹160", diet: "veg" },
      { name: "Mix Veg", price: "₹140 / ₹210", diet: "veg" },
      { name: "Kadhai Veg", price: "₹140 / ₹210", diet: "veg" },
      { name: "Kadhai Chap", price: "₹140 / ₹240", diet: "veg" },
      { name: "Kadhai Mushroom", price: "₹150 / ₹250", diet: "veg" },
      { name: "Kadai Paneer", price: "₹150 / ₹250", diet: "veg" },
      { name: "Matar Paneer", price: "₹140 / ₹240", diet: "veg" },
      { name: "Shahi Paneer", price: "₹150 / ₹250", diet: "veg" },
      { name: "Paneer Lababdar", price: "₹150 / ₹250", diet: "veg" },
      { name: "Paneer Makhni", price: "₹150 / ₹250", diet: "veg" },
      { name: "Paneer Corma", price: "₹160 / ₹260", diet: "veg" },
      { name: "Paneer Rara", price: "₹160 / ₹260", diet: "veg" },
      { name: "Paneer Butter Masala", price: "₹150 / ₹250", diet: "veg" },
      { name: "Paneer Do Pyaza", price: "₹150 / ₹250", diet: "veg" },
      { name: "Mushroom Do Pyaza", price: "₹150 / ₹250", diet: "veg" },
      { name: "Mushroom Masala", price: "₹150 / ₹250", diet: "veg" },
      { name: "Mushroom Matar", price: "₹150 / ₹250", diet: "veg" },
      { name: "Soya Chaap Masala", price: "₹140 / ₹240", diet: "veg" },
      { name: "Dal Tadka / Fry", price: "₹120 / ₹200", diet: "veg" },
      { name: "Dal Makhni", price: "₹150 / ₹240", diet: "veg" },
    ],
  },
  {
    name: "MAIN COURSE (NON-VEG)",
    priceLabel: "Qtr / Half / Full",
    items: [
      { name: "Kadhai Chicken", price: "₹190 / ₹300 / ₹550", diet: "nonveg" },
      { name: "Butter Chicken", price: "₹200 / ₹310 / ₹560", diet: "nonveg" },
      { name: "Chicken Handi", price: "₹200 / ₹310 / ₹560", diet: "nonveg" },
      { name: "Chicken Do Pyaza", price: "₹200 / ₹310 / ₹560", diet: "nonveg" },
      { name: "Chicken Lababdar", price: "₹200 / ₹310 / ₹560", diet: "nonveg" },
      { name: "Murgh Musallam", price: "₹200 / ₹310 / ₹560", diet: "nonveg" },
      { name: "Chicken Rara", price: "₹200 / ₹310 / ₹560", diet: "nonveg" },
      { name: "Chicken Curry", price: "₹180 / ₹290 / ₹520", diet: "nonveg" },
      { name: "Egg Curry", price: "₹130 / ₹190", diet: "nonveg" },
    ],
  },
  {
    name: "PULAO / BIRYANI",
    priceLabel: "Half / Full",
    items: [
      { name: "Steam Rice", price: "₹60 / ₹90", diet: "veg" },
      { name: "Jeera Rice", price: "₹60 / ₹100", diet: "veg" },
      { name: "Pulav (Mix / Green Peas / Corn)", price: "₹150", diet: "veg" },
      { name: "Veg Biryani", price: "₹180", diet: "veg" },
      { name: "Egg Biryani", price: "₹190", diet: "nonveg" },
      { name: "Chicken Biryani", price: "₹220", diet: "nonveg" },
      { name: "Biryani Rice", price: "₹130", diet: "neutral" },
    ],
  },
  {
    name: "RAITA",
    items: [
      {
        name: "Raita (Plain / Mix / Boondi)",
        price: "₹60 / ₹70 / ₹70",
        diet: "veg",
      },
      { name: "Plain Curd", price: "₹50", diet: "veg" },
    ],
  },
  {
    name: "TANDOORI",
    priceLabel: "Full price",
    items: [
      { name: "Paneer Tikka", price: "₹240", diet: "veg" },
      { name: "Paneer Tikka Kali Mirch", price: "₹260", diet: "veg" },
      { name: "Achari Paneer Tikka", price: "₹260", diet: "veg" },
      { name: "Malai Paneer Tikka", price: "₹260", diet: "veg" },
      { name: "Soya Chap Malai", price: "₹190", diet: "veg" },
      { name: "Afgani Soya Chap", price: "₹190", diet: "veg" },
      { name: "Tandoori Soya Chap", price: "₹170", diet: "veg" },
      { name: "Chicken Tikka", price: "₹250", diet: "nonveg" },
      { name: "Chicken Tikka Kali Mirchi", price: "₹260", diet: "nonveg" },
      { name: "Chicken Malai Tikka", price: "₹260", diet: "nonveg" },
      { name: "Chicken Chatkara Tikka", price: "₹260", diet: "nonveg" },
      { name: "Chicken Banjara Tikka", price: "₹280", diet: "nonveg" },
      { name: "Afgani Chicken", price: "₹250 / ₹420", diet: "nonveg" },
      { name: "Tandoori Chicken", price: "₹240 / ₹400", diet: "nonveg" },
      { name: "Chicken Seekh Kabab", price: "₹200", diet: "nonveg" },
    ],
  },
  {
    name: "BREAD",
    items: [
      { name: "Tawa Roti", price: "₹15 / ₹16", diet: "veg" },
      { name: "Tandoori Roti", price: "₹13 / ₹15", diet: "veg" },
      {
        name: "Naan (Plain / Butter / Garlic / Mint)",
        price: "₹30 / ₹35 / ₹40 / ₹40",
        diet: "veg",
      },
      {
        name: "Paratha (Aloo / Pyaaz / Mix / Paneer)",
        price: "₹50 / ₹50 / ₹60 / ₹70",
        diet: "veg",
      },
      { name: "Lachcha Paratha", price: "₹35", diet: "veg" },
      {
        name: "Kulcha (Aloo / Pyaaz / Mix / Paneer)",
        price: "₹55 / ₹55 / ₹70 / ₹80",
        diet: "veg",
      },
      { name: "Missi Roti", price: "₹35", diet: "veg" },
      { name: "Mint Parantha", price: "₹40", diet: "veg" },
      { name: "Rumali Roti", price: "₹16", diet: "veg" },
    ],
  },
  {
    name: "DESSERT",
    items: [
      { name: "Rassmalai (1 pc)", price: "₹60", diet: "veg" },
      { name: "Gulab Jamun (1 pc)", price: "₹25", diet: "veg" },
    ],
  },
  {
    name: "DRINK",
    items: [
      { name: "Water", price: "MRP", diet: "neutral" },
      { name: "Soft Drink", price: "MRP", diet: "neutral" },
    ],
  },
  {
    name: "THALI",
    items: [
      {
        name: "Veg Thali",
        price: "₹150",
        diet: "veg",
        note: "Sabji + Dal + Paneer Gravy, Rice + Roti + Rayta + Salad & Pickle | Packing ₹10 Extra",
      },
      {
        name: "Non-Veg Thali",
        price: "₹230",
        diet: "nonveg",
        note: "Sabji, Chicken Curry + Rice, Roti + Rayta + Salad & Pickle | Packing ₹10 Extra",
      },
    ],
  },
];

// ── Chinese Menu Data ─────────────────────────────────────────────────────────
const chineseMenu: MenuCategory[] = [
  {
    name: "SOUP",
    items: [
      { name: "Tomato Soup", price: "₹70", diet: "veg" },
      {
        name: "Hot & Sour Soup (Veg / Non-Veg)",
        price: "₹80",
        diet: "neutral",
      },
      { name: "Mushroom Soup", price: "₹80", diet: "veg" },
      { name: "Manchow Soup (Veg / Non-Veg)", price: "₹90", diet: "neutral" },
      { name: "Chicken Soup", price: "₹90", diet: "nonveg" },
    ],
  },
  {
    name: "STARTER",
    priceLabel: "Half / Full",
    items: [
      { name: "Crispy Corn", price: "₹100 / ₹150", diet: "veg" },
      { name: "Chilli Paneer", price: "₹140 / ₹250", diet: "veg" },
      { name: "Chilli Mushroom", price: "₹140 / ₹250", diet: "veg" },
      { name: "Chilli Chap", price: "₹130 / ₹220", diet: "veg" },
      { name: "Chilli Chicken", price: "₹150 / ₹260", diet: "nonveg" },
      { name: "Chicken Nuggets", price: "₹80 / ₹150", diet: "nonveg" },
      { name: "Chicken 65", price: "₹150 / ₹260", diet: "nonveg" },
      { name: "Paneer Salt & Pepper", price: "₹120 / ₹200", diet: "veg" },
      { name: "Mushroom Salt & Pepper", price: "₹120 / ₹200", diet: "veg" },
      { name: "Chicken Salt & Pepper", price: "₹140 / ₹230", diet: "nonveg" },
      { name: "Shezwan Paneer", price: "₹150 / ₹240", diet: "veg" },
      { name: "Shezwan Chicken", price: "₹160 / ₹260", diet: "nonveg" },
    ],
  },
  {
    name: "POTATO",
    priceLabel: "Half / Full",
    items: [
      { name: "French Fries", price: "₹60 / ₹100", diet: "veg" },
      { name: "Peri Peri French Fries", price: "₹60 / ₹100", diet: "veg" },
      { name: "Potato Wedges", price: "₹80 / ₹150", diet: "veg" },
      { name: "Chilli Potato", price: "₹90 / ₹140", diet: "veg" },
      { name: "Honey Chilli Potato", price: "₹100 / ₹150", diet: "veg" },
    ],
  },
  {
    name: "ROLLS",
    items: [
      { name: "Veg Spring Roll (2 pcs)", price: "₹90", diet: "veg" },
      { name: "Paneer Kathi Roll", price: "₹110", diet: "veg" },
      { name: "Egg Kathi Roll", price: "₹110", diet: "nonveg" },
      { name: "Chicken Kathi Roll", price: "₹110", diet: "nonveg" },
    ],
  },
  {
    name: "NOODLES",
    priceLabel: "Half / Full",
    items: [
      { name: "Veg Noodles", price: "₹70 / ₹110", diet: "veg" },
      { name: "Chilli Garlic Noodles", price: "₹80 / ₹130", diet: "veg" },
      { name: "Veg Hakka Noodles", price: "₹90 / ₹140", diet: "veg" },
      { name: "Singapuri Noodles", price: "₹90 / ₹140", diet: "veg" },
      { name: "Paneer Noodles", price: "₹90 / ₹140", diet: "veg" },
      { name: "Egg Noodles", price: "₹80 / ₹130", diet: "nonveg" },
      { name: "Chicken Noodles", price: "₹90 / ₹140", diet: "nonveg" },
      { name: "Chicken Hakka", price: "₹110 / ₹150", diet: "nonveg" },
      { name: "Veg Schezwan Noodles", price: "₹80 / ₹120", diet: "veg" },
      { name: "Paneer Schezwan Noodles", price: "₹100 / ₹150", diet: "veg" },
      {
        name: "Chicken Schezwan Noodles",
        price: "₹100 / ₹150",
        diet: "nonveg",
      },
    ],
  },
  {
    name: "RICE",
    priceLabel: "Half / Full | Chilli Garlic ₹10 Extra",
    items: [
      { name: "Veg Fried Rice", price: "₹80 / ₹140", diet: "veg" },
      { name: "Paneer Fried Rice", price: "₹100 / ₹160", diet: "veg" },
      { name: "Egg Fried Rice", price: "₹100 / ₹150", diet: "nonveg" },
      { name: "Chicken Fried Rice", price: "₹100 / ₹160", diet: "nonveg" },
      { name: "Veg Schezwan Rice", price: "₹90 / ₹150", diet: "veg" },
      { name: "Paneer Schezwan Rice", price: "₹110 / ₹170", diet: "veg" },
      { name: "Chicken Schezwan Rice", price: "₹110 / ₹170", diet: "nonveg" },
      { name: "Egg Schezwan Rice", price: "₹110 / ₹160", diet: "nonveg" },
    ],
  },
  {
    name: "MOMOS",
    priceLabel: "Half / Full | Fry/Butter ₹10 Extra",
    items: [
      { name: "Veg Momos", price: "₹60 / ₹90", diet: "veg" },
      { name: "Paneer Momos", price: "₹80 / ₹120", diet: "veg" },
      { name: "Chicken Momos", price: "₹80 / ₹120", diet: "nonveg" },
      { name: "Veg Tandoori Momos", price: "₹160", diet: "veg" },
      { name: "Paneer Tandoori Momos", price: "₹180", diet: "veg" },
      { name: "Chicken Tandoori Momos", price: "₹180", diet: "nonveg" },
      { name: "Veg Kurkure Momos", price: "₹90 / ₹150", diet: "veg" },
      { name: "Paneer Kurkure Momos", price: "₹100 / ₹160", diet: "veg" },
      { name: "Chicken Kurkure Momos", price: "₹100 / ₹160", diet: "nonveg" },
      { name: "Veg Momos Gravy", price: "₹150", diet: "veg" },
      { name: "Paneer Momos Gravy", price: "₹170", diet: "veg" },
      { name: "Chicken Momos Gravy", price: "₹170", diet: "nonveg" },
      { name: "Veg Momos Malai", price: "₹170", diet: "veg" },
      { name: "Paneer Momos Malai", price: "₹190", diet: "veg" },
      { name: "Chicken Momos Malai", price: "₹190", diet: "nonveg" },
    ],
  },
  {
    name: "MANCHURIAN",
    priceLabel: "Half / Full",
    items: [{ name: "Veg Manchurian", price: "₹90 / ₹160", diet: "veg" }],
  },
  {
    name: "CHINESE COMBO",
    items: [
      {
        name: "Veg Combo",
        price: "₹250",
        diet: "veg",
        note: "Rice/Noodles + Manchurian + Spring Roll + Cold Drinks 250ml",
      },
      {
        name: "Non-Veg Combo",
        price: "₹350",
        diet: "nonveg",
        note: "Chicken Fried Rice/Noodles + Chilli Chicken + Spring Roll + Cold Drinks 250ml",
      },
    ],
  },
];

// ── Diet Indicator ────────────────────────────────────────────────────────────
function DietDot({ diet }: { diet: DietType }) {
  if (diet === "neutral") return null;
  const color = diet === "veg" ? "#22c55e" : "#ef4444";
  return (
    <span
      className="inline-block w-3 h-3 rounded-sm flex-shrink-0 mt-0.5 relative"
      style={{ border: `2px solid ${color}` }}
    >
      <span
        className="block absolute inset-0 m-auto w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
    </span>
  );
}

// ── Menu Category ─────────────────────────────────────────────────────────────
function MenuCategorySection({
  category,
  index,
}: { category: MenuCategory; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="mb-8"
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="h-6 w-1 rounded-full"
          style={{ backgroundColor: "#F36B21" }}
        />
        <h3
          className="text-sm font-bold tracking-widest uppercase"
          style={{ color: "#F36B21" }}
        >
          {category.name}
        </h3>
        {category.priceLabel && (
          <span className="text-xs" style={{ color: "#A7B0B8" }}>
            ({category.priceLabel})
          </span>
        )}
      </div>
      <div
        className="rounded-xl overflow-hidden"
        style={{ backgroundColor: "#2A3035", border: "1px solid #343B41" }}
      >
        {category.items.map((item, i) => (
          <div
            key={item.name}
            className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-white/5"
            style={{
              borderBottom:
                i < category.items.length - 1 ? "1px solid #343B41" : "none",
            }}
          >
            <DietDot diet={item.diet} />
            <div className="flex-1 min-w-0">
              <span
                className="text-sm font-medium"
                style={{ color: "#F2F4F6" }}
              >
                {item.name}
              </span>
              {item.note && (
                <p className="text-xs mt-0.5" style={{ color: "#A7B0B8" }}>
                  {item.note}
                </p>
              )}
            </div>
            <span
              className="text-sm font-bold flex-shrink-0"
              style={{ color: "#F2F4F6" }}
            >
              {item.price}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ── Nav links ─────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  {
    label: "HOME",
    id: "home",
    tab: undefined as "indian" | "chinese" | undefined,
  },
  { label: "INDIAN MENU", id: "menu", tab: "indian" as const },
  { label: "CHINESE MENU", id: "menu", tab: "chinese" as const },
  { label: "CONTACT", id: "contact", tab: undefined },
];

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"indian" | "chinese">("indian");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNavClick = (id: string, tab?: "indian" | "chinese") => {
    if (tab) setActiveTab(tab);
    setMobileMenuOpen(false);
    setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
  };

  const currentYear = new Date().getFullYear();

  return (
    <div
      className="min-h-screen font-poppins"
      style={{ backgroundColor: "#1F2326", color: "#F2F4F6" }}
    >
      {/* ── Header ──────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "#171A1D" : "rgba(23,26,29,0.95)",
          borderBottom: scrolled
            ? "1px solid #343B41"
            : "1px solid transparent",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="text-xl font-black tracking-tight uppercase cursor-pointer"
            style={{ color: "#F36B21", background: "none", border: "none" }}
            data-ocid="nav.link"
          >
            CHILLI 🔥 CHATKA
          </button>

          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNavClick(link.id, link.tab)}
                className="text-xs font-semibold tracking-widest uppercase transition-colors hover:text-orange-400"
                style={{ color: "#A7B0B8", background: "none", border: "none" }}
                data-ocid="nav.link"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all hover:opacity-90"
              style={{ backgroundColor: "#F36B21", color: "#171A1D" }}
              data-ocid="nav.primary_button"
            >
              ORDER NOW
            </button>
          </nav>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: "#F2F4F6" }}
            data-ocid="nav.toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                backgroundColor: "#171A1D",
                borderTop: "1px solid #343B41",
              }}
              className="md:hidden overflow-hidden"
            >
              <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <button
                    type="button"
                    key={link.label}
                    onClick={() => handleNavClick(link.id, link.tab)}
                    className="text-left text-sm font-semibold py-2 tracking-wider uppercase"
                    style={{
                      color: "#A7B0B8",
                      background: "none",
                      border: "none",
                    }}
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="mt-2 py-3 rounded-full text-sm font-bold tracking-wider uppercase"
                  style={{ backgroundColor: "#F36B21", color: "#171A1D" }}
                  data-ocid="nav.primary_button"
                >
                  ORDER NOW
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-chilli-chatka.dim_1400x700.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(23,26,29,0.75) 0%, rgba(31,35,38,0.85) 50%, rgba(31,35,38,1) 100%)",
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold tracking-widest uppercase mb-4"
            style={{ color: "#F36B21" }}
          >
            ✦ Welcome to ✦
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-6xl sm:text-7xl md:text-8xl font-black uppercase tracking-tighter mb-4"
            style={{
              color: "#F36B21",
              textShadow: "0 0 60px rgba(243,107,33,0.5)",
            }}
          >
            CHILLI
            <br />
            CHATKA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl font-semibold mb-3"
            style={{ color: "#F2F4F6" }}
          >
            Authentic Indian & Chinese Flavors
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base mb-10"
            style={{ color: "#A7B0B8" }}
          >
            Dine in or get it delivered to your door
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection("menu")}
              className="px-8 py-4 rounded-full text-sm font-bold tracking-wider uppercase transition-all hover:scale-105"
              style={{
                backgroundColor: "#F36B21",
                color: "#171A1D",
                boxShadow: "0 0 30px rgba(243,107,33,0.4)",
              }}
              data-ocid="hero.primary_button"
            >
              🍽 Explore Menu
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 rounded-full text-sm font-bold tracking-wider uppercase border-2 transition-all hover:bg-white/10"
              style={{ borderColor: "#F36B21", color: "#F36B21" }}
              data-ocid="hero.secondary_button"
            >
              📞 Contact Us
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <ChevronDown
              size={28}
              className="animate-bounce"
              style={{ color: "#F36B21" }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── Delivery Banner ──────────────────────────────────────────── */}
      <section
        className="py-5 text-center font-bold tracking-wider text-sm sm:text-base"
        style={{ backgroundColor: "#F36B21", color: "#171A1D" }}
        data-ocid="delivery.banner"
      >
        🚀 FREE HOME DELIVERY — Minimum Order ₹300 | Up to 2 KM
      </section>

      {/* ── Menu Section ─────────────────────────────────────────────── */}
      <section id="menu" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p
              className="text-xs font-bold tracking-widest uppercase mb-2"
              style={{ color: "#F36B21" }}
            >
              What We Serve
            </p>
            <h2
              className="text-4xl sm:text-5xl font-black uppercase tracking-tight"
              style={{ color: "#F2F4F6" }}
            >
              OUR MENU
            </h2>
            <div
              className="mx-auto mt-4 h-1 w-16 rounded-full"
              style={{ backgroundColor: "#F36B21" }}
            />
          </motion.div>

          <div
            className="flex rounded-xl p-1 mb-10 mx-auto max-w-xs"
            style={{ backgroundColor: "#171A1D", border: "1px solid #343B41" }}
            data-ocid="menu.tab"
          >
            {(["indian", "chinese"] as const).map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="flex-1 py-2.5 rounded-lg text-sm font-bold transition-all"
                style={
                  activeTab === tab
                    ? { backgroundColor: "#F36B21", color: "#171A1D" }
                    : { color: "#A7B0B8" }
                }
                data-ocid={`menu.${tab}.tab`}
              >
                {tab === "indian" ? "🍛 Indian" : "🍜 Chinese"}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: activeTab === "indian" ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-6 mb-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-3 h-3 rounded-sm border-2 border-green-500 relative">
                    <span className="block absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-green-500" />
                  </span>
                  <span className="text-xs" style={{ color: "#A7B0B8" }}>
                    Vegetarian
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block w-3 h-3 rounded-sm border-2 border-red-500 relative">
                    <span className="block absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-red-500" />
                  </span>
                  <span className="text-xs" style={{ color: "#A7B0B8" }}>
                    Non-Vegetarian
                  </span>
                </div>
              </div>
              {(activeTab === "indian" ? indianMenu : chineseMenu).map(
                (cat, i) => (
                  <MenuCategorySection
                    key={cat.name}
                    category={cat}
                    index={i}
                  />
                ),
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── Contact Section ──────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-20 px-4"
        style={{ backgroundColor: "#171A1D" }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p
              className="text-xs font-bold tracking-widest uppercase mb-2"
              style={{ color: "#F36B21" }}
            >
              Get In Touch
            </p>
            <h2
              className="text-4xl sm:text-5xl font-black uppercase tracking-tight"
              style={{ color: "#F2F4F6" }}
            >
              FIND US
            </h2>
            <div
              className="mx-auto mt-4 h-1 w-16 rounded-full"
              style={{ backgroundColor: "#F36B21" }}
            />
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: <MapPin size={28} />,
                title: "Visit Us",
                lines: [
                  "Shop No A-11, Shyam Vihar Phase II",
                  "Main, Dwarka Goyla Dairy Rd",
                  "Najafgarh, Delhi - 110043",
                ],
              },
              {
                icon: <Phone size={28} />,
                title: "Call Us",
                lines: ["09310503400"],
              },
              {
                icon: <Clock size={28} />,
                title: "Hours",
                lines: ["Mon – Sun", "11:00 AM – 10:30 PM"],
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-6 text-center"
                style={{
                  backgroundColor: "#2A3035",
                  border: "1px solid #343B41",
                }}
              >
                <div
                  className="mx-auto mb-4 w-14 h-14 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(243,107,33,0.15)",
                    color: "#F36B21",
                  }}
                >
                  {card.icon}
                </div>
                <h3
                  className="font-bold text-lg uppercase tracking-wide mb-2"
                  style={{ color: "#F2F4F6" }}
                >
                  {card.title}
                </h3>
                {card.lines.map((line) => (
                  <p
                    key={line}
                    className="text-sm"
                    style={{ color: "#A7B0B8" }}
                  >
                    {line}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div
              className="inline-block rounded-2xl px-10 py-8"
              style={{
                backgroundColor: "#2A3035",
                border: "1px solid #343B41",
              }}
            >
              <Flame
                size={40}
                style={{ color: "#F36B21" }}
                className="mx-auto mb-4"
              />
              <h3
                className="text-2xl font-black uppercase mb-2"
                style={{ color: "#F2F4F6" }}
              >
                Ready to Order?
              </h3>
              <p className="text-sm mb-6" style={{ color: "#A7B0B8" }}>
                Call us or walk in — we love seeing you!
              </p>
              <button
                type="button"
                onClick={() => scrollToSection("menu")}
                className="px-8 py-3 rounded-full text-sm font-bold tracking-wider uppercase transition-all hover:scale-105"
                style={{
                  backgroundColor: "#F36B21",
                  color: "#171A1D",
                  boxShadow: "0 0 20px rgba(243,107,33,0.3)",
                }}
                data-ocid="contact.primary_button"
              >
                🍽 View Full Menu
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer
        className="py-8 px-4 text-center"
        style={{ backgroundColor: "#0F1214", borderTop: "1px solid #343B41" }}
      >
        <div className="max-w-4xl mx-auto">
          <p
            className="text-lg font-black uppercase tracking-tight mb-1"
            style={{ color: "#F36B21" }}
          >
            CHILLI 🔥 CHATKA
          </p>
          <p className="text-xs mb-4" style={{ color: "#A7B0B8" }}>
            Authentic Indian & Chinese Flavors
          </p>
          <div
            className="border-t pt-4 text-xs"
            style={{ borderColor: "#343B41", color: "#A7B0B8" }}
          >
            <p>© {currentYear} Chilli Chatka. All rights reserved.</p>
            <p className="mt-1">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-orange-400 transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
