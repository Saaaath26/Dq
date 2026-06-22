import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../clip-art.css";
import { useSearchParams } from "react-router-dom";
import events from "../data/events.js";
import Reveal from "../components/Reveal.jsx";

const EventCard = ({ event }) => {
  const navigate = useNavigate();
  const tagColors = {
    Workshop: "bg-teal-50 text-teal-700 ring-teal-200",
    Hackathon: "bg-sky-50 text-sky-700 ring-sky-200",
    "Technical Fest": "bg-indigo-50 text-indigo-700 ring-indigo-200",
    "Fun Event": "bg-amber-50 text-amber-800 ring-amber-200",
    Competition: "bg-violet-50 text-violet-700 ring-violet-200",
    "Limited Registrations": "bg-rose-50 text-rose-700 ring-rose-200",
  };

  return (
    <motion.div
      className="kinetic-panel h-full cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-[0_24px_70px_rgba(15,35,50,0.12)]"
      whileHover={{ y: -10, scale: 1.018 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      onClick={() => {
        if (event.link.startsWith("http")) {
          window.open(event.link, "_blank"); // or use window.location.href
        } else {
          navigate(event.link); // for internal routes
        }
      }}
    >
      <div className="relative overflow-hidden">
        <motion.img
          src={event.image}
          style={{ maxWidth: "100%" }}
          alt={event.name}
          draggable={false}
          className="h-64 w-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/45 to-transparent" />
      </div>

      <div className="p-5">
        <div className="mb-4 flex w-full flex-row gap-2 overflow-x-auto small-scrollbar-y">
          {event.event_tags.map((obj, index) => (
            <div
              key={index}
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ${
                tagColors[obj] || "bg-slate-50 text-slate-700 ring-slate-200"
              }`}
            >
              {obj}
            </div>
          ))}
        </div>
        <h2 className="mb-2 text-2xl font-black text-slate-950">{event.name}</h2>
        <p className="text-sm font-bold text-teal-700">{event.date}</p>
        <p className="mt-3 line-clamp-4 text-base leading-7 text-slate-600">{event.description}</p>
      </div>
    </motion.div>
  );
};

export default function Events() {
  const recentYear = Object.keys(events.past)[0];
  const [pastevents, setPastevents] = useState(events.past[recentYear]);
  const [year, setyear] = useState(recentYear.slice(1));

  const [searchParams, setSearchParams] = useSearchParams();
  const pastEventsYear = searchParams.get("pastEventsYear");

  useEffect(() => {
    if (pastEventsYear && events.past[`e${pastEventsYear}`]) {
      setPastevents(events.past[`e${pastEventsYear}`]);
      setyear(pastEventsYear);
    }
  }, [pastEventsYear]);

  const handleYearChange = (e) => {
    setPastevents(events.past[e]);
    setSearchParams({ pastEventsYear: e.slice(1) });
    setyear(e.slice(1));
  };

  return (
    <div className="creative-page-shell">
      {/*Event highlights*/}
      <section className="relative flex min-h-[56vh] items-center justify-center overflow-hidden bg-slate-950 px-4 pt-24 sm:px-6 md:px-8">
        <div className="absolute left-[-8rem] top-10 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="absolute right-[-10rem] bottom-[-6rem] h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="page-orbit right-10 top-24 opacity-40" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative w-full max-w-5xl pb-10 pt-10 text-center"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-teal-300">Events</p>
          <h1 className="pb-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
            Workshops, hackathons, and technical experiences.
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Explore the programs VJDQ has hosted to help students learn, compete, and build together.
          </p>
        </motion.div>
      </section>
      {/* Display by year */}
      <div className="relative mx-auto mb-20 h-full max-w-7xl px-4 py-10">
        <div className="w-full">
          <div className="pt-6">
            {/* Upcoming events */}
            {events.upcoming.length !== 0 && (
              <>
                <h2 className="mb-7 text-center text-4xl font-black text-slate-950">
                  Upcoming Events
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
                  {events.upcoming.map((event, index) => (
                    <Reveal key={index}>
                      <EventCard event={event} />
                    </Reveal>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col flex-wrap gap-5">
            <div className="text-center">
              <span className="section-kicker">Archive</span>
              <h2 className="mt-3 text-center text-4xl font-black text-slate-950">Our Events</h2>
            </div>
            <div className="flex flex-row flex-wrap justify-center gap-3">
              {Object.keys(events.past).map((eventyear) => (
                <button
                  key={eventyear}
                  className={`rounded-xl border px-5 py-2 text-base font-bold transition ${
                    year.toString() === eventyear.slice(1)
                      ? "border-slate-950 bg-slate-950 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:text-teal-700"
                  }`}
                  onClick={() => handleYearChange(eventyear)}
                >
                  {eventyear.slice(1)}
                </button>
              ))}
            </div>
            {Object.keys(pastevents).length === 0 ? (
              <p>No events in year {year}</p>
            ) : (
              <>
                {/* Past events */}
                <h2 className="text-2xl font-black text-slate-900">Events of {year}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
                  {pastevents.map((event, index) => (
                    <Reveal key={index}>
                      <EventCard event={event} />
                    </Reveal>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {/* category section */}
      {/* <div className="max-w-5xl md:max-w-[90%] h-full mb-20 my-4 mx-auto px-4 border border-black">
        <h1></h1>
      </div> */}
    </div>
  );
}
