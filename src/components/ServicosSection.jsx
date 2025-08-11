import iconBubble from '../images/icon-bubble-text.png';
import iconBullhorn from '../images/icon-bullhorn-solid.png';
import iconGlobe from '../images/icon-globe-solid.png';

export default function ServicosSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1330px]">
        
        {/* Cabeçalho */}
        <div className="text-center mb-12 lg:mb-16">
          <h3 className="text-sm lg:text-base font-poppins font-semibold text-themisx-blue-dark uppercase tracking-[0.2em] mb-4">
            NOSSOS SERVIÇOS
          </h3>
          
          <h2 className="text-2xl lg:text-4xl xl:text-5xl font-playfair font-bold mb-8 relative"
              style={{
                background: 'linear-gradient(135deg, #DBB65E 0%, #98702D 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            Integramos serviços digitais pensados especificamente suas necessidades
            <div className="w-1/4 h-0.5 bg-gradient-to-r from-themisx-gold to-themisx-gold-dark mx-auto mt-4"></div>
          </h2>
          
          <p className="text-lg lg:text-xl text-black font-poppins leading-relaxed max-w-4xl mx-auto">
            Desenvolvemos estratégias personalizadas que respeitam as normas dos conselhos profissionais enquanto maximizam sua visibilidade e autoridade.
          </p>
        </div>

        {/* Cards de Serviços */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 mt-16">
          
          {/* Card 1 - Redes Sociais */}
          <div className="bg-gray-50 rounded-lg px-8 py-16 lg:px-8 lg:py-16 text-center flex flex-col justify-center">
            {/* Ícone */}
            <div className="mb-6">
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-2 border-themisx-gold flex items-center justify-center mx-auto">
                <img 
                  src={iconBubble} 
                  alt="Ícone Redes Sociais" 
                  className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
                />
              </div>
            </div>
            
            {/* Título */}
            <h3 className="text-2xl lg:text-3xl font-playfair font-bold text-themisx-gold-dark mb-4">
              Redes Sociais
            </h3>
            
            {/* Texto */}
            <p className="text-sm lg:text-base text-black font-poppins leading-relaxed">
              Gerenciamento completo das suas redes sociais com conteúdo relevante, engajador e que respeita as normas do seu conselho profissional.
            </p>
          </div>

          {/* Card 2 - Tráfego Pago (Destacado) */}
          <div className="bg-gradient-gold rounded-lg px-8 py-16 lg:px-8 lg:py-16 text-center transform lg:scale-105 shadow-lg flex flex-col justify-center">
            {/* Ícone */}
            <div className="mb-6">
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-2 border-white flex items-center justify-center mx-auto">
                <img 
                  src={iconBullhorn} 
                  alt="Ícone Tráfego Pago" 
                  className="w-10 h-10 lg:w-12 lg:h-12 object-contain filter brightness-0 invert"
                />
              </div>
            </div>
            
            {/* Título */}
            <h3 className="text-2xl lg:text-3xl font-playfair font-bold text-white mb-4">
              Tráfego Pago
            </h3>
            
            {/* Texto */}
            <p className="text-sm lg:text-base text-white font-poppins leading-relaxed">
              Campanhas estratégicas no Google e redes sociais para atrair pacientes qualificados para sua clínica ou consultório.
            </p>
          </div>

          {/* Card 3 - Sites Institucionais */}
          <div className="bg-gray-50 rounded-lg px-8 py-16 lg:px-8 lg:py-16 text-center flex flex-col justify-center">
            {/* Ícone */}
            <div className="mb-6">
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-2 border-themisx-gold flex items-center justify-center mx-auto">
                <img 
                  src={iconGlobe} 
                  alt="Ícone Sites Institucionais" 
                  className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
                />
              </div>
            </div>
            
            {/* Título */}
            <h3 className="text-2xl lg:text-3xl font-playfair font-bold text-themisx-gold-dark mb-4">
              Sites Institucionais
            </h3>
            
            {/* Texto */}
            <p className="text-sm lg:text-base text-black font-poppins leading-relaxed">
              Desenvolvimento de sites modernos, responsivos e otimizados para conversão, transmitindo profissionalismo e credibilidade.
            </p>
          </div>
        </div>

        {/* Botão CTA */}
        <div className="text-center mt-12">
          <a href="#consultoria-form">
            <button className="px-8 py-4 bg-gradient-to-r from-themisx-gold to-themisx-gold-dark text-white font-poppins font-semibold uppercase tracking-[0.1em] rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full animate-shimmer"></div>
              CONHEÇA NOSSOS SERVIÇOS
            </button>
          </a>
        </div>
      </div>
    </section>
  );
} 