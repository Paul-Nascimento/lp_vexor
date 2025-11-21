import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-vexor-black">
        <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-vexor-purple/5 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-0 lg:gap-16 bg-white/[0.02] border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl">
          
          <div className="p-10 md:p-16 bg-gradient-to-br from-vexor-purple/20 to-transparent flex flex-col justify-between relative">
             {/* Decorative circles */}
             <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -left-20 w-60 h-60 bg-vexor-purple/30 rounded-full blur-[80px]"></div>
             </div>

            <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                    Vamos escalar <br/> o seu negócio?
                </h2>
                <p className="text-white/70 mb-12 text-lg max-w-md">
                    Preencha o formulário e receba uma proposta personalizada de contabilidade consultiva em até 24 horas.
                </p>

                <div className="space-y-8">
                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white shrink-0">
                            <Mail size={22} />
                        </div>
                        <div>
                            <p className="text-xs text-white/50 uppercase tracking-wider font-bold mb-1">Email</p>
                            <p className="text-white font-medium text-lg">contato@vexor.com.br</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white shrink-0">
                            <Phone size={22} />
                        </div>
                         <div>
                            <p className="text-xs text-white/50 uppercase tracking-wider font-bold mb-1">Telefone / WhatsApp</p>
                            <p className="text-white font-medium text-lg">+55 (11) 99999-9999</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white shrink-0">
                            <MapPin size={22} />
                        </div>
                         <div>
                            <p className="text-xs text-white/50 uppercase tracking-wider font-bold mb-1">Escritório</p>
                            <p className="text-white font-medium text-lg">São Paulo, SP</p>
                            <p className="text-white/60 text-sm">Atendimento Digital em todo Brasil</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="mt-12 relative z-10">
                 <p className="text-white/40 text-sm">© Vexor Contabilidade. Todos os direitos reservados.</p>
            </div>
          </div>

          <div className="p-10 md:p-16 bg-black/20 backdrop-blur-sm">
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium ml-1">Nome Completo</label>
                <input 
                    type="text" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 focus:border-vexor-purple focus:bg-white/[0.05] focus:outline-none transition-all" 
                    placeholder="Como devemos te chamar?" 
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-medium ml-1">Email</label>
                    <input 
                        type="email" 
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 focus:border-vexor-purple focus:bg-white/[0.05] focus:outline-none transition-all" 
                        placeholder="seu@email.com" 
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-medium ml-1">Telefone</label>
                    <input 
                        type="tel" 
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 focus:border-vexor-purple focus:bg-white/[0.05] focus:outline-none transition-all" 
                        placeholder="(00) 00000-0000" 
                    />
                 </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium ml-1">Segmento</label>
                <select className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 focus:border-vexor-purple focus:bg-white/[0.05] focus:outline-none transition-all appearance-none">
                  <option className="bg-[#111]">Marketing & Publicidade</option>
                  <option className="bg-[#111]">Design & Criativo</option>
                  <option className="bg-[#111]">Desenvolvimento & TI</option>
                  <option className="bg-[#111]">Influenciador / Creator</option>
                  <option className="bg-[#111]">E-commerce</option>
                  <option className="bg-[#111]">Outros</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium ml-1">Como podemos ajudar?</label>
                <textarea 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 focus:border-vexor-purple focus:bg-white/[0.05] focus:outline-none transition-all h-32 resize-none" 
                    placeholder="Descreva brevemente sua necessidade..."
                ></textarea>
              </div>

              <button 
                type="button" 
                className="w-full group bg-vexor-purple hover:bg-[#6139be] text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-vexor-purple/20 hover:shadow-vexor-purple/40 mt-4"
              >
                <span>Solicitar Proposta</span>
                <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;