import KidsInterestForm from "@/components/sections/kids-muay-thai/KidsInterestForm";

export default function KidsInterestFormSection() {
  return (
    <section id="kids-interest-form" className="bg-neutral-950 py-24 px-4">
      <div className="max-w-lg mx-auto bg-white/90 px-8 md:px-12 py-14">
        <div className="text-center mb-10">
          <h2
            className="text-3xl md:text-4xl text-neutral-900 uppercase mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Get Kids &amp; Teens Program Details
          </h2>
          <p className="text-neutral-500">
            Tell us about your child and we&apos;ll follow up with program
            updates, open-house details, and next steps.
          </p>
        </div>

        <KidsInterestForm />
      </div>
    </section>
  );
}
