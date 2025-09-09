import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import Mockup from "../assets/exemploSite_2.png";

const Hero = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const particlesLoaded = async (container?: unknown): Promise<void> => {
    console.log("Particles loaded:", container);
  };

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      particles: {
        number: { value: 100, density: { enable: true, area: 800 } },
        color: { value: "#3cbd91" },
        shape: { type: "circle" },
        opacity: { value: 0.7 },
        size: { value: { min: 1, max: 5 } },
        move: { enable: true, speed: 4, outModes: "bounce" as const },
        links: { enable: true, distance: 150, color: "#3cbd91", opacity: 0.3, width: 1 },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "repulse" },
          onClick: { enable: true, mode: "push" },
        },
        modes: {
          repulse: { distance: 120, duration: 0.5 },
          push: { quantity: 4 },
        },
      },
      detectRetina: true,
    }),
    []
  );

  return (
    <section className="relative bg-[#1E3A8A] text-white flex items-center justify-center min-h-[90vh] overflow-hidden">
      {init && (
        <Particles
          id="tsparticles"
          particlesLoaded={particlesLoaded}
          options={options}
          className="absolute inset-0 z-0"
          style={{ width: "100%", height: "100%" }}
        />
      )}
      <div className="relative z-20 container mx-auto flex flex-col-reverse md:flex-row items-center gap-12 px-6">
        <motion.div
          className="md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
            Transformamos sua ideia em{" "}
            <span className="text-[#3cbd91]">soluções digitais profissionais</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-gray-200 drop-shadow-md">
            Sites, sistemas e aplicativos feitos sob medida para destacar sua marca no digital.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <motion.a
              href="#contato"
              className="bg-[#3cbd91] text-[#1E3A8A] font-semibold py-3 px-8 rounded-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
              whileHover={{ scale: 1.07, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Solicitar Orçamento
            </motion.a>
            <motion.a
              href="#portfolio"
              className="border-2 border-white font-semibold py-3 px-8 rounded-xl hover:bg-white hover:text-[#1E3A8A] transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ver Portfólio
            </motion.a>
          </div>
        </motion.div>
        <motion.div
          className="md:w-1/2 flex justify-center relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.10, rotate: 1 }}
        >
          <img
            src={Mockup}
            alt="Mockup de site"
            className="rounded-3xl shadow-2xl border-4 border-[#3cbd91]/70"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
