"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [bgSolid, setBgSolid] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    // Esconde o menu ao rolar para baixo, mostra ao subir
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    // Fundo sólido após passar do topo
    if (latest > 50) {
        setBgSolid(true);
    } else {
        setBgSolid(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${bgSolid ? "bg-black/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="relative w-48 h-16 flex items-center overflow-hidden">
             <Image 
                src="/logo-header.jpg" 
                alt="Bruno Reis Fotografia" 
                fill 
                className="object-contain object-left"
                priority
             />
        </div>

        {/* Menu Desktop */}
        <nav className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-gray-300">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">Sobre</a>
          <a href="#" className="hover:text-white transition-colors">Portfólio</a>
          <a href="#" className="hover:text-white transition-colors">Contato</a>
        </nav>

        {/* Mobile Menu Icon (Placeholder) */}
        <div className="md:hidden text-white">
            <span className="text-xs uppercase tracking-widest">Menu</span>
        </div>
      </div>
    </motion.header>
  );
}
