import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect } from "react";
import ScrollSmoother from "gsap/ScrollSmoother";

const App = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.5,
      effects: true
    });

    return () => {
      if (smoother) smoother.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="text-zinc-100 bg-black p-4">
      <Navbar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HomePage />
        </div>
      </div>
    </div>
  );
};

export default App;