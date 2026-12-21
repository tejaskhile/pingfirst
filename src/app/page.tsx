import Navbar from "./components/Navbar";
import Image from "next/image";
import radar from '/public/radar-transparent.png'
import Header from "./components/Header";
import Link from "next/link";

const features = [
  {
    step: "01",
    label: "Discover",
    title: "Search by signal, not by name.",
    body: "Stage, sector, hiring, launches, open roles. Filter the long tail.",
  },
  {
    step: "02",
    label: "Reach",
    title: "Notes that sound human.",
    body: "Personalised from real activity, in your voice, with follow-ups queued.",
  },
  {
    step: "03",
    label: "Track",
    title: "One pipeline, every reply.",
    body: "See who opened, who answered, and who needs a nudge.",
  },
];


export default function Home() {
  return (
    <>
      {/* < Navbar /> */}
      <div className="flex justify-between items-center w-full mt-4">
        {/* content */}
        <div className="flex flex-col gap-5 w-[40%]">
          <div className="uppercase font-mono text-sm text-[#9fa09d] flex gap-2">
            <h1>Startup Discovery</h1>
            <span>•</span>
            <h1>Founder Outreach</h1>
          </div>
          <h1 className="text-7xl font-bold">Find the founders <span className="text-[#D4FF3A]">before</span> the crowd does.</h1>
          <p className="text-xl text-[#91918f]">Pingfirst surfaces early startups by the signals that matter, then helps you write the note a busy founder actually answers.</p>
          <div className="flex gap-3">
            <Link href="/startups" className="border bg-[#D4FF3A] text-black rounded-3xl px-5 py-3 font-semibold">Start discovering</Link>
            <Link href="" className="border border-[#44453E] rounded-3xl px-5 py-3 font-semibold">How it works</Link>
          </div>
        </div>
        {/* png */}
        <div className="flex">
          <Image src={radar} alt="radar image" loading="eager" width={500}></Image>
        </div>
      </div>
      <section aria-label="What app does" className="mx-auto max-w-300 px-0 pb-10 mt-15">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.step}
              className="rounded-xl border border-[#2A2B26] bg-[#151613] border-line p-6 transition-colors duration-200 hover:border-signal"
            >
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-signal">
                {f.step} {f.label}
              </p>
              <h3 className="mb-3 mt-3 font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-paper">
                {f.title}
              </h3>
              <p className="font-display leading-normal text-muted">{f.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
