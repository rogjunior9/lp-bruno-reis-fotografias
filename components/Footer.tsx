"use client";

import { motion } from "framer-motion";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white pt-20 pb-10 px-6 md:px-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Coluna 1: Marca */}
        <div className="col-span-1 md:col-span-1">
            <h4 className="font-serif text-2xl font-bold mb-6">BRUNO REIS</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Capturando a essência do mundo sob uma nova perspectiva. Fotografia acessível, artística e humana.
            </p>
            <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Mail size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <Phone size={18} />
                </a>
            </div>
        </div>

        {/* Coluna 2: Links Rápidos */}
        <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Navegação</h5>
            <ul className="space-y-4 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Portfólio</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
            </ul>
        </div>

        {/* Coluna 3: Serviços */}
        <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Serviços</h5>
            <ul className="space-y-4 text-sm text-gray-300">
                <li>Ensaios Externos</li>
                <li>Eventos Corporativos</li>
                <li>Retratos Artísticos</li>
                <li>Projetos Sociais</li>
            </ul>
        </div>

        {/* Coluna 4: Contato (Dados Fakes para substituir) */}
        <div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Contato</h5>
            <ul className="space-y-4 text-sm text-gray-300">
                <li className="flex items-start gap-3">
                    <MapPin size={16} className="mt-1 text-gray-500" />
                    <span>
                        Belo Horizonte, MG<br />
                        Atendimento em todo Brasil
                    </span>
                </li>
                <li className="flex items-center gap-3">
                    <Mail size={16} className="text-gray-500" />
                    <span>contato@brunoreis.com</span>
                </li>
                <li className="flex items-center gap-3">
                    <Phone size={16} className="text-gray-500" />
                    <span>(31) 99999-9999</span>
                </li>
            </ul>
        </div>
      </div>

      {/* Linha Final */}
      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-4">
        <p>© {new Date().getFullYear()} Bruno Reis Fotografia. Todos os direitos reservados.</p>
        <div className="flex gap-6">
            <span>CNPJ: 00.000.000/0001-00</span>
            <a href="#" className="hover:text-gray-400">Política de Privacidade</a>
        </div>
      </div>
    </footer>
  );
}
