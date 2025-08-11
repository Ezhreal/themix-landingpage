import heroBg from '../images/hero-section-bg.jpg';
import heroImg from '../images/hero-section-img.png';
import logo from '../images/logo.png';

export default function HeroSection() {
  return (
    <section 
      className="relative min-h-screen flex items-center"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-[1690px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen">
          
          {/* Coluna da Esquerda - Texto */}
          <div className="flex flex-col justify-center space-y-6 lg:space-y-8 text-center">
            {/* Logo */}
            <div className="mb-4">
              <img 
                src={logo} 
                alt="ThemisX Logo" 
                className="h-12 lg:h-16 mx-auto"
              />
            </div>

            {/* Título Principal */}
            <div className="space-y-2">
              <h2 className="text-4xl lg:text-6xl xl:text-[6.5rem] font-playfair font-bold text-themisx-gold-dark leading-tight" 
                  style={{
                    textShadow: 'inset 2px 2px 4px rgba(0,0,0,0.5), inset -2px -2px 4px rgba(255,255,255,0.3)',
                    WebkitTextStroke: '1px rgba(0,0,0,0.1)'
                  }}>
                MARKETING
              </h2>
              <h3 className="text-4xl lg:text-6xl xl:text-[6.5rem] font-playfair font-bold text-themisx-gold-dark leading-tight"
                  style={{
                    textShadow: 'inset 2px 2px 4px rgba(0,0,0,0.5), inset -2px -2px 4px rgba(255,255,255,0.3)',
                    WebkitTextStroke: '1px rgba(0,0,0,0.1)'
                  }}>
                DIGITAL
              </h3>
              <h4 className="text-2xl lg:text-4xl xl:text-[4.5rem] font-playfair font-semibold text-themisx-gold-dark"
                  style={{
                    textShadow: 'inset 1px 1px 2px rgba(0,0,0,0.3), inset -1px -1px 2px rgba(255,255,255,0.2)',
                    WebkitTextStroke: '0.5px rgba(0,0,0,0.1)'
                  }}>
                ESPECIALIZADO
              </h4>
            </div>

            {/* Subtítulo */}
            <p className="text-lg lg:text-xl text-black font-poppins leading-relaxed max-w-2xl mx-auto">
              Transforme sua presença online e atraia mais pacientes com estratégias digitais feitas exclusivamente para profissionais da saúde. Conquiste autoridade e cresça com ética.
            </p>

            {/* Botão CTA */}
            <div className="text-center mb-8">
              <a href="#consultoria-form">
                <button className="px-8 py-4 bg-gradient-to-r from-themisx-gold to-themisx-gold-dark text-white font-poppins font-semibold uppercase tracking-[0.1em] rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full animate-shimmer"></div>
                  AGENDE SUA CONSULTORIA
                </button>
              </a>
            </div>

            {/* Redes Sociais */}
            <div className="flex justify-center space-x-6">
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

          {/* Coluna da Direita - Imagem */}
          <div className="flex justify-center lg:justify-end items-center">
            <div className="relative">
              <img 
                src={heroImg} 
                alt="Profissionais ThemisX - Marketing Digital Especializado" 
                className="w-full max-w-2xl lg:max-w-3xl xl:max-w-4xl h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 