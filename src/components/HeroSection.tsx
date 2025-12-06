import React from "react";
import heroIllustration from "../assets/hero.png";

const HeroSection: React.FC = () => {
  const handleGetStarted = (): void => {
    const target = document.getElementById("get-started");
    if (target) target.scrollIntoView({ behavior: "smooth" });
    else console.log("Get Started clicked");
  };

  const handleWatchDemo = (): void => {
    console.log("Watch Demo clicked");
  };

  return (
    <section className="bg-white rounded-2xl shadow-md px-6 py-12 md:px-16 md:py-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            UNLOCK YOUR CREATIVE FLOW
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0">
            Simplify your projects, collaborate effortlessly, and bring ideas to life
            with our intuitive platform.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center sm:items-start gap-4 justify-center lg:justify-start">
            <button
              onClick={handleGetStarted}
              type="button"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 shadow hover:scale-105 transition"
            >
              Get Started
            </button>

            <button
              onClick={handleWatchDemo}
              type="button"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium border border-indigo-200 text-indigo-600 hover:shadow-md hover:scale-105 transition"
            >
              Watch Demo
            </button>
          </div>
        </div>
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="w-full max-w-md rounded-xl overflow-hidden shadow-sm">
            <img
              src={heroIllustration}
              alt="Hero Illustration"
              className="w-full object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
