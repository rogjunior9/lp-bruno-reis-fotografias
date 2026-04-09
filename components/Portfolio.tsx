"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const categories = ["Todos", "Kids", "Fashion", "Urbano", "Natureza"];

const projects = [
  { id: 101, category: "Kids", src: "/kids-1.jpg", title: "Olhar Curioso" },
  { id: 102, category: "Kids", src: "/kids-2.jpg", title: "Luz da Inocência" },
  { id: 103, category: "Fashion", src: "/kids-3.jpg", title: "Minas Fashion Week" },
  { id: 104, category: "Fashion", src: "/kids-4.jpg", title: "Nolita Runway" },
  { id: 105, category: "Kids", src: "/kids-5.jpg", title: "Doce Verão" },
  { id: 1, category: "Urbano", src: "https://images.unsplash.com/photo-1449824913929-49aa76495963?q=80&w=1770&auto=format&fit=crop", title: "São Paulo Vertical" },
  { id: 2, category: "Natureza", src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2070&auto=format&fit=crop", title: "Serra da Canastra" },
  { id: 3, category: "Urbano", src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070&auto=format&fit=crop", title: "Concreto & Luz" },
  { id: 5, category: "Natureza", src: "https://images.unsplash.com/photo-1501854140884-074cf2b21d44?q=80&w=2070&auto=format&fit=crop", title: "Horizonte Perdido" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredProjects = activeCategory === "Todos" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="min-h-screen bg-black text-white py-24 px-6 md:px-20">
      
      <div className="max-w-7xl mx-auto">
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
                <h2 className="text-sm font-bold tracking-[0.2em] text-gray-500 uppercase mb-4">
                    Portfólio
                </h2>
                <h3 className="text-4xl md:text-6xl font-bold leading-tight">
                    Obras Selecionadas
                </h3>
            </div>

            {/* Filtros */}
            <div className="flex gap-4 md:gap-8 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`text-sm uppercase tracking-widest transition-colors whitespace-nowrap ${
                            activeCategory === cat ? "text-white border-b border-white pb-1" : "text-gray-600 hover:text-white"
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
        
        {/* Copy Dinâmico por Categoria */}
        {activeCategory === "Kids" && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xl text-gray-400 mb-8 italic">
                "Do chão, eu vejo o mundo do tamanho deles. E é gigante."
            </motion.p>
        )}
        {activeCategory === "Fashion" && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xl text-gray-400 mb-8 italic">
                "Passarela é palco. E todo palco precisa de um bom ângulo."
            </motion.p>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
                <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    key={project.id}
                    className="group relative aspect-[3/4] overflow-hidden bg-gray-900 cursor-pointer"
                >
                    <Image 
                        src={project.src} 
                        alt={project.title} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Overlay Info */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                        <span className="text-xs text-gray-400 uppercase tracking-widest mb-2">{project.category}</span>
                        <h4 className="text-xl font-bold text-white">{project.title}</h4>
                    </div>
                </motion.div>
            ))}
        </div>

      </div>
    </section>
  );
}
