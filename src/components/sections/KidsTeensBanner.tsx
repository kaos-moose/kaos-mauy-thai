import { youthProgram } from "@/data/youthProgram";

export default function KidsTeensBanner() {
  return (
    <section className="bg-red-600 py-6 px-6">
      <div className="max-w-[1080px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="text-black/60 text-[10px] font-bold uppercase tracking-widest mb-1">
            {youthProgram.ageRange} &middot; {youthProgram.price}
          </p>
          <p
            className="text-black text-2xl md:text-3xl uppercase leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Kids &amp; Teens Muay Thai Is Coming to KAOSMT
          </p>
        </div>
        <a
          href="/kids-muay-thai"
          className="inline-block bg-black hover:bg-neutral-900 active:bg-neutral-800 text-white font-bold uppercase tracking-widest text-sm px-8 py-4 transition-colors duration-200 whitespace-nowrap flex-shrink-0"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Explore Kids &amp; Teens Classes
        </a>
      </div>
    </section>
  );
}
