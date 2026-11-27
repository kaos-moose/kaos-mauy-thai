import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Kids & Teens Muay Thai | KAOSMT Helena, MT",
  description:
    "Teen Muay Thai in Helena, MT — ages 13–15, 3 classes/week, $80/month. Build real discipline and fitness. Get program details & open-house updates for your teen.",
  openGraph: {
    title: "Kids & Teens Muay Thai | KAOSMT",
    description:
      "Teen Muay Thai in Helena, MT. Ages 13–15, three classes per week, $80/month.",
    type: "website",
  },
};

export default function KidsMuayThaiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
