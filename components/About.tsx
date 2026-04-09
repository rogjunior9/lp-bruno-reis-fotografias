"use client";

import { motion } from "framer-motion";
import { Camera, Eye, Heart } from "lucide-react";

export default function About() {
  return (
    <section className="min-h-screen bg-neutral-900 text-white py-20 px-6 md:px-20 flex flex-col justify-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Coluna de Texto (A História) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-sm font-bold tracking-[0.2em] text-gray-500 uppercase mb-4">
            Sobre o Artista
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
            A Criatividade Nasce <br />
            <span className="text-gray-400">da Perspectiva.</span>
          </h3>
          
          <div className="space-y-6 text-lg text-gray-300 font-light leading-relaxed">
            <p>
              Muitos fotógrafos buscam o ângulo perfeito. Eu vivo nele.
            </p>
            <p>
              A cadeira de rodas, para muitos um símbolo de limitação, para mim se tornou um tripé natural. 
              Ela me dá estabilidade e uma visão privilegiada: o <strong className="text-white">Low Angle</strong>.
            </p>
            <p>
              Enquanto o mundo passa apressado na altura dos olhos, eu capturo a imponência, a textura e a essência 
              que se escondem nos detalhes do chão e na grandeza do céu.
            </p>
            <p className="italic text-white/60 border-l-2 border-white/20 pl-4 py-2">
              "Meu trabalho é convidar você a baixar a guarda e olhar para cima."
            </p>
          </div>

          {/* Ícones de Diferencial */}
          <div className="grid grid-cols-3 gap-8 mt-12 border-t border-white/10 pt-8">
            <div className="flex flex-col items-center md:items-start gap-2">
              <Eye className="w-6 h-6 text-white" />
              <span className="text-xs uppercase tracking-widest text-gray-500">Olhar Único</span>
            </div>
            <div className="flex flex-col items-center md:items-start gap-2">
              <Camera className="w-6 h-6 text-white" />
              <span className="text-xs uppercase tracking-widest text-gray-500">Técnica</span>
            </div>
            <div className="flex flex-col items-center md:items-start gap-2">
              <Heart className="w-6 h-6 text-white" />
              <span className="text-xs uppercase tracking-widest text-gray-500">Sensibilidade</span>
            </div>
          </div>
        </motion.div>

        {/* Coluna Visual (A Foto do Artista ou Conceitual) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative aspect-[3/4] w-full max-w-md mx-auto md:ml-auto"
        >
          {/* Moldura / Efeito */}
          <div className="absolute inset-0 border border-white/10 translate-x-4 translate-y-4 -z-10" />
          
          {/* Placeholder da Foto */}
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1554048612-387768052bf7?q=80&w=1935&auto=format&fit=crop')] bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700" />
          
          <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-sm px-4 py-2 border border-white/10">
            <span className="text-xs uppercase tracking-widest text-white">Bruno Reis</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
