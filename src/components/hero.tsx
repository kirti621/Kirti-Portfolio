import { motion } from "framer-motion";

import { kirtiPortrait } from "../assets";
import { ComputersCanvas } from "./canvas";
import { styles } from "../styles";
import { cn } from "../utils/lib";

// Hero
export const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto touch-pan-y">
      <div
        className={cn(
          styles.paddingX,
          "absolute inset-0 top-30 max-w-7xl mx-auto flex flex-row items-start gap-5 z-10 pointer-events-auto md:pointer-events-none",
        )}
      >
        {/* Title */}
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        {/* About Me */}
        <div className="pointer-events-auto">
          <h1 className={cn(styles.heroHeadText, "text-white")}>
            Hi, I'm <span className="text-[#915eff]">Kirti</span>
          </h1>
          <p className={cn(styles.heroSubText, "mt-2 max-w-md text-white-100 md:max-w-[min(40vw,28rem)]")}>
            Full-Stack Developer & AI/ML Enthusiast building smart, interactive web apps.
              <br className="sm:block hidden" />
            Let's turn ideas into intelligent products!
          </p>
        </div>
      </div>

      <img
        src={kirtiPortrait}
        alt="Kirti"
        className="pointer-events-none absolute right-0 top-24 z-[1] hidden size-[min(36vw,28rem)] rounded-full border-2 border-[#915EFF] object-cover shadow-[0_0_35px_rgba(145,94,255,0.5)] md:block lg:right-4 lg:top-28"
      />

      {/* Computer Model */}
      <ComputersCanvas />

      {/* Scroll to about section */}
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center z-10">
        <a href="#about">
          <div className="w-[35px] h-16 rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};
