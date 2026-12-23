import React, { useState } from 'react';

const inquiryTopics = [
  'Color Consultation',
  'Sample Box Request',
  'Interior / Exterior Quote',
  'Trade & Architect Program',
];

const Contact = () => {
  const [selectedTopic, setSelectedTopic] = useState(inquiryTopics[0]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#F7F3EC] text-[#1E1B18] selection:bg-yellow-600 selection:text-white">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-12 lg:pt-20">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-10 bg-yellow-700" />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-yellow-800">
            Contact Amigo
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl xl:text-7xl font-serif font-medium leading-[1.04] tracking-tight max-w-3xl">
          Let’s talk about the <span className="italic font-normal text-yellow-700">light</span> in
          your room.
        </h1>
      </section>

      {/* Main Content Split */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Studio Details */}
          <div className="lg:col-span-5 space-y-10 lg:pt-4">
            <p className="text-base text-[#4A433B] leading-relaxed max-w-md">
              Share your room photos, square footage, or a favorite swatch code. Our color
              specialists typically respond within one business day.
            </p>

            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              <div className="py-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-yellow-800 font-semibold mb-1.5">
                  Email
                </p>
                <p className="text-lg font-serif text-[#1E1B18]">hello@amigopaints.com</p>
              </div>
              <div className="py-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-yellow-800 font-semibold mb-1.5">
                  Studio Hours
                </p>
                <p className="text-sm text-[#4A433B]">Monday – Saturday, 10:00 AM – 7:00 PM</p>
              </div>
              <div className="py-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-yellow-800 font-semibold mb-1.5">
                  Consultations
                </p>
                <p className="text-sm text-[#4A433B]">
                  Virtual pairing sessions & in-person sample reviews available by appointment.
                </p>
              </div>
            </div>

            {/* Subtle Swatch Note Card */}
            <div className="rounded-2xl bg-[#1E1B18] text-[#F5EFE6] p-6 flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-[#C4831D] shrink-0" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-yellow-500 font-semibold">
                  Featured Swatch
                </p>
                <p className="text-sm text-[#C8C0B4]">
                  Ask for <span className="text-white font-medium">HG-014 Sunbaked Ochre</span> in
                  your sample box.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white border border-black/10 rounded-3xl p-8 sm:p-12 shadow-[0_20px_50px_-20px_rgba(30,27,24,0.12)]">
            {submitted ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-12 h-12 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center mx-auto text-xl font-serif">
                  ✓
                </div>
                <h2 className="text-3xl font-serif font-medium text-[#1E1B18]">
                  Message received.
                </h2>
                <p className="text-sm text-[#5C5349] max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out about <span className="font-medium text-[#1E1B18]">{selectedTopic}</span>.
                  Our studio team will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-6 py-2.5 text-xs font-medium tracking-wide rounded-full border border-[#1E1B18] text-[#1E1B18] hover:bg-[#1E1B18] hover:text-white transition-colors cursor-pointer"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Topic Selector */}
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#6A6055] font-semibold mb-3">
                    How can we help?
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {inquiryTopics.map((topic) => (
                      <button
                        type="button"
                        key={topic}
                        onClick={() => setSelectedTopic(topic)}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                          selectedTopic === topic
                            ? 'bg-[#1E1B18] text-[#F5EFE6]'
                            : 'bg-[#F7F3EC] text-[#4A433B] hover:bg-[#E6DCCB]'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Riya Sharma"
                      className="w-full px-0 py-3 bg-transparent border-b border-black/20 focus:border-yellow-700 outline-none text-sm text-[#1E1B18] placeholder:text-[#A89F92] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="riya@example.com"
                      className="w-full px-0 py-3 bg-transparent border-b border-black/20 focus:border-yellow-700 outline-none text-sm text-[#1E1B18] placeholder:text-[#A89F92] transition-colors"
                    />
                  </div>
                </div>

                {/* Room / Shade Code */}
                <div>
                  <label
                    htmlFor="room"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
                  >
                    Room & Shade Codes <span className="font-normal normal-case">(optional)</span>
                  </label>
                  <input
                    id="room"
                    type="text"
                    placeholder="e.g., Living room, considering HG-014 or HG-029"
                    className="w-full px-0 py-3 bg-transparent border-b border-black/20 focus:border-yellow-700 outline-none text-sm text-[#1E1B18] placeholder:text-[#A89F92] transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#6A6055] font-semibold mb-2"
                  >
                    Tell us about your space
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    required
                    placeholder="Share your lighting, flooring, or timeline..."
                    className="w-full px-0 py-3 bg-transparent border-b border-black/20 focus:border-yellow-700 outline-none text-sm text-[#1E1B18] placeholder:text-[#A89F92] resize-none transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 bg-[#1E1B18] text-[#F5EFE6] text-sm font-medium tracking-wide rounded-full hover:bg-yellow-700 transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;