import React from 'react';
import { openGoogleForm } from '../config/google-forms';

const NewsletterSection = () => {
  const handleNewsletterSubmit = () => {
    openGoogleForm('newsletter');
  };

  return (
    <section className="relative -mb-32 z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1330px]">
        <div className="bg-white rounded-lg shadow-lg p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Coluna Esquerda - Título */}
            <div>
              <h3 className="text-sm lg:text-base font-poppins font-semibold text-[#1C3F60] uppercase tracking-[0.2em] mb-4">
                FIQUE POR DENTRO
              </h3>
              
              <h2 className="text-2xl lg:text-3xl xl:text-4xl font-playfair font-bold text-themisx-gold">
                Assine nossa Newsletter
              </h2>
            </div>
            
            {/* Coluna Direita - Botão */}
            <div>
              <button
                onClick={handleNewsletterSubmit}
                className="w-full px-8 py-4 bg-gradient-to-r from-themisx-gold to-themisx-gold-dark text-white font-poppins font-semibold uppercase tracking-[0.1em] rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 relative overflow-hidden"
                style={{
                  background: 'linear-gradient(90deg, #DBB65E 0%, #98702D 100%)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full animate-shimmer"></div>
                ASSINAR NEWSLETTER
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection; 