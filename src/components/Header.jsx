import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Gallery", to: "/gallery" },
  { label: "Team", to: "/team" },
  { label: "Newsletter", to: "/newsletter" },
];

const aboutLinks = [
  { label: "Overview", to: "/about" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Founder", to: "/about#foundersBlock" },
];

const itemVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 + index * 0.04, duration: 0.32, ease: "easeOut" },
  }),
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setAboutOpen(false);
  }, [location.pathname, location.hash]);

  const isActive = (to) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed left-0 right-0 top-0 z-[120] px-3 pt-3 sm:px-5"
    >
      <nav
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "border-slate-200/80 bg-white/90 shadow-[0_18px_60px_rgba(15,35,50,0.14)] backdrop-blur-xl"
            : "border-white/20 bg-white/75 shadow-[0_12px_40px_rgba(15,35,50,0.08)] backdrop-blur-xl"
        }`}
      >
        <Link to="/" className="group flex items-center gap-3">
          <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-slate-950">
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(45,212,191,0.55),transparent_45%)]" />
            <img src="/logo.png" alt="VJ Data Questers" className="relative h-8 w-8 object-contain" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-black tracking-[0.18em] text-slate-950">VJDQ</span>
            <span className="hidden text-xs font-semibold text-slate-500 sm:block">Data Questers</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link, index) =>
            link.to === "/about" ? (
              <div
                key={link.to}
                className="relative"
                onMouseEnter={() => setAboutOpen(true)}
                onMouseLeave={() => setAboutOpen(false)}
              >
                <NavLinkItem active={isActive("/about") || isActive("/testimonials")} index={index}>
                  {link.label}
                </NavLinkItem>
                <AnimatePresence>
                  {aboutOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute left-1/2 top-full mt-3 w-48 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-2 shadow-[0_22px_60px_rgba(15,35,50,0.18)]"
                    >
                      {aboutLinks.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={link.to} to={link.to}>
                <NavLinkItem active={isActive(link.to)} index={index}>{link.label}</NavLinkItem>
              </Link>
            )
          )}
        </div>

        <Link
          to="/events"
          className="hidden rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-slate-950/15 transition hover:-translate-y-0.5 hover:bg-slate-800 lg:block"
        >
          Explore Events
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-[0_24px_70px_rgba(15,35,50,0.18)] backdrop-blur-xl md:hidden"
          >
            {[...navLinks, { label: "Testimonials", to: "/testimonials" }].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block rounded-xl px-4 py-3 text-sm font-bold transition ${
                  isActive(link.to) ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLinkItem({ active, index, children }) {
  return (
    <motion.span
      custom={index}
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      className={`relative block rounded-xl px-3 py-2 text-sm font-bold transition ${
        active ? "text-slate-950" : "text-slate-500 hover:text-slate-950"
      }`}
    >
      {children}
      {active && (
        <motion.span
          layoutId="nav-active-pill"
          className="absolute inset-x-2 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-teal-500 to-sky-500"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
    </motion.span>
  );
}
