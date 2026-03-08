import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import VideoGrid from "@/components/VideoGrid";
import Quiz from "@/components/Quiz";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <VideoGrid />
      <HowItWorks />
      <Quiz />
      <Footer />
    </main>
  );
}
