import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarDays, GraduationCap, Sparkles, Users } from "lucide-react";
import Carousel from "../components/Carousel";
import Reveal from "../components/Reveal";
import { whatwedo } from "../data/whatwedo";
import { faculty } from "../data/team";
import "../clip-art.css";

const stats = [
  { value: "500+", label: "Members", detail: "students and alumni in the community" },
  { value: "50+", label: "Events", detail: "workshops, competitions, and fests" },
  { value: "3+", label: "Years", detail: "of student-led data science work" },
];

const highlights = [
  {
    icon: GraduationCap,
    title: "Hands-on learning",
    body: "Workshops and guided sessions that turn data science concepts into usable skills.",
  },
  {
    icon: CalendarDays,
    title: "Signature events",
    body: "Hackathons, technical fests, and challenges built for students who like solving real problems.",
  },
  {
    icon: Users,
    title: "Strong community",
    body: "Faculty, coordinators, alumni, and student teams working together across batches.",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const heroFrames = [
  { src: "/home-1.jpg", label: "Hackathons", className: "left-0 top-8 w-52 rotate-[-10deg]" },
  { src: "/home-3.jpg", label: "Workshops", className: "right-0 top-0 w-56 rotate-[8deg]" },
  { src: "/home-4.png", label: "Community", className: "bottom-0 left-16 w-64 rotate-[3deg]" },
];

const motionHighlights = [
  "workshops",
  "hackathons",
  "LLMs",
  "cloud",
  "visualization",
  "system design",
  "technical fests",
  "alumni",
];

export default function Home() {
  const coordinators = faculty || [];
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, 120]);
  const heroScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.94]);
  const reelX = useTransform(scrollYProgress, [0.08, 0.55], ["0%", "-18%"]);

  return (
    <main className="overflow-hidden bg-[#f5f9fc] text-slate-950">
      <section className="relative min-h-screen px-4 pt-28 sm:px-6 lg:px-8">
        <div className="cinematic-aurora absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.92)_0%,rgba(240,249,250,0.74)_45%,rgba(225,245,247,0.88)_100%)]" />
        <div className="animated-grid absolute inset-0 opacity-[0.35]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/70 to-transparent" />
        <motion.div
          aria-hidden="true"
          className="absolute left-1/2 top-28 h-[620px] w-[620px] -translate-x-1/2 rounded-full border border-teal-500/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute right-[-8rem] top-32 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl"
          animate={{ y: [0, 28, 0], x: [0, -18, 0], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="absolute hidden h-2 w-2 rounded-full bg-teal-400/60 shadow-[0_0_24px_rgba(45,212,191,0.8)] md:block"
            style={{ left: `${12 + i * 18}%`, top: `${24 + (i % 3) * 18}%` }}
            animate={{ y: [0, -24, 0], opacity: [0.15, 0.8, 0.15], scale: [1, 1.7, 1] }}
            transition={{ duration: 4.5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
          />
        ))}

        <motion.div
          style={{ y: heroY, scale: heroScale }}
          className="relative mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <motion.div variants={container} initial="hidden" animate="visible" className="max-w-3xl">
            <motion.div
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-bold text-teal-700 shadow-sm backdrop-blur"
            >
              <motion.span animate={{ rotate: [0, 18, -10, 0], scale: [1, 1.2, 1] }} transition={{ duration: 2.4, repeat: Infinity }}>
                <Sparkles size={16} />
              </motion.span>
              VNRVJIET Data Science Club
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl"
            >
              <span className="hero-word-reveal inline-block">Data science,</span>{" "}
              <span className="hero-gradient-text inline-block">built through</span>{" "}
              <span className="hero-word-reveal inline-block [animation-delay:180ms]">community.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              VJ Data Questers brings students, faculty, and alumni together through practical workshops,
              hackathons, technical fests, and collaborative learning experiences.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/events"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-base font-bold text-white shadow-xl shadow-slate-950/15 transition hover:-translate-y-1 hover:bg-slate-800"
              >
                Explore Events
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white/85 px-6 py-4 text-base font-bold text-slate-800 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-teal-200 hover:text-teal-700"
              >
                About the Club
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-10 grid gap-3 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="motion-card rounded-2xl border border-white bg-white/80 p-5 shadow-[0_18px_55px_rgba(15,35,50,0.08)] backdrop-blur"
                  whileHover={{ y: -8, rotate: index === 1 ? 1.5 : -1.5, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                >
                  <div className="text-3xl font-black text-slate-950">{stat.value}</div>
                  <div className="mt-1 font-bold text-slate-700">{stat.label}</div>
                  <p className="mt-2 text-sm leading-5 text-slate-500">{stat.detail}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="relative min-h-[520px]"
          >
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-teal-300/25 via-sky-300/20 to-indigo-300/15 blur-3xl" />
            <motion.div
              className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-400/20"
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            />
            {heroFrames.map((frame, index) => (
              <motion.div
                key={frame.src}
                className={`cinema-frame absolute ${frame.className}`}
                initial={{ opacity: 0, y: 45, rotate: 0 }}
                animate={{ opacity: 1, y: [0, -12, 0], rotate: index === 0 ? [-10, -7, -10] : index === 1 ? [8, 5, 8] : [3, 7, 3] }}
                transition={{
                  opacity: { duration: 0.7, delay: 0.35 + index * 0.14 },
                  y: { duration: 5 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 },
                  rotate: { duration: 6 + index, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <img src={frame.src} alt={`${frame.label} at VJ Data Questers`} className="h-52 w-full rounded-[1.5rem] object-cover" />
                <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-t from-slate-950/65 via-transparent to-white/10" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-slate-950 shadow-lg">
                  {frame.label}
                </span>
              </motion.div>
            ))}
            <motion.div
              className="cinema-frame absolute left-1/2 top-1/2 z-10 w-[min(92vw,420px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[2rem]"
              animate={{ y: [0, -14, 0], rotate: [0, 1.2, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <img src="/home-5.jpg" alt="VJ Data Questers event moment" className="h-[440px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/82 via-slate-950/12 to-transparent" />
              <div className="absolute left-0 right-0 top-0 h-24 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.35),transparent)] animate-[shine_4.5s_ease-in-out_infinite]" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-200">Learning in motion</p>
                <h2 className="mt-2 text-3xl font-black">Workshops, competitions, and real student outcomes.</h2>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 py-4 text-white">
        <motion.div style={{ x: reelX }} className="flex min-w-max gap-4 px-4">
          {[...motionHighlights, ...motionHighlights].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="rounded-full border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-black uppercase tracking-[0.18em] text-teal-100"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {highlights.map(({ icon: Icon, title, body }) => (
                <motion.div
                  key={title}
                  className="motion-card group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:shadow-[0_24px_70px_rgba(15,35,50,0.12)]"
                  whileHover={{ y: -12, scale: 1.025 }}
                  transition={{ type: "spring", stiffness: 330, damping: 23 }}
                >
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-black text-slate-950">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{body}</p>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(45,212,191,0.16),transparent_28%),radial-gradient(circle_at_90%_80%,rgba(59,130,246,0.14),transparent_28%)]" />
        <motion.div
          aria-hidden="true"
          className="absolute -right-32 top-20 h-96 w-96 rounded-full border border-white/10"
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{ rotate: { duration: 32, repeat: Infinity, ease: "linear" }, scale: { duration: 8, repeat: Infinity } }}
        />
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-teal-300">What we do</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Focused programs for curious builders.</h2>
              </div>
              <Link to="/events" className="group inline-flex items-center gap-2 font-bold text-teal-200 transition hover:text-white">
                See all events <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whatwedo.map((item, index) => (
              <Reveal key={item.title}>
                <motion.a
                  href={item.example}
                  className="holo-card group block h-full rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur transition hover:border-teal-300/40 hover:bg-white/[0.09]"
                  whileHover={{ y: -12, rotateX: 4, rotateY: index % 2 === 0 ? -4 : 4, scale: 1.025 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <motion.img
                      src={`/${item.imgURL}`}
                      alt={item.title}
                      className="h-16 w-16 rounded-2xl bg-white/95 object-contain p-2"
                      animate={{ y: [0, -6, 0], rotate: [0, 3, 0] }}
                      transition={{ duration: 4 + index * 0.3, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <span className="text-sm font-bold text-white/35">0{index + 1}</span>
                  </div>
                  <h3 className="text-2xl font-black">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">
                    Practical sessions and events designed to help students learn, build, compete, and collaborate.
                  </p>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-teal-700">Glimpses</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Moments from the community.</h2>
              </div>
              <Link to="/gallery" className="group inline-flex items-center gap-2 font-bold text-slate-700 transition hover:text-teal-700">
                Open gallery <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <Reveal>
            <motion.div
              className="motion-card overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-[0_24px_80px_rgba(15,35,50,0.10)]"
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
            >
              <Carousel />
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="motion-card mx-auto max-w-7xl rounded-[2rem] bg-white p-6 shadow-[0_24px_80px_rgba(15,35,50,0.10)] md:p-10">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-teal-700">Coordinators</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Guided by faculty and student leadership.</h2>
              </div>
              <Link to="/team" className="group inline-flex items-center gap-2 font-bold text-slate-700 transition hover:text-teal-700">
                View full team <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {coordinators.slice(0, 3).map((person, index) => (
              <Reveal key={person.name}>
                <motion.div
                  className="group rounded-3xl border border-slate-100 bg-slate-50 p-4 transition hover:bg-white hover:shadow-xl"
                  whileHover={{ y: -12, rotate: index === 1 ? 1.2 : -1.2, scale: 1.025 }}
                  transition={{ type: "spring", stiffness: 330, damping: 24 }}
                >
                  <img
                    src={person.image ? `/teamImages/${person.image}` : "https://picsum.photos/300"}
                    alt={person.name}
                    className="h-72 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="p-3">
                    <h3 className="text-xl font-black text-slate-950">{person.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500">{person.role}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
