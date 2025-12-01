// src/App.jsx
import { useState } from "react";
import Loader from "./components/Loader.jsx";
import HeroSection from "./components/HeroSection.jsx";
import { galleryImages } from "./data/images.js";
import HeroVideoSection from "./components/HeroVideoSection.jsx";



export default function App() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <>
      {showLoader && (
        <Loader onFinish={() => setShowLoader(false)} />
      )}

      {!showLoader && (
        <HeroSection images={galleryImages} />
      )}
       <HeroVideoSection />
    </>
  );
}
