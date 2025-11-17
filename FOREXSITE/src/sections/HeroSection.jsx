import { ArrowRight, Command } from "lucide-react";
import { MacbookScroll } from "../components/macbookScroll";

export const HeroSection = () => {
  return (
    <section className="relative container mx-auto px-4 pt-40 pb-20">
      {/* Decoration Sub title */}
      <div className="flex w-fit py-2 mb-4 px-4 cursor-pointer rounded-full glass">
        <span className="text-sm font-medium text-zinc-300">
          <Command className="w-4 h-4 inline-block mr-2" />
          Next-Gen forex trading platform
        </span>
      </div>

      {/* Hero Text */}
      <div className="max-w-4xl relative z-10">
        {/* Heading */}
        <h1 className="text-5xl md:text-7xl mb-4 tracking-tight text-left">
          <span className="clash-display grad1">Trade forex with</span>
          <br />
          <span className="text-zinc-50 font-medium clash-display">
            confidence & security
          </span>
        </h1>

        {/* Paragraph */}
        <p className="text-lg text-zinc-300/80 mb-8 max-w-2xl text-left">
          Experience the best forex trading platform with confidence and
          security, real-time data, and institutional-grade protection.
          <span className="text-zinc-200">Start trading in minutes</span>
        </p>

        {/* Buttons */}
        <div className="col sm:flex-row gap-4 items-start">
          <button className="bg-indigo-500 text-base clash-display px-4 py-3 rounded-full cursor-pointer hover:-translate-y-1 transition2 hover:bg-indigo-500/20">
            Start Trading Now
          </button>
          <button className="text-zinc-50 text-base clash-display glass px-4 centered-row gap-2 py-3 rounded-full cursor-pointer hover:-translate-y-1 transition2 hover:bg-indigo-500-20">
            View Markets
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hero Image - replaced with MacbookScroll */}
      <MacbookScroll src="/chart2.png" />
    </section>
  );
};