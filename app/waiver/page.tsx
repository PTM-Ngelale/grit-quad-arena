import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WaiverForm from "@/components/WaiverForm";

export const metadata: Metadata = {
  title: "Sign the Waiver — GRIT Quad Biking Arena",
  description:
    "Every rider signs the GRIT waiver before riding. Sign online in a minute, before you arrive or at the arena.",
};

export default function WaiverPage() {
  return (
    <main className="bg-grit-black min-h-screen">
      <Navbar />

      <section className="pt-40 pb-16 bg-grit-black border-b border-grit-grey">
        <div className="max-w-6xl mx-auto px-6">
          <p className="font-body text-grit-sand text-xs tracking-widest uppercase mb-4">
            Before You Ride
          </p>
          <h1 className="font-display text-grit-white text-6xl md:text-8xl leading-none">
            Sign the <span className="text-grit-orange">Waiver</span>
          </h1>
          <p className="font-body text-grit-white/60 text-sm leading-relaxed max-w-xl mt-6">
            Every rider needs a signed waiver: one form per person. Riders
            under 18 need a parent or guardian to sign for them. It takes about
            a minute, and you can do it before you arrive or at the arena.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-2xl mx-auto px-6">
          <WaiverForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
