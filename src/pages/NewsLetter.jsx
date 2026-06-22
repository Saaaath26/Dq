import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";

const NewsLetter = () => {
  const driveUrl =
    "https://drive.google.com/file/d/12FzHpeT4QCZ_E_QuObW8WBUnsrmgeR4l/preview";

  return (
    <main className="creative-page-shell min-h-screen px-4 pb-20 pt-28">
      <div className="page-orbit right-[-9rem] top-24 opacity-40" />
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="relative mx-auto max-w-5xl text-center"
      >
        <span className="section-kicker">Newsletter</span>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
          The club story, preserved in pages.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Browse the latest VJDQ newsletter with highlights, stories, and moments from the community.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
        className="relative mx-auto mt-12 max-w-6xl"
      >
        <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-teal-300/20 via-sky-300/15 to-indigo-300/10 blur-2xl" />
        <div className="kinetic-panel relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-[0_30px_90px_rgba(15,35,50,0.16)]">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-teal-300">
                <FileText size={20} />
              </span>
              <div className="text-left">
                <p className="font-black text-slate-950">VJDQ Newsletter</p>
                <p className="text-sm font-semibold text-slate-500">Embedded PDF preview</p>
              </div>
            </div>
            <a
              href="https://drive.google.com/file/d/12FzHpeT4QCZ_E_QuObW8WBUnsrmgeR4l/view"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              View in Drive
              <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <iframe
            src={driveUrl}
            className="h-screen w-full rounded-b-[1.5rem]"
            title="Newsletter PDF Preview"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </motion.section>
    </main>
  );
};

export default NewsLetter;
