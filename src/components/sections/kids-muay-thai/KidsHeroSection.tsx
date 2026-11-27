import Image from "next/image";
import Button from "@/components/ui/Button";
import { youthProgram } from "@/data/youthProgram";

export default function KidsHeroSection() {
  return (
    <section
      className="relative bg-neutral-950 flex flex-col pt-16 overflow-hidden"
      style={{ minHeight: "min(100vh, 700px)" }}
    >
      <Image
        src="/kaos-kids-hero.png"
        fill
        alt="Teen Muay Thai student training at KAOSMT"
        className="object-cover"
        style={{ objectPosition: "45% top" }}
        sizes="100vw"
        priority
      />

      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(10,10,10,0.92) 40%, rgba(10,10,10,0.7) 60%, rgba(10,10,10,0.3) 80%, transparent 100%)",
        }}
      />

      <div
        className="absolute inset-x-0 bottom-0 z-10 pointer-events-none"
        style={{
          height: "200px",
          background: "linear-gradient(to top, #0a0a0a 40%, transparent)",
        }}
      />

      <div className="relative z-20 flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="max-w-2xl">
          <p
            className="text-red-600 text-xs font-bold uppercase tracking-[0.25em] mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {youthProgram.ageRange} &middot; {youthProgram.price}
          </p>

          <div className="w-10 h-[2px] bg-red-600 mb-6" />

          <h1
            className="uppercase leading-[0.9] mb-6 text-white"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.6rem, 7vw, 5rem)",
            }}
          >
            Kids &amp; Teens
            <br />
            Muay Thai in Helena
          </h1>

          <p className="text-neutral-300 text-base md:text-lg mb-10 max-w-md leading-relaxed">
            Our Teen Muay Thai program builds real fundamentals, real fitness,
            and real discipline &mdash; a structured, beginner-friendly class
            built for your teen.
          </p>

          <Button href="#kids-interest-form" size="lg">
            Get Program Details
          </Button>
        </div>
      </div>
    </section>
  );
}
