import React from 'react';
import { VexorLogo, VexorText } from './VexorLogo';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020202] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="text-vexor-purple">
                <VexorLogo className="w-8 h-8" />
              </div>
              <VexorText className="text-white text-2xl" />
            </div>
            <p className="text-gray-500 max-w-sm mb-6">
              Contabilidade consultiva desenhada para a nova economia. Transformamos burocracia em inteligência de dados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-vexor-purple hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-vexor-purple hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-vexor-purple hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold font-display mb-6">Empresa</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#about" className="hover:text-vexor-purple transition-colors">Sobre Nós</a></li>
              <li><a href="#careers" className="hover:text-vexor-purple transition-colors">Carreiras</a></li>
              <li><a href="#blog" className="hover:text-vexor-purple transition-colors">Blog</a></li>
              <li><a href="#partners" className="hover:text-vexor-purple transition-colors">Parceiros</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold font-display mb-6">Legal</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-vexor-purple transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-vexor-purple transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-vexor-purple transition-colors">LGPD</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Vexor Contabilidade. Todos os direitos reservados.
          </p>
          <p className="text-gray-700 text-xs">
            Design inspirado em Identity Brandbook
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
