import React from 'react';

const Marquee: React.FC = () => {
  return (
    <div className="w-full overflow-hidden bg-vexor-purple py-4 rotate-[-2deg] scale-110 origin-center my-12 border-y-4 border-black">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center mx-4">
                <span className="text-2xl font-display font-bold text-white uppercase tracking-widest">Contabilidade Digital</span>
                <span className="mx-6 text-black">✦</span>
                <span className="text-2xl font-display font-bold text-black uppercase tracking-widest">Alta Performance</span>
                <span className="mx-6 text-white">✦</span>
            </div>
        ))}
      </div>
      <style>{`
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Marquee;
