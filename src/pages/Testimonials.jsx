import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import testimonials from "../data/testimonial.js";
import Reveal from "../components/Reveal.jsx";

export default function Testimonials() {
  const facultyTestimonials = testimonials.slice(0, 4);
  const alumniTestimonials = testimonials.slice(4);

  return (
    <main className="creative-page-shell min-h-screen px-4 pb-20 pt-28">
      <div className="page-orbit left-[-8rem] top-28 opacity-45" />
      <div className="page-orbit bottom-20 right-[-10rem] opacity-35" />

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative mx-auto max-w-5xl text-center"
      >
        <span className="section-kicker">Testimonials</span>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
          Voices from the VJDQ community.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Faculty coordinators and alumni reflecting on the community, craft, and growth behind VJ Data Questers.
        </p>
      </motion.section>

      <TestimonialSection title="Faculty coordinators" items={facultyTestimonials} />
      <TestimonialSection title="Alumni reflections" items={alumniTestimonials} compact />
    </main>
  );
}

function TestimonialSection({ title, items, compact = false }) {
  return (
    <section className="relative mx-auto mt-16 max-w-7xl">
      <Reveal>
        <div className="mb-7 flex items-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 to-slate-300" />
          <h2 className="text-center text-2xl font-black text-slate-950">{title}</h2>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-300 to-slate-300" />
        </div>
      </Reveal>

      <div className={`grid gap-5 ${compact ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
        {items.map((t, index) => (
          <Reveal key={`${t.name}-${index}`}>
            <motion.article
              className="kinetic-panel motion-card h-full rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur"
              whileHover={{ y: -10, rotate: index % 2 === 0 ? -0.7 : 0.7, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
            >
              <div className="mb-5 flex items-center gap-4">
                <div className="relative">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-20 w-20 rounded-2xl object-cover shadow-lg"
                  />
                  <span className="absolute -bottom-2 -right-2 grid h-9 w-9 place-items-center rounded-xl bg-slate-950 text-teal-300 shadow-xl">
                    <Quote size={18} />
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-950">{t.name}</h3>
                  <p className="text-sm font-bold text-teal-700">{t.role}</p>
                </div>
              </div>
              <p className={`${compact ? "max-h-48 overflow-y-auto pr-2 small-scrollbar" : ""} text-base leading-8 text-slate-600`}>
                {t.statement}
              </p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
