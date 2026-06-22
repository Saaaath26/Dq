import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-950">
              <img src="/logo.png" alt="VJ Data Questers" className="h-8 w-8 object-contain" />
            </span>
            <div>
              <p className="text-sm font-black tracking-[0.18em] text-slate-950">VJDQ</p>
              <p className="text-sm font-semibold text-slate-500">VJ Data Questers, VNRVJIET</p>
            </div>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-500">
            A student-led data science community building practical learning through workshops,
            hackathons, technical events, and collaboration.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex flex-wrap gap-4 text-sm font-bold text-slate-600">
            <Link to="/about" className="hover:text-teal-700">About</Link>
            <Link to="/events" className="hover:text-teal-700">Events</Link>
            <Link to="/team" className="hover:text-teal-700">Team</Link>
            <Link to="/gallery" className="hover:text-teal-700">Gallery</Link>
          </div>
          <div className="flex gap-2">
            <SocialLink href="https://www.linkedin.com/company/vj-data-questers/" label="LinkedIn">
              <Linkedin size={18} />
            </SocialLink>
            <SocialLink href="https://www.instagram.com/vjdataquesters.club/" label="Instagram">
              <Instagram size={18} />
            </SocialLink>
            <SocialLink href="mailto:vjdataquesters@gmail.com" label="Email">
              <Mail size={18} />
            </SocialLink>
          </div>
          <p className="text-sm text-slate-500">© {year} VJ Data Questers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-700"
    >
      {children}
    </a>
  );
}
