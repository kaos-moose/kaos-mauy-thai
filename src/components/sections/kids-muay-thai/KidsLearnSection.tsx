import { FistIcon, MuayThaiKickIcon, GlovesIcon, BarbellIcon, EyeIcon, ShieldCheckIcon } from "@/components/ui/Icons";

type LearnCard = {
  icon: React.ReactNode;
  title: string;
  body: string;
};

const cards: LearnCard[] = [
  {
    icon: <ShieldCheckIcon className="w-10 h-10 text-red-600" />,
    title: "Stance & Footwork",
    body: "A solid, balanced base is the foundation every other skill builds on.",
  },
  {
    icon: <EyeIcon className="w-10 h-10 text-red-600" />,
    title: "Movement & Defense",
    body: "Angles, distance, and basic defense to move and react with control.",
  },
  {
    icon: <FistIcon className="w-10 h-10 text-red-600" />,
    title: "Punches",
    body: "Core boxing fundamentals &mdash; proper form, technique, and timing.",
  },
  {
    icon: <MuayThaiKickIcon className="w-10 h-10 text-red-600" />,
    title: "Kicks",
    body: "Traditional Muay Thai kicks built with proper mechanics from day one.",
  },
  {
    icon: <GlovesIcon className="w-10 h-10 text-red-600" />,
    title: "Pad Work",
    body: "Live pad rounds with a coach to sharpen combinations and timing.",
  },
  {
    icon: <BarbellIcon className="w-10 h-10 text-red-600" />,
    title: "Conditioning",
    body: "Muay Thai-based conditioning that builds real fitness every class.",
  },
];

export default function KidsLearnSection() {
  return (
    <section className="relative bg-neutral-950 py-16 px-6 overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 70% 50%, #dc2626 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-[1080px] mx-auto">
        <div className="flex items-center gap-4 mb-12 justify-center">
          <div className="flex-1 max-w-[80px] h-px bg-red-600" />
          <h2
            className="text-white uppercase tracking-[0.2em] text-xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What Students Will Learn
          </h2>
          <div className="flex-1 max-w-[80px] h-px bg-red-600" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          {cards.map(({ icon, title, body }) => (
            <div
              key={title}
              className="bg-neutral-900 border border-white/10 flex flex-col items-center text-center p-8 gap-4 relative"
            >
              <div className="p-3 rounded-full border border-red-600/30 bg-red-600/10">
                {icon}
              </div>
              <h3
                className="text-white uppercase text-sm leading-snug tracking-wide"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {title}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{body}</p>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-red-600" />
            </div>
          ))}
        </div>

        <p className="text-neutral-400 text-sm leading-relaxed max-w-2xl mx-auto text-center">
          Instruction progresses with each student&rsquo;s age and experience &mdash;
          newer students build fundamentals first, while more experienced
          students move into more advanced combinations and pad work.
        </p>
      </div>
    </section>
  );
}
