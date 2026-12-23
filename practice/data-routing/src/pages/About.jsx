import React, { useState } from 'react';
import { useNavigate } from 'react-router';

const principles = [
  {
    num: '01',
    title: 'Pigment Before Filler',
    desc: 'Many commercial paints dilute color with chalky extenders to lower cost. We load higher ratios of mineral earth pigments so a shade looks rich and deep from the very first coat.',
  },
  {
    num: '02',
    title: 'Tested in Real Light',
    desc: 'A color painted under fluorescent store bulbs lies to you. Every shade in our archive is reviewed across north-facing morning light, afternoon glare, and warm evening lamps.',
  },
  {
    num: '03',
    title: 'Quiet Chemistry',
    desc: 'Our water-based mineral binders are formulated to be low-VOC and gentle in odor, creating calm spaces where you can move furniture back in sooner.',
  },
];

const timeline = [
  {
    year: '2016',
    title: 'A Single Mixing Table',
    desc: 'Hologram began in a small studio with six hand-ground earth pigments blended for local architects tired of flat, sterile whites.',
  },
  {
    year: '2019',
    title: 'The Permanent Archive',
    desc: 'We released our first curated deck of 120 balanced shades, organized by undertone and natural light rather than rainbow order.',
  },
  {
    year: '2022',
    title: 'Mineral Matte Formula',
    desc: 'After two years of studio testing, we introduced Dead-Flat Chalk—a velvety 2% sheen finish engineered to hide everyday plaster texture.',
  },
  {
    year: 'Today',
    title: '300+ Architectural Shades',
    desc: 'Trusted by homeowners, interior designers, and boutique spaces looking for walls that age with warmth and stillness.',
  },
];

const craftPillars = [
  {
    id: 'earth',
    label: 'Raw Pigments',
    hex: '#C4831D',
    heading: 'Complex undertones that never look flat.',
    text: 'Every Hologram tone is built from at least three layered pigments—adding warmth, shadow, and quiet depth so walls subtly shift as the sun crosses your room.',
  },
  {
    id: 'binder',
    label: 'Mineral Binders',
    hex: '#6B7E6C',
    heading: 'Breathable, durable, and soft to the touch.',
    text: 'Our matte and eggshell emulsions cure into a tight, wipeable film that resists everyday scuffs while preserving the powdery look of lime plaster.',
  },
  {
    id: 'batch',
    label: 'Small-Batch Milling',
    hex: '#A84E3A',
    heading: 'Mixed to order, checked by eye.',
    text: 'Instead of warehousing thousands of pre-tinted tins, each order is freshly milled and verified against our master drawdown cards before it leaves the studio.',
  },
];

const About = () => {
  const navigate = useNavigate();
  const [activePillar, setActivePillar] = useState(craftPillars[0]);

  return (
    <div className="w-full min-h-screen bg-[#F7F3EC] text-[#1E1B18] selection:bg-yellow-600 selection:text-white">
      {/* HERO: Editorial Opening */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-[1px] w-10 bg-yellow-700" />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-yellow-800">
            About Hologram
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-serif font-medium leading-[1.04] tracking-tight">
              We make paint for people who <br />
              <span className="italic font-normal text-yellow-700">notice</span> the quiet details.
            </h1>
          </div>
          <div className="lg:col-span-4 pb-2">
            <p className="text-base text-[#4A433B] leading-relaxed">
              Hologram is an architectural color house dedicated to deeply pigmented, low-VOC wall
              finishes designed to live gracefully with natural light.
            </p>
          </div>
        </div>

        {/* Visual Composition Bar (Pure CSS Plaster & Swatch Blocks) */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-12 gap-4 h-56 sm:h-72">
          <div className="col-span-2 md:col-span-5 rounded-3xl bg-[#C4831D] relative overflow-hidden p-6 flex items-end">
            <div className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/15" />
            <span className="text-xs uppercase tracking-[0.2em] text-white/90 font-medium">
              Est. 2016 • Studio Archive
            </span>
          </div>
          <div className="col-span-1 md:col-span-3 rounded-3xl bg-[#6B7E6C] p-6 flex items-end">
            <span className="text-xs uppercase tracking-[0.18em] text-white/90 font-medium">
              HG-029
            </span>
          </div>
          <div className="col-span-1 md:col-span-4 rounded-3xl bg-[#1E1B18] p-6 flex flex-col justify-between text-[#F5EFE6]">
            <span className="text-[11px] uppercase tracking-[0.2em] text-yellow-500">
              Our Craft
            </span>
            <p className="font-serif text-xl sm:text-2xl leading-snug">
              300+ balanced shades, zero hurried shortcuts.
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CRAFT STUDIO */}
      <section className="border-y border-black/10 bg-[#1E1B18] text-[#F5EFE6] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-yellow-500 font-semibold mb-3">
                Inside the Tin
              </p>
              <h2 className="text-4xl sm:text-5xl font-serif font-medium">
                What sets our finish apart.
              </h2>
            </div>

            {/* Pillar Switcher */}
            <div className="flex flex-wrap gap-2">
              {craftPillars.map((pillar) => (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillar(pillar)}
                  className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                    activePillar.id === pillar.id
                      ? 'bg-yellow-600 text-white'
                      : 'bg-white/10 text-neutral-300 hover:bg-white/20'
                  }`}
                >
                  {pillar.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12">
            <div className="lg:col-span-5 flex items-center justify-center">
              <div
                className="w-full h-56 sm:h-64 rounded-2xl transition-colors duration-500 relative overflow-hidden flex items-end p-6 shadow-inner"
                style={{ backgroundColor: activePillar.hex }}
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/20" />
                <span className="relative z-10 text-xs uppercase tracking-[0.2em] text-white font-semibold">
                  {activePillar.label}
                </span>
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-3xl sm:text-4xl font-serif font-medium text-[#F5EFE6] leading-tight">
                {activePillar.heading}
              </h3>
              <p className="text-base text-neutral-300 leading-relaxed max-w-xl">
                {activePillar.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PRINCIPLES: Numbered Editorial Rows */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-yellow-800 font-semibold mb-3">
              How We Work
            </p>
            <h2 className="text-4xl font-serif font-medium mb-4">
              Three quiet rules we refuse to bend.
            </h2>
            <p className="text-sm text-[#5C5349] leading-relaxed">
              Whether you are refreshing a single reading corner or specifying an entire residence,
              the same standards go into every litre.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
            {principles.map((item) => (
              <div
                key={item.num}
                className="py-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-10 group"
              >
                <span className="text-3xl font-serif italic text-yellow-700/80 group-hover:text-yellow-700 transition-colors">
                  {item.num}
                </span>
                <div>
                  <h3 className="text-2xl font-serif font-medium text-[#1E1B18] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A433B] leading-relaxed max-w-xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDIO TIMELINE */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-t border-black/10">
        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-yellow-800 font-semibold mb-3">
            Our Journey
          </p>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium">
            Built slowly, one shade at a time.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {timeline.map((step) => (
            <div key={step.year} className="border-t-2 border-yellow-700 pt-5">
              <p className="text-3xl font-serif text-yellow-700 mb-3">{step.year}</p>
              <h3 className="text-lg font-serif font-medium text-[#1E1B18] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#5C5349] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CLOSING INVITATION */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-24">
        <div className="rounded-3xl bg-[#E6DCCB] border border-black/10 p-10 sm:p-16 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-yellow-800 font-semibold mb-4">
            Visit the Archive
          </p>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#1E1B18] max-w-2xl mx-auto leading-tight mb-8">
            Not sure where to start? Let us pair shades for your room.
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('/contact')}
              className="px-8 py-4 bg-[#1E1B18] text-[#F7F3EC] text-sm font-medium tracking-wide rounded-full hover:bg-yellow-700 transition-colors cursor-pointer"
            >
              Book a Consultation
            </button>
            <button
              onClick={() => navigate('/service')}
              className="px-8 py-4 border border-[#1E1B18] text-[#1E1B18] text-sm font-medium tracking-wide rounded-full hover:bg-[#1E1B18] hover:text-white transition-colors cursor-pointer"
            >
              Explore Our Services
            </button>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-black/10 py-8 px-6 md:px-10 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6A6055]">
        <span className="font-serif text-base text-[#1E1B18]">Hologram</span>
        <span>Architectural Wall Paints • Crafted for living light</span>
        <span>© {new Date().getFullYear()} Hologram</span>
      </footer>
    </div>
  );
};

export default About;