import React from "react";
import HeroSection from "./components/HeroSection";

const App: React.FC = () => {
  return (
    <div className="bg-gray-50">
      <HeroSection />
      <div className="min-h-[2000px]"></div>
      <div id="get-started" className="bg-white rounded-2xl shadow-md px-6 py-12 md:px-16 md:py-20">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-7xl mx-auto">Onother Section</h2>
      </div>
    </div>
  );
};

export default App;
