"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
        {/* Simulação de imagem - Substituir por foto real depois */}
        <div 
            className="w-full h-full bg-[url('https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2070&auto=format&fit=crop')] 
            bg-cover bg-center bg-no-repeat opacity-60 scale-105 animate-slow-zoom"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
            O mundo tem ângulos <br />
            <span className="text-gray-400">que só quem para consegue ver.</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light"
        >
          Fotografia não é sobre onde seus pés estão, mas sobre onde sua mente alcança.
        </motion.p>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
            <button className="px-8 py-3 border border-white/30 rounded-full hover:bg-white hover:text-black transition-all duration-300 tracking-widest text-sm uppercase w-full sm:w-auto">
                Ver Portfólio
            </button>
            <button className="px-8 py-3 bg-white text-black rounded-full hover:bg-gray-200 transition-all duration-300 tracking-widest text-sm uppercase w-full sm:w-auto font-medium">
                Fale Comigo
            </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
        >
            <ChevronDown className="w-8 h-8 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
