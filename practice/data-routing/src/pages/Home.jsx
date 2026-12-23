import React, { useState } from 'react';
import { useNavigate } from 'react-router';

const signatureShades = [
  {
    id: 'ochre',
    name: 'Sunbaked Ochre',
    code: 'HG-014',
    hex: '#C4831D',
    textHex: '#231A0B',
    roomBg: '#F4ECDC',
    mood: 'Warm & Luminous',
    story: 'Inspired by late-afternoon sandstone courtyards. Softens harsh northern light and glows softly after dusk.',
    pairing: 'Pair with Raw Linen & Smoked Oak',
  },
  {
    id: 'sage',
    name: 'Eucalyptus Clay',
    code: 'HG-029',
    hex: '#6B7E6C',
    textHex: '#151B16',
    roomBg: '#E7ECE6',
    mood: 'Quiet & Grounded',
    story: 'A muted mineral green with a whisper of warm grey. Turns bedrooms and studies into calm, restorative retreats.',
    pairing: 'Pair with Chalk White & Brushed Brass',
  },
  {
    id: 'terracotta',
    name: 'Kiln Terracotta',
    code: 'HG-041',
    hex: '#A84E3A',
    textHex: '#24120E',
    roomBg: '#F3E5E0',
    mood: 'Intimate & Tactile',
    story: 'Rich earth pigment tempered with dusty sienna. Brings instant warmth and character to dining rooms and foyers.',
    pairing: 'Pair with Travertine & Aged Terracotta',
  },
  {
    id: 'slate',
    name: 'Harbor Slate',
    code: 'HG-062',
    hex: '#2F3D4C',
    textHex: '#0F141A',
    roomBg: '#E2E7EC',
    mood: 'Deep & Architectural',
    story: 'An inky storm-blue charcoal that absorbs glare and frames artwork, timber, and brass fixtures like a gallery.',
    pairing: 'Pair with Antique Cream & Walnut',
  },
  {
    id: 'linen',
    name: 'Alabaster Plaster',
    code: 'HG-003',
    hex: '#E6DCCB',
    textHex: '#26211A',
    roomBg: '#F7F3EC',
    mood: 'Airy & Timeless',
    story: 'Not a sterile white—this is warm lime-washed stone with soft honey undertones that shifts gracefully from dawn to night.',
    pairing: 'Pair with Everything Earthy',
  },
];

const roomMoods = [
  { label: 'Morning Sun', overlay: 'rgba(255, 248, 225, 0.14)', desc: 'Crisp, open natural daylight' },
  { label: 'Golden Hour', overlay: 'rgba(218, 138, 30, 0.24)', desc: 'Rich, low-angle amber glow' },
  { label: 'Evening Lamp', overlay: 'rgba(28, 22, 18, 0.36)', desc: 'Warm, intimate tungsten shadow' },
];

const finishes = [
  {
    num: '01',
    name: 'Dead-Flat Chalk',
    sheen: '2% Sheen',
    feel: 'Velvety, powdery, light-absorbing',
    best: 'Bedrooms, living spaces, ceilings',
    note: 'Hides plaster ripples and creates a deep, matte architectural wall.',
  },
  {
    num: '02',
    name: 'Eggshell Linen',
    sheen: '15% Sheen',
    feel: 'Soft glow, wipeable silk touch',
    best: 'Hallways, dining rooms, studies',
    note: 'Balances subtle light bounce with everyday durability.',
  },
  {
    num: '03',
    name: 'Satin Lacquer',
    sheen: '35% Sheen',
    feel: 'Smooth, luminous, moisture-ready',
    best: 'Kitchens, doors, trim, cabinets',
    note: 'Frames rooms with crisp contrast and effortless cleanability.',
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [activeShade, setActiveShade] = useState(signatureShades[0]);
  const [activeLight, setActiveLight] = useState(roomMoods[0]);

  return (
    <div
      className="w-full min-h-screen transition-colors duration-700 text-[#1E1B18] selection:bg-yellow-600 selection:text-white"
      style={{ backgroundColor: activeShade.roomBg }}
    >
      {/* HERO: Editorial Full-Bleed Architectural Split */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-20 lg:pt-14 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 space-y-7">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10 bg-yellow-700" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-yellow-800">
                Architectural Color House
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-serif font-medium leading-[1.03] tracking-tight text-[#1E1B18]">
              Color that <br />
              <span className="italic font-normal text-yellow-700">changes</span> how <br />
              a room feels.
            </h1>

            <p className="text-base sm:text-lg text-[#4A433B] max-w-lg leading-relaxed">
              Small-batch, mineral-rich wall paints formulated for depth, calm, and living light.
              Pick a swatch to bathe this page in its atmosphere.
            </p>

            {/* Interactive Shade Strip */}
            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6A6055] mb-3 font-medium">
                Currently viewing — <span className="text-[#1E1B18] font-semibold">{activeShade.name}</span> ({activeShade.code})
              </p>
              <div className="flex flex-wrap gap-3">
                {signatureShades.map((shade) => {
                  const isSelected = shade.id === activeShade.id;
                  return (
                    <button
                      key={shade.id}
                      onClick={() => setActiveShade(shade)}
                      title={shade.name}
                      className={`group relative h-11 rounded-full transition-all duration-300 cursor-pointer flex items-center ${
                        isSelected
                          ? 'w-11 ring-2 ring-[#1E1B18] ring-offset-2 ring-offset-transparent scale-105'
                          : 'w-9 hover:w-10 opacity-85 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: shade.hex }}
                    >
                      <span className="sr-only">{shade.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <button
                onClick={() => navigate('/service')}
                className="px-7 py-3.5 bg-[#1E1B18] text-[#F7F3EC] text-sm font-medium tracking-wide rounded-full hover:bg-yellow-700 transition-colors cursor-pointer"
              >
                Explore Services
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="text-sm font-medium text-[#1E1B18] border-b border-[#1E1B18] pb-1 hover:text-yellow-800 hover:border-yellow-800 transition-colors cursor-pointer"
              >
                Request a Sample Box →
              </button>
            </div>
          </div>

          {/* Right Live Paint Wall Canvas */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_60px_-20px_rgba(30,27,24,0.22)] border border-black/10">
              {/* Simulated painted wall with architectural arch & light beam */}
              <div
                className="relative h-[440px] sm:h-[520px] transition-colors duration-700 flex flex-col justify-between p-7 sm:p-9"
                style={{ backgroundColor: activeShade.hex }}
              >
                {/* Time-of-day lighting overlay */}
                <div
                  className="pointer-events-none absolute inset-0 transition-all duration-700"
                  style={{
                    background: `radial-gradient(circle at 80% 15%, rgba(255,255,255,0.28) 0%, transparent 55%), ${activeLight.overlay}`,
                  }}
                />

                {/* Top tag */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-sm text-[11px] font-semibold tracking-[0.15em] uppercase text-[#1E1B18]">
                    {activeShade.code}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-black/25 backdrop-blur-sm text-xs text-white/95">
                    {activeShade.mood}
                  </span>
                </div>

                {/* Decorative subtle wall arch silhouette */}
                <div className="pointer-events-none absolute bottom-0 right-10 w-44 h-64 rounded-t-full border border-white/25 bg-white/10" />

                {/* Bottom swatch story card */}
                <div className="relative z-10 bg-white/92 backdrop-blur-md rounded-2xl p-5 sm:p-6 max-w-sm shadow-sm">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-yellow-800 font-semibold mb-1">
                    {activeShade.pairing}
                  </p>
                  <h2 className="text-2xl font-serif font-medium text-[#1E1B18] mb-2">
                    {activeShade.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A433B] leading-relaxed">
                    {activeShade.story}
                  </p>
                </div>
              </div>

              {/* Light Simulator Bar */}
              <div className="bg-white/95 px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-t border-black/5">
                <span className="text-xs font-medium text-[#5C5349]">Test in light:</span>
                <div className="flex gap-2">
                  {roomMoods.map((mood) => (
                    <button
                      key={mood.label}
                      onClick={() => setActiveLight(mood)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        activeLight.label === mood.label
                          ? 'bg-[#1E1B18] text-white'
                          : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                      }`}
                    >
                      {mood.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO STRIP */}
      <section className="border-y border-black/10 bg-[#1E1B18] text-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <p className="md:col-span-3 text-xs uppercase tracking-[0.2em] text-yellow-500 font-semibold">
            Our Philosophy
          </p>
          <p className="md:col-span-9 text-2xl sm:text-3xl font-serif leading-snug text-[#F5EFE6]/95">
            Paint is the quietest architecture in a home. We blend deeper mineral pigments so your
            walls look alive at 8 AM—and unforgettable by candlelight.
          </p>
        </div>
      </section>

      {/* CURATED PALETTE DECK: Tactile Fan Cards */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-yellow-800 font-semibold mb-3">
              The Permanent Collection
            </p>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#1E1B18]">
              Five tones, endless stillness.
            </h2>
          </div>
          <p className="text-sm text-[#5C5349] max-w-sm">
            Click any fan card to shift the entire page’s atmosphere and inspect how it sits beside
            warm timber, linen, and brass.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {signatureShades.map((shade, idx) => {
            const isSelected = shade.id === activeShade.id;
            return (
              <button
                key={shade.id}
                onClick={() => {
                  setActiveShade(shade);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`group text-left bg-white p-3 rounded-2xl border transition-all duration-300 cursor-pointer hover:-translate-y-2 ${
                  isSelected
                    ? 'border-[#1E1B18] shadow-xl'
                    : 'border-black/10 shadow-sm hover:shadow-lg'
                }`}
                style={{ transitionDelay: `${idx * 20}ms` }}
              >
                <div
                  className="h-48 rounded-xl mb-4 transition-transform duration-300 group-hover:scale-[1.01]"
                  style={{ backgroundColor: shade.hex }}
                />
                <div className="px-1 pb-2">
                  <div className="flex items-center justify-between text-[11px] text-[#7A7065] mb-1">
                    <span>{shade.code}</span>
                    <span className="uppercase">{shade.hex}</span>
                  </div>
                  <h3 className="text-lg font-serif font-medium text-[#1E1B18]">
                    {shade.name}
                  </h3>
                  <p className="text-xs text-[#6A6055] mt-1">{shade.mood}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* FINISHES: Numbered Editorial Rows */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 border-t border-black/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-yellow-800 font-semibold mb-3">
              Surface & Sheen
            </p>
            <h2 className="text-4xl font-serif font-medium mb-4">
              The finish writes the final sentence.
            </h2>
            <p className="text-sm text-[#5C5349] leading-relaxed">
              The same pigment behaves completely differently in dead-flat chalk versus soft eggshell.
              Every Hologram shade is milled to order in three architectural sheens.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
            {finishes.map((f) => (
              <div
                key={f.num}
                className="py-8 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-10 group"
              >
                <span className="text-3xl font-serif italic text-yellow-700/80 group-hover:text-yellow-700 transition-colors">
                  {f.num}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="text-2xl font-serif font-medium text-[#1E1B18]">{f.name}</h3>
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6A6055]">
                      {f.sheen}
                    </span>
                  </div>
                  <p className="text-sm text-[#4A433B] mb-2">{f.note}</p>
                  <p className="text-xs text-[#7A7065]">
                    <span className="font-semibold text-[#1E1B18]">Texture:</span> {f.feel}
                    <span className="mx-2">•</span>
                    <span className="font-semibold text-[#1E1B18]">Best for:</span> {f.best}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CRAFT / METRICS: Asymmetric Warm Feature */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="rounded-3xl bg-white/75 backdrop-blur-sm border border-black/10 p-8 sm:p-14 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="text-5xl font-serif text-yellow-700 mb-2">~140</p>
            <p className="text-sm font-semibold text-[#1E1B18] mb-1">Sq. ft. per litre</p>
            <p className="text-xs text-[#5C5349]">
              Dense pigment loading means fewer coats and a richer, velvety build on primed plaster.
            </p>
          </div>
          <div>
            <p className="text-5xl font-serif text-yellow-700 mb-2">Low-VOC</p>
            <p className="text-sm font-semibold text-[#1E1B18] mb-1">Breathe-easy formula</p>
            <p className="text-xs text-[#5C5349]">
              Water-based mineral binders with minimal odor, designed so you can enjoy your room sooner.
            </p>
          </div>
          <div>
            <p className="text-5xl font-serif text-yellow-700 mb-2">300+</p>
            <p className="text-sm font-semibold text-[#1E1B18] mb-1">Curated shades</p>
            <p className="text-xs text-[#5C5349]">
              Every color is balanced with warm or cool undertones to harmonize with natural daylight.
            </p>
          </div>
        </div>
      </section>

      {/* CLOSING INVITATION */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-8 pb-24 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-yellow-800 font-semibold mb-4">
          Begin Your Space
        </p>
        <h2 className="text-4xl sm:text-6xl font-serif font-medium text-[#1E1B18] max-w-2xl mx-auto leading-tight mb-8">
          Fall in love with your walls all over again.
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => navigate('/contact')}
            className="px-8 py-4 bg-yellow-600 text-white text-sm font-medium tracking-wide rounded-full hover:bg-yellow-700 transition-colors cursor-pointer"
          >
            Book a Color Consultation
          </button>
          <button
            onClick={() => navigate('/about')}
            className="px-8 py-4 border border-[#1E1B18] text-[#1E1B18] text-sm font-medium tracking-wide rounded-full hover:bg-[#1E1B18] hover:text-white transition-colors cursor-pointer"
          >
            Read Our Story
          </button>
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

export default Home;