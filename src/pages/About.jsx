import Reveal from "../components/Reveal";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import CountUp from "react-countup";

const milestones = [
  { label: "01", title: "Learn", text: "Workshops, talks, and guided sessions for practical data skills." },
  { label: "02", title: "Build", text: "Projects, competitions, and technical showcases where ideas become demos." },
  { label: "03", title: "Lead", text: "Core teams and alumni support the next batch of student leaders." },
];

export default function About() {
  const location = useLocation();
  const counter = {
    mem: 500,
    events: 50,
    core: 60,
    alumni: 50,
  };

  const boxVariants = {
    initial: {
      scale: 1,
    },
    hover: {
      scale: 1.025,
      boxShadow: "0px 48px 100px 0px #110c2e26",
    },
  };

  useEffect(() => {
    if (location.hash) {
      let element = document.getElementById(location.hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }, [location]);

  return (
    <div className="creative-page-shell mx-auto scroll-smooth pt-24">
      <div className="page-orbit left-[-10rem] top-36 opacity-40" />
      <div className="page-orbit right-[-9rem] top-[38rem] opacity-30" />

      {/* Counting Component */}
      <div className="relative mx-auto flex max-w-7xl flex-col justify-start gap-8 px-4 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="section-kicker mb-4">About VJDQ</p>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 lg:text-7xl">
            The hub for data science enthusiasts.
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 sm:text-xl">
            Driving innovation and collaboration through projects, hackathons,
            certifications, and industry insight.
          </p>
        </motion.div>

        <div className="kinetic-panel mx-auto grid w-full grid-cols-2 gap-4 rounded-[2rem] bg-slate-950 p-6 shadow-[0_24px_80px_rgba(15,35,50,0.18)] md:grid-cols-4 lg:w-10/12">
          <div className="text-center">
            <CountUp
              className="text-5xl font-black text-white sm:text-6xl"
              end={counter.mem}
              duration={9}
              suffix="+"
            />
            <p className="text-sm font-semibold text-slate-300 sm:text-base">Members</p>
          </div>
          <div className="text-center">
            <CountUp
              className="text-5xl font-black text-white sm:text-6xl"
              end={counter.events}
              duration={9}
              suffix="+"
            />
            <p className="text-sm font-semibold text-slate-300 sm:text-base">Events</p>
          </div>
          <div className="text-center">
            <CountUp
              className="text-5xl font-black text-white sm:text-6xl"
              end={counter.core}
              duration={9}
              suffix="+"
            />
            <p className="text-sm font-semibold text-slate-300 sm:text-base">Core members</p>
          </div>
          <div className="text-center">
            <CountUp
              className="text-5xl font-black text-white sm:text-6xl"
              end={counter.alumni}
              duration={9}
              suffix="+"
            />
            <p className="text-sm font-semibold text-slate-300 sm:text-base">Alumni</p>
          </div>
        </div>

        <motion.div
          className="m-auto my-4 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm"
          variants={boxVariants}
          initial="initial"
          whileHover="hover"
          whileTap="hover"
        >
          <p className="font-bold text-slate-700">Follow us on</p>
          <div className="flex flex-row gap-4 justify-evenly items-center">
            <a
              href="https://www.linkedin.com/company/vj-data-questers/"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="https://img.icons8.com/?size=100&id=xuvGCOXi8Wyg&format=png&color=000000"
                className="w-10"
                alt=""
              />
            </a>
            <a
              href="https://www.instagram.com/vjdataquesters.club/"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="https://img.icons8.com/?size=100&id=Xy10Jcu1L2Su&format=png&color=000000"
                className="w-10"
                alt=""
              />
            </a>
            <a
              href="mailto:vjdataquesters@gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="https://img.icons8.com/?size=100&id=P7UIlhbpWzZm&format=png&color=000000"
                className="w-10"
                alt=""
              />
            </a>
          </div>
        </motion.div>
      </div>

      <section className="relative mx-auto max-w-7xl px-4 pb-10">
        <div className="grid gap-4 md:grid-cols-3">
          {milestones.map((item, index) => (
            <Reveal key={item.title}>
              <motion.div
                className="motion-card kinetic-panel h-full rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm"
                whileHover={{ y: -10, scale: 1.018 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
              >
                <p className="text-sm font-black text-teal-700">{item.label}</p>
                <h3 className="mt-3 text-2xl font-black text-slate-950">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                <div className="mt-6 h-1 rounded-full bg-gradient-to-r from-teal-400 to-sky-400" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About us */}
      <div className="relative flex flex-col items-center px-4 pt-2">
        <div
          className="kinetic-panel mb-5 max-w-7xl rounded-[2rem] border border-slate-200 bg-white/90 p-7 shadow-sm"
        >
          <h2 className="text-3xl font-black text-slate-950">
            About us
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg lg:text-justify">
            Welcome to our Data Science Club, the premier hub for data science
            enthusiasts at our college. Established with the vision of driving
            innovation and collaboration, our club serves as the central point
            for all data science-related activities on campus. We provide
            comprehensive guidance on projects, offer certifications for both
            students and faculty, and keep our members informed about the
            latest industry trends and real-world applications of data
            science.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg lg:text-justify">
            Our club hosts a variety of events, including expert-led guest
            lectures, hands-on workshops, and collaborative projects, ensuring
            a dynamic and engaging learning environment. By fostering strong
            connections with industry leaders, we bridge the gap between
            academic knowledge and practical experience, preparing our members
            to excel in the ever-evolving field of data science. Join us in
            our mission to uphold the highest standards of academic and
            technical integrity, and be part of a community dedicated to
            shaping the future of data science.
          </p>
        </div>

        <div className="mb-6 flex max-w-7xl flex-col gap-4 sm:flex-row">
          <div
            className="motion-card kinetic-panel w-full rounded-[2rem] border border-slate-200 bg-white/90 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:w-1/2"
          >
            <h2 className="text-3xl font-black text-slate-950">
              Vision
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg lg:text-justify">
              To be the foremost hub for Data Science excellence, continually
              driving innovation and collaboration within our college
              community. We strive to create an environment where students and
              faculty can engage deeply with cutting-edge research and
              practical applications of Data Science. By fostering strong
              connections with industry leaders, we aim to bridge the gap
              between academic knowledge and real-world practice.{"\n"} Our
              vision includes being a leader in disseminating the latest
              trends and advancements in Data Science. Ultimately, we aspire
              to empower our members to be at the forefront of technological
              advancements and research in Data Science.
            </p>
          </div>
          <div
            className="motion-card kinetic-panel w-full rounded-[2rem] border border-slate-200 bg-white/90 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:w-1/2"

          >
            <h2 className="text-3xl font-black text-slate-950">
              Mission
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg lg:text-justify">
              Our mission is to sustain and expand a thriving Data Science
              community by offering comprehensive guidance on various projects
              and providing certifications for students and faculty. We are
              dedicated to keeping our members abreast of industry trends and
              the practical implications of data in the real world through
              regular workshops, seminars, and guest lectures. By promoting
              active participation and collaboration, we aim to foster a
              culture of continuous learning and innovation.{"\n"} We ensure
              access to cutting-edge resources and tools that enable our
              members to excel in their data-driven endeavors. Our commitment
              is to uphold the highest standards of academic and technical
              integrity, preparing our members to lead and succeed in the
              dynamic field of Data Science.
            </p>
          </div>
        </div>
      </div>

      {/* Founders Block Component */}
      <div
        className="mx-auto mb-2 max-w-7xl px-4 py-20"
        id="foundersBlock"
      >
        <h2 className="text-4xl font-black text-slate-950">Founder of the club</h2>
        <div className="flex flex-col lg:flex-row gap-4 py-8">
          <div className="w-full lg:w-4/12 flex flex-col justify-start items-center gap-8">
            <img
              src="/teamImages/sravanthi.jpg"
              className="h-auto w-[350px] !min-h-[200px] !min-w-[200px] rounded-[2rem] shadow-xl"
              alt="Rayani Sravanthi"
            />
            <div>
              <a
                href="https://www.linkedin.com/in/sravanthi-rayani-535a01228/"
                target="_blank"
              >
                <p className="text-3xl font-black text-slate-950">Rayani Sravanthi</p>
              </a>
              <p className="mt-2 text-xl text-slate-700">
                Dept. of CSE-(CyS,DS) & AI&DS
              </p>
              <p className="text-lg text-slate-600">Batch 2020-2024</p>
            </div>
          </div>


          <div className="kinetic-panel h-[500px] overflow-y-scroll overflow-x-hidden rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm small-scrollbar lg:w-8/12">
            <p className="whitespace-pre-wrap text-justify text-base leading-8 text-slate-600 sm:text-lg">
              One of the most difficult yet rewarding experiences of my life was
              founding a club while I was in college. As a sophomore who was
              deeply interested in data science. There was not a single student
              group focused on data science. I decided to start the VJ DATA
              QUESTERS Club (VJDQ) with the help of our department, motivated by
              my desire to have a real influence.{"\n"}
              {"\n"}
              With a lot of resolve and a distinct vision, the trip got
              underway. I put together a proposal to be given to the student
              activities office, wrote a mission statement, and listed the
              objectives of the organization. Convincing the administration of
              the club's potential influence and motivating students to join was
              a difficult first step. But what drove me was a deep-seated
              conviction that small steps taken by many could result in big
              changes.{"\n"}
              {"\n"}
              The next important step is to assemble a committed team. I reached
              out to colleagues who were passionate like me and gave them
              important roles in the club. We generated ideas and created an
              activity schedule together. Every event was painstakingly
              organized to guarantee optimal participation and influence. To
              keep club members motivated and involved, a combination of
              acknowledgment, passion, and human connection is needed. I made it
              a point to recognize everyone's participation, no matter how tiny,
              and to celebrate our group's accomplishments.{"\n"}
              {"\n"}Frequent meetings provided members with an opportunity to
              discuss ideas, express problems, and foster a sense of camaraderie
              in addition to planning and logistics. Everyone felt appreciated
              and motivated to participate because of the encouraging atmosphere
              we fostered. Our development was greatly aided by the
              administration's and the faculty's support. Through exhibiting the
              benefits of our work and proving our dedication, we were able to
              obtain funds and resources that allowed us to plan bigger events
              and take on more challenging initiatives. Faculty members offered
              their time to serve as advisors, offering advice and putting us in
              touch with outside organizations and subject matter experts.
              {"\n"}
              {"\n"}
              Reflecting on this journey, I am immensely proud of what the VJ
              DATA QUESTERS Club has achieved. From a fledgling idea to a
              vibrant, impactful organization, the club's success is a testament
              to the power of passion, perseverance, and collaboration. My
              motivation was fueled by the belief that together, we could make a
              difference. This belief not only drove me but also inspired
              countless others to join and support our mission.
              {"\n"}
              {"\n"}
              Looking ahead, the VJDQ is poised to continue its growth and
              impact. New leaders have emerged, bringing fresh ideas and energy.
              The foundation we built will support future initiatives, ensuring
              that our commitment to our club endures. Founding this club has
              been a transformative experience, teaching me invaluable lessons
              in leadership, teamwork, and the profound impact of collective
              action.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
