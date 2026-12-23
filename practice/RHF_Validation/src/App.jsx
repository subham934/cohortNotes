import { useForm } from 'react-hook-form';

const inputClass =
  'px-4 py-3 rounded-xl bg-white/75 outline-none border border-violet-200/80 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-300/40 w-full text-indigo-950 placeholder:text-indigo-400/70 shadow-sm transition-all duration-300';

const App = () => {
  console.log('App Rendering');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // console.log(errors)

  const handleFormSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[linear-gradient(160deg,#e0f2fe_0%,#f5f3ff_28%,#fce7f3_58%,#fef3c7_85%,#d1fae5_100%)] flex justify-center items-center p-4">
      {/* Sunlit Mist & Fairy Aurora Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-300/45 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-pink-300/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-emerald-200/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-10 left-1/3 w-80 h-80 bg-amber-200/45 rounded-full blur-[90px] pointer-events-none" />

      {/* Rolling Magical Hills Silhouette at Bottom */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-linear-to-t from-emerald-200/50 via-teal-100/20 to-transparent pointer-events-none" />

      {/* Subtle Floating Fairy Dust Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#a78bfa44_1.5px,transparent_1.5px)] bg-size-[36px_36px] opacity-40 pointer-events-none" />

      {/* Magical Land Scenery & Creatures */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Floating Sky Castles / Clouds */}
        <span className="absolute top-[5%] left-[4%] text-6xl md:text-7xl opacity-80 drop-shadow-[0_10px_20px_rgba(255,255,255,0.9)]">
          ☁️
        </span>
        <span className="absolute top-[9%] right-[5%] text-6xl md:text-7xl opacity-80 drop-shadow-[0_10px_20px_rgba(255,255,255,0.9)]">
          🏰
        </span>

        {/* Unicorns */}
        <span className="absolute top-[18%] left-[8%] text-6xl md:text-8xl opacity-90 drop-shadow-[0_12px_24px_rgba(192,132,252,0.45)] animate-pulse">
          🦄
        </span>

        <span className="absolute bottom-[10%] right-[8%] text-6xl md:text-8xl opacity-90 drop-shadow-[0_12px_24px_rgba(56,189,248,0.4)]">
          🦄
        </span>

        {/* Phoenix */}
        <span className="absolute top-[22%] right-[12%] text-6xl md:text-7xl opacity-90 drop-shadow-[0_12px_24px_rgba(251,146,60,0.45)]">
          🐦‍🔥
        </span>

        {/* Dragons */}
        <span className="absolute bottom-[14%] left-[6%] text-6xl md:text-7xl opacity-90 drop-shadow-[0_12px_24px_rgba(52,211,153,0.45)]">
          🐉
        </span>

        <span className="absolute top-[48%] right-[4%] text-5xl md:text-6xl opacity-85 drop-shadow-[0_8px_18px_rgba(167,139,250,0.4)]">
          🐲
        </span>

        {/* Enchanted Flora & Ground Details */}
        <span className="absolute bottom-[3%] left-[22%] text-4xl md:text-5xl opacity-90 drop-shadow-md">
          🍄
        </span>
        <span className="absolute bottom-[4%] right-[24%] text-4xl md:text-5xl opacity-90 drop-shadow-md">
          🌸
        </span>
        <span className="absolute bottom-[2%] left-[48%] text-3xl opacity-85">
          🌿
        </span>

        {/* Fairies, Butterflies & Sparkles */}
        <span className="absolute top-[15%] right-[28%] text-4xl opacity-90 drop-shadow-[0_0_12px_rgba(244,114,182,0.5)]">
          🧚
        </span>

        <span className="absolute bottom-[24%] right-[26%] text-4xl opacity-90 drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]">
          🦋
        </span>

        <span className="absolute top-[42%] left-[12%] text-4xl opacity-90 drop-shadow-[0_0_12px_rgba(250,204,21,0.6)]">
          🦋
        </span>

        <span className="absolute top-[12%] left-[34%] text-4xl opacity-95 drop-shadow-[0_0_12px_rgba(251,191,36,0.7)] animate-pulse">
          ✨
        </span>

        {/* Celestial Accents */}
        <span className="absolute top-[60%] left-[8%] text-4xl opacity-90 drop-shadow-[0_0_12px_rgba(250,204,21,0.5)]">
          🌟
        </span>
        <span className="absolute top-[8%] left-[55%] text-3xl opacity-85 drop-shadow-[0_0_10px_rgba(129,140,248,0.5)]">
          💫
        </span>
        <span className="absolute bottom-[16%] right-[40%] text-4xl opacity-85">
          🌈
        </span>
        <span className="absolute top-[36%] right-[16%] text-3xl opacity-90">
          ⭐
        </span>
        <span className="absolute bottom-[36%] left-[18%] text-3xl opacity-85">
          💖
        </span>
      </div>

      {/* Contact Form (Frosted Crystal Glassmorphism) */}
      <form
        autoComplete="off"
        onSubmit={handleSubmit(handleFormSubmit)}
        className="relative z-10 w-full max-w-xl flex flex-col gap-5 bg-white/60 backdrop-blur-2xl border border-white/90 p-8 md:p-10 rounded-3xl shadow-[0_20px_60px_rgba(139,92,246,0.16)]"
      >
        {/* Header */}
        <div className="flex flex-col items-center justify-center text-center gap-2 mb-4">
          <span className="text-xs font-bold uppercase tracking-[0.35em] text-violet-600/90">
            ✦ Enchanted Valley ✦
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight bg-linear-to-r from-indigo-600 via-fuchsia-500 to-amber-500 bg-clip-text text-transparent">
            Let's talk.
          </h1>
        </div>

        {/* Name */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="text-sm font-semibold text-indigo-900"
          >
            Full name
          </label>
          <input
            id="name"
            {...register('name', {
              required: 'Name is required',
              minLength: {
                value: 3,
                message: 'Name must be at least 3 characters',
              },
              maxLength: {
                value: 20,
                message: 'Name must be at most 20 characters',
              },
            })}
            className={inputClass}
            type="text"
            placeholder="John Doe"
          />
          {errors.name && (
            <p className="text-sm text-cyan-600">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-sm font-semibold text-indigo-900"
          >
            Email address
          </label>
          <input
            id="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: 'Please enter a valid email address',
              },
            })}
            className={inputClass}
            type="email"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="text-sm text-cyan-600">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="phone"
            className="text-sm font-semibold text-indigo-900"
          >
            Phone number
          </label>
          <input
            id="phone"
            {...register('phone', {
              required: 'Phone number is required',
              minLength: {
                value: 10,
                message: 'Phone number must be at least 10 characters',
              },
              maxLength: {
                value: 12,
                message: 'Phone number must be at most 12 characters',
              },
            })}
            className={inputClass}
            type="tel"
            placeholder="+91 98765 43210"
          />
          {errors.phone && (
            <p className="text-sm text-cyan-600">{errors.phone.message}</p>
          )}
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="message"
            className="text-sm font-semibold text-indigo-900"
          >
            Your message
          </label>
          <textarea
            id="message"
            rows="3"
            {...register('message', {
              required: 'Message is required',
            })}
            className={`${inputClass} resize-none`}
            placeholder="Write your message..."
          />
          {errors.message && (
            <p className="text-sm text-cyan-600">{errors.message.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          className="mt-2 px-4 py-3 rounded-xl bg-linear-to-r from-indigo-500 via-fuchsia-500 to-amber-400 hover:from-indigo-600 hover:via-fuchsia-600 hover:to-amber-500 text-white font-bold shadow-[0_10px_25px_rgba(168,85,247,0.3)] hover:shadow-[0_14px_30px_rgba(217,70,239,0.4)] transition-all duration-300 active:scale-95"
          type="submit"
        >
          Send Message ✨
        </button>
      </form>
    </div>
  );
};

export default App;
