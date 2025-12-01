import HeroSection from "../components/HeroSection";
import ImageMarquee from "../components/ImageMarquee";
import { marqueeImages } from "../data/images";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ImageMarquee images={marqueeImages} />
    </>
  );
}
