import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-vexor-black/50 to-vexor-black" />
      </div>

      {/* Background Glows */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
            style={{ y: y1 }}
            className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-vexor-purple/20 blur-[120px] rounded-full mix-blend-screen opacity-60" 
        />
        <motion.div 
            style={{ y: y2 }}
            className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-vexor-darkBlue/40 blur-[100px] rounded-full mix-blend-screen opacity-60" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:text-left"
        >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm"
            >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vexor-purple opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-vexor-purple"></span>
                </span>
                <span className="text-xs font-bold text-white tracking-widest uppercase font-display">Contabilidade Tech</span>
            </motion.div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-8 tracking-tight text-white">
            O futuro <br />
            financeiro <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vexor-purple to-white/80">da sua Agência</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-xl leading-relaxed mx-auto lg:mx-0 font-light">
            Inteligência tributária e BPO Financeiro desenhados para profissionais da economia criativa. Foque no seu talento, nós garantimos a precisão dos números.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#contact" className="group flex items-center justify-center gap-2 bg-vexor-purple text-white px-8 py-4 rounded-lg font-bold tracking-wide transition-all hover:bg-[#6139be] hover:shadow-[0_0_30px_-10px_#7246D5]">
              Simular Economia
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#services" className="flex items-center justify-center gap-2 bg-transparent border border-white/10 text-white px-8 py-4 rounded-lg font-medium hover:bg-white/5 transition-colors hover:border-white/20">
              Explorar Serviços
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-sm text-gray-500 font-medium">
            <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-vexor-purple" />
                <span>Abertura Grátis</span>
            </div>
            <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-vexor-purple" />
                <span>Atendimento Humanizado</span>
            </div>
          </div>
        </motion.div>

        {/* Abstract Visual representation */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
           className="relative h-[600px] w-full hidden lg:flex items-center justify-center perspective-1000"
        >
            {/* Background decorative shape */}
            <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-vexor-purple/20 to-transparent rounded-full blur-[80px] animate-pulse" />

            {/* Glass Cards Composition */}
            <div className="relative z-10 transform rotate-y-12 hover:rotate-y-0 transition-transform duration-700 ease-out">
                <div className="w-80 bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-vexor-purple to-transparent"></div>
                    <div className="flex justify-between items-center mb-8">
                        <div className="h-3 w-3 rounded-full bg-red-500/20"></div>
                        <div className="h-2 w-12 bg-white/10 rounded"></div>
                    </div>
                    <div className="space-y-4">
                        <div className="h-24 w-full bg-gradient-to-b from-white/5 to-transparent rounded-lg border border-white/5 p-4">
                            <div className="text-2xl font-display font-bold text-white">R$ 42.8k</div>
                            <div className="text-xs text-gray-500 mt-1">Faturamento Mensal</div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div className="h-20 w-full bg-white/5 rounded-lg border border-white/5 p-3">
                                <div className="w-8 h-8 rounded-full bg-vexor-purple/20 flex items-center justify-center mb-2">
                                    <div className="w-4 h-4 border-2 border-vexor-purple rounded-full"></div>
                                </div>
                             </div>
                             <div className="h-20 w-full bg-white/5 rounded-lg border border-white/5 p-3"></div>
                        </div>
                    </div>
                </div>

                {/* Floating Element */}
                <motion.div 
                    animate={{ y: [0, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                    className="absolute -right-12 top-20 w-48 bg-[#111] border border-white/10 rounded-xl p-4 shadow-xl backdrop-blur-md"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                            <span className="text-green-500 text-xl">↗</span>
                        </div>
                        <div>
                            <div className="text-sm font-bold text-white">+24%</div>
                            <div className="text-[10px] text-gray-400">Lucro Líquido</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-vexor-black to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;