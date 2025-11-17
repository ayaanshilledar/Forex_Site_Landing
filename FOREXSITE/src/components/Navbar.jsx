import { Command } from "lucide-react"
import { useEffect, useState } from "react"

const Navbar = () => {
          const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
    
  return (
    <header
        className={`fixed cursor-pointer top-3.5 left-1/2 -translate-x-1/2 transition-all duration-300 rounded-full z-50
            ${isScrolled 
            ? "h-14 bg-[#1b1b1b]/40 backdrop-blur-xl border border-white/10 scale-95 w-[90%] max-w-2xl" 
            : "h-14 bg-[#1b1b1b]  w-[95%] max-w-3xl"
            }`}
>
        <div className="mx-auto h-full px-6">
        
        <nav className="centered-row justify-between h-full">
            {/* Logo */}
            <div className="centered-row gap-2 hover:-translate-y-1 duration-200 transition-all ease-out">
                <Command className="w-5 h-5 text-indigo-400" />
                <span className="font-bold text-base clash-display ">ForexTrade</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:items-center gap-6">
                {["Features", "Pricing", "Resources"].map((item, index) => (
                <a
                    key={index}
                    href="nav_link"
                    className="text-sm text-zinc-300/90 hover:text-indigo-200 hover:-translate-y-1 ease-out transition-all duration-300"
                >
                    {item}
                </a>
                ))}

                <button className="clash-display text-base bg-gradient-to-r from-indigo-400 to-indigo-600 px-4 py-2 rounded-full  duration-200 transition-all ease-out hover:shadow-lg hover:shadow-indigo-900">
                Start Trading
                </button>
            </div>

            {/* Mobile Navigation */}
            <button
                type="button"
                className="md:hidden glass p-1 rounded-md flex "
            >
                <img src="/menu.svg" alt="Menu" className="w-8 h-8" />
            </button>
            </nav>

        </div>
     </header>
  )
}

export default Navbar