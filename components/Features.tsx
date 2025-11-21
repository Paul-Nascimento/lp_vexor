import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, ShieldCheck, Zap, Layers, Users, Cpu, ArrowUpRight } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-vexor-black relative border-t border-white/5">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }} 
              whileInView={{ opacity: 1, y: 0 }}
              className="text-vexor-purple font-bold tracking-widest uppercase text-xs mb-4 block"
            >
              Expertise Vexor
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight"
            >
              Arquitetura financeira <br/> para o digital.
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-md text-lg"
          >
            Não somos apenas contadores. Somos parceiros estratégicos que utilizam tecnologia para escalar sua operação.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 - Large */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 p-10 rounded-3xl bg-[#0A0A0A] border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:opacity-40 transition-opacity">
                <BarChart3 size={120} className="text-vexor-purple" />
            </div>
            <div className="relative z-10">
                <div className="w-14 h-14 bg-vexor-purple/10 rounded-2xl flex items-center justify-center text-vexor-purple mb-6 border border-vexor-purple/20">
                    <Layers className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 font-display">BPO Financeiro Completo</h3>
                <p className="text-gray-400 leading-relaxed max-w-lg">
                    Terceirize a operação financeira da sua agência. Gerenciamos contas a pagar, receber, emissão de notas e fluxo de caixa diário. Você toma as decisões, nós executamos o processo.
                </p>
            </div>
          </motion.div>

          {/* Feature 2 */}
          <motion.div 
             whileHover={{ y: -5 }}
             className="p-10 rounded-3xl bg-[#0A0A0A] border border-white/10 group hover:border-vexor-purple/30 transition-colors"
          >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:bg-vexor-purple group-hover:text-white transition-colors">
                    <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-display">Planejamento Tributário</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                    Análise de CNAEs e regimes tributários para reduzir legalmente sua carga de impostos (Fator R, Simples Nacional vs Lucro Presumido).
                </p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div 
             whileHover={{ y: -5 }}
             className="p-10 rounded-3xl bg-[#0A0A0A] border border-white/10 group hover:border-vexor-purple/30 transition-colors"
          >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:bg-vexor-purple group-hover:text-white transition-colors">
                    <Cpu className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-display">Contabilidade Tech</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                    Integração direta com bancos digitais e plataformas de gestão. Adeus malotes e papéis. Tudo 100% na nuvem.
                </p>
          </motion.div>

          {/* Feature 4 - Large */}
          <motion.div 
             whileHover={{ y: -5 }}
             className="md:col-span-2 p-10 rounded-3xl bg-[#0A0A0A] border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-vexor-purple/10 rounded-full blur-[80px] group-hover:bg-vexor-purple/20 transition-all"></div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8">
                <div className="flex-1">
                    <div className="w-14 h-14 bg-vexor-purple/10 rounded-2xl flex items-center justify-center text-vexor-purple mb-6 border border-vexor-purple/20">
                        <Users className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 font-display">Gestão de Pessoas & Folha</h3>
                    <p className="text-gray-400 leading-relaxed">
                        Cuidamos de toda a parte trabalhista. Contratação CLT, estágio, gestão de pró-labore e distribuição de lucros isentos para sócios.
                    </p>
                </div>
                <div className="flex-shrink-0">
                    <button className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                        <ArrowUpRight />
                    </button>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;