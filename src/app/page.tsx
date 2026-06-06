import Hero from "@/components/Hero";
import About from "@/components/About";
import MentorGrid from "@/components/MentorGrid";
import BookingSection from "@/components/BookingSection";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <MentorGrid />
      <BookingSection />
    </main>
  );
}
