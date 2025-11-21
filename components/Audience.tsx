import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Megaphone, Code, Smartphone, Monitor, Camera } from 'lucide-react';

const audiences = [
  { label: 'Designers & Diretores', icon: PenTool },
  { label: 'Agências de Marketing', icon: Megaphone },
  { label: 'Desenvolvedores & Tech', icon: Code },
  { label: 'Influenciadores', icon: Smartphone },
  { label: 'Startups Digitais', icon: Monitor },
  { label: 'Produtoras de Vídeo', icon: Camera },
];

const Audience: React.FC = () => {
  return (
    <section id="audience" className="py-32 bg-[#050507]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight"
            >
              Falamos a língua <br />
              <span className="text-vexor-purple">criativa.</span>
            </motion.h2>
            
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed font-light">
                <p>
                Sabemos que o seu dia a dia não é sobre DARFs e balancetes. É sobre prazos, criatividade e entregas.
                </p>
                <p>
                A Vexor foi desenhada para atender quem constrói o digital. Lidamos com a complexidade de contratos de vesting, recebimentos do exterior (AdSense, Upwork) e gestão de times remotos, para que você tenha paz de espírito.
                </p>
            </div>
            
            <div className="mt-10">
                <a href="#contact" className="inline-flex items-center text-white font-bold border-b-2 border-vexor-purple pb-1 hover:text-vexor-purple transition-colors text-lg">
                Agendar consultoria técnica
                </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {audiences.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -5, backgroundColor: 'rgba(114, 70, 213, 0.1)' }}
                  className="aspect-[4/3] rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col items-center justify-center text-center p-6 cursor-default transition-colors group"
                >
                  <div className="mb-4 text-gray-400 group-hover:text-vexor-purple transition-colors transform group-hover:scale-110 duration-300">
                    <item.icon size={32} strokeWidth={1.5} />
                  </div>
                  <span className="font-medium font-display text-white/90 text-sm md:text-base">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Audience;