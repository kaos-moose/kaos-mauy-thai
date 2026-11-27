export default function KidsInquirySuccess() {
  return (
    <div className="border border-red-600/30 bg-red-50 p-10 text-center">
      <div className="text-5xl text-red-600 font-bold mb-4">✓</div>
      <h3
        className="text-2xl text-neutral-900 uppercase mb-3"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Thanks! We&apos;ve Got It.
      </h3>
      <p className="text-neutral-500">
        We&apos;ll follow up with program and open-house details soon.
      </p>
    </div>
  );
}
