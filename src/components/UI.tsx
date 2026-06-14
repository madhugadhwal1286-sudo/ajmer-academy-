import { motion } from 'motion/react';
import { Phone, MessageCircle } from 'lucide-react';

export const Button = ({ children, variant = 'primary', className = '', onClick }: any) => {
  const variants: any = {
    primary: 'bg-aca-blue text-white hover:bg-aca-blue/90 shadow-md',
    secondary: 'bg-aca-yellow text-aca-dark hover:bg-aca-yellow/90 shadow-md',
    outline: 'border-2 border-aca-blue text-aca-blue hover:bg-aca-blue hover:text-white',
    dark: 'bg-aca-dark text-white hover:bg-aca-dark/90 shadow-md',
  };

  return (
    <button 
      onClick={onClick}
      className={`px-8 py-4 rounded-xl font-bold uppercase tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16 px-4">
    <h2 className={`text-4xl md:text-5xl font-black mb-4 ${light ? 'text-white' : 'text-aca-dark'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`text-lg max-w-2xl mx-auto ${light ? 'text-white/80' : 'text-gray-500 font-medium'}`}>
        {subtitle}
      </p>
    )}
    <div className={`w-24 h-2 mx-auto mt-6 rounded-full ${light ? 'bg-aca-yellow' : 'bg-aca-blue'}`} />
  </div>
);

export const FloatingActions = () => (
  <>
    <a 
      href="https://wa.me/917976827127" 
      target="_blank" 
      rel="noopener noreferrer"
      className="whatsapp-float bg-[#25D366] hover:bg-[#128C7E]"
    >
      <MessageCircle size={32} />
    </a>
    <a 
      href="tel:+917976827127"
      className="fixed bottom-24 right-6 z-50 bg-aca-blue text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform cursor-pointer flex items-center justify-center animate-bounce"
    >
      <Phone size={32} />
    </a>
  </>
);
