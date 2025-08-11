import React, { useState } from 'react';
import footerBg from '../images/footer-section-bg.jpg';
import { sendEmail } from '../config/google-forms';

const FooterSection = () => {
  const [formData, setFormData] = useState({
    nomeCompleto: '',
    especialidade: '',
    nomeClinica: '',
    email: '',
    whatsapp: '',
    cidadeEstado: '',
    linkInstagram: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Criar corpo do email
    const subject = 'Nova consultoria solicitada - ThemisX';
    const body = `
Nome: ${formData.nomeCompleto}
Especialidade: ${formData.especialidade}
Clínica: ${formData.nomeClinica}
Email: ${formData.email}
WhatsApp: ${formData.whatsapp}
Cidade/Estado: ${formData.cidadeEstado}
Instagram/Site: ${formData.linkInstagram}
    `;
    
    // Enviar email para themisx.co@gmail.com
    sendEmail(subject, body);
    
    // Limpar formulário
    setFormData({
      nomeCompleto: '',
      especialidade: '',
      nomeClinica: '',
      email: '',
      whatsapp: '',
      cidadeEstado: '',
      linkInstagram: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <footer 
      className="relative lg:pt-40 overflow-hidden"
      style={{
        backgroundImage: `url(${footerBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container py-16 lg:py-24 pt-40 mx-auto px-4 sm:px-6 lg:px-8 max-w-[1330px] relative z-10">
        
        {/* Grid principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          
          {/* Coluna Esquerda - Informações de Contato (1/3) */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="text-sm lg:text-base font-poppins font-semibold text-[#1C3F60] uppercase tracking-[0.2em] mb-4">
                CONTATO
              </h3>
              
              <h2 className="text-2xl lg:text-4xl xl:text-5xl font-playfair font-bold text-themisx-gold mb-8">
                Agende sua consultoria
              </h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm lg:text-base font-poppins font-semibold text-[#1C3F60] uppercase tracking-[0.2em] mb-2">
                  WHATSAPP
                </p>
                <p className="text-lg lg:text-xl font-poppins text-[#1C3F60]">
                  31 9 9999 9999
                </p>
              </div>
              
              <div>
                <p className="text-sm lg:text-base font-poppins font-semibold text-[#1C3F60] uppercase tracking-[0.2em] mb-2">
                  EMAIL
                </p>
                <p className="text-lg lg:text-xl font-poppins text-[#1C3F60]">
                  themisx.co@gmail.com
                </p>
              </div>
            </div>
            
            <div className="pt-8">
              <h4 className="text-lg lg:text-xl font-playfair font-bold text-themisx-gold mb-6">
                Nossas redes
              </h4>
              
              <div className="flex space-x-6">
                {/* Facebook */}
                <a href="#" className="text-[#98702D] hover:text-themisx-gold-dark transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                
                {/* Instagram */}
                <a href="#" className="text-[#98702D] hover:text-themisx-gold-dark transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                
                {/* LinkedIn */}
                <a href="#" className="text-[#98702D] hover:text-themisx-gold-dark transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          {/* Coluna Direita - Formulário (2/3) */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Primeira linha - 2 colunas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label htmlFor="nomeCompleto" className="block text-sm font-poppins font-semibold text-[#1C3F60] mb-2">
                    NOME COMPLETO
                  </label>
                  <input
                    type="text"
                    id="nomeCompleto"
                    name="nomeCompleto"
                    value={formData.nomeCompleto}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-themisx-gold focus:border-transparent font-poppins text-[#1C3F60]"
                    placeholder="Seu nome completo"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="especialidade" className="block text-sm font-poppins font-semibold text-[#1C3F60] mb-2">
                    ESPECIALIDADE
                  </label>
                  <input
                    type="text"
                    id="especialidade"
                    name="especialidade"
                    value={formData.especialidade}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-themisx-gold focus:border-transparent font-poppins text-[#1C3F60]"
                    placeholder="Sua especialidade"
                    required
                  />
                </div>
              </div>
              
              {/* Segunda linha - 2 colunas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label htmlFor="nomeClinica" className="block text-sm font-poppins font-semibold text-[#1C3F60] mb-2">
                    NOME DA CLÍNICA
                  </label>
                  <input
                    type="text"
                    id="nomeClinica"
                    name="nomeClinica"
                    value={formData.nomeClinica}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-themisx-gold focus:border-transparent font-poppins text-[#1C3F60]"
                    placeholder="Nome da sua clínica"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-poppins font-semibold text-[#1C3F60] mb-2">
                    E-MAIL
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-themisx-gold focus:border-transparent font-poppins text-[#1C3F60]"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
              </div>
              
              {/* Terceira linha - 2 colunas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-poppins font-semibold text-[#1C3F60] mb-2">
                    WHATSAPP
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-themisx-gold focus:border-transparent font-poppins text-[#1C3F60]"
                    placeholder="(31) 99999-9999"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="cidadeEstado" className="block text-sm font-poppins font-semibold text-[#1C3F60] mb-2">
                    CIDADE/ESTADO
                  </label>
                  <input
                    type="text"
                    id="cidadeEstado"
                    name="cidadeEstado"
                    value={formData.cidadeEstado}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-themisx-gold focus:border-transparent font-poppins text-[#1C3F60]"
                    placeholder="Belo Horizonte/MG"
                    required
                  />
                </div>
              </div>
              
              {/* Quarta linha - campo único ocupando toda a largura */}
              <div>
                <label htmlFor="linkInstagram" className="block text-sm font-poppins font-semibold text-[#1C3F60] mb-2">
                  LINK DO INSTAGRAM OU SITE ATUAL
                </label>
                <input
                  type="url"
                  id="linkInstagram"
                  name="linkInstagram"
                  value={formData.linkInstagram}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-themisx-gold focus:border-transparent font-poppins text-[#1C3F60]"
                  placeholder="https://instagram.com/seuperfil"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-themisx-gold to-themisx-gold-dark text-white font-poppins font-semibold uppercase tracking-[0.1em] rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full animate-shimmer"></div>
                AGENDE SUA CONSULTORIA
              </button>
            </form>
          </div>
        </div>
        
      </div>
      
      {/* Linha dourada de fora a fora */}
      <div className="w-full bg-[#BF9C48] mt-16" style={{ height: '0.5px' }}></div>
      
      {/* Copyright */}
      <div className="text-center mt-8 pb-8">
        <p className="text-sm lg:text-base text-black font-poppins">
          ©2025 - ThemisX | Todos direitos reservados
        </p>
      </div>
    </footer>
  );
};

export default FooterSection; 