import React from 'react';
import profileBg from '../images/profile-section-bg.jpg';
import profileFernanda from '../images/profile-fernanda.png';
import profileErika from '../images/profile-erika.png';

export default function ExperienciaSection() {
  return (
    <section 
      className="relative py-16 lg:py-24 overflow-hidden"
      style={{
        backgroundImage: `url(${profileBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1330px] relative z-10">
        
        {/* Cabeçalho */}
        <div className="text-center mb-12 lg:mb-16">
          <h3 className="text-sm lg:text-base font-poppins font-semibold text-white uppercase tracking-[0.2em] mb-4">
            CONHEÇA AS MENTES POR TRÁS DA THEMISX
          </h3>
          
          <h2 className="text-2xl lg:text-4xl xl:text-5xl font-playfair font-bold mb-4 relative"
              style={{
                background: 'linear-gradient(135deg, #DBB65E 0%, #98702D 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            Experiência e Inovação em Sinergia
          </h2>
          
          {/* Linha decorativa */}
          <div className="w-1/4 h-0.5 bg-gradient-to-r from-themisx-gold to-themisx-gold-dark mx-auto mb-8"></div>
          
          <p className="text-lg lg:text-xl text-white font-poppins leading-relaxed max-w-4xl mx-auto">
            A ThemisX é impulsionada pela visão e expertise de suas sócias, líderes que combinam conhecimento aprofundado com uma paixão por soluções inovadoras.
          </p>
        </div>

        {/* Perfis das Fundadoras */}
        <div className="space-y-24 mt-16">
          
          {/* Perfil 1 - Fernanda Alfonsin */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Conteúdo - Esquerda */}
            <div className="space-y-6">
              <h4 className="text-sm lg:text-base font-poppins font-semibold text-white uppercase tracking-[0.2em]">
                FERNANDA ALFONSIN
              </h4>
              
              <h3 className="text-xl lg:text-2xl font-playfair font-bold text-themisx-gold leading-relaxed">
                Líder nata, ela é movida por propósito e uma visão de futuro, com foco em gestão digital, estratégia e inovação na saúde
              </h3>
              
              <p className="text-base lg:text-lg text-white font-poppins leading-relaxed">
                Como fundadora e sócia de empresas no Brasil e da MedVitta Europa, sua abordagem analítica utiliza processos e soluções digitais para conduzir negócios de forma ética, com excelência e impacto tangível.
              </p>
              
              {/* Qualificações */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full border-2 border-themisx-gold flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-themisx-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm lg:text-base text-white font-poppins leading-relaxed">
                    Formação executiva em Gestão de Negócios, com ênfase em liderança estratégica e inovação corporativa.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full border-2 border-themisx-gold flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-themisx-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm lg:text-base text-white font-poppins leading-relaxed">
                    Sólida experiência na administração de clínicas médicas, healthtechs e operações de saúde integrada.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full border-2 border-themisx-gold flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-themisx-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm lg:text-base text-white font-poppins leading-relaxed">
                    Atuação de destaque na expansão e estruturação de negócios no Brasil e no mercado europeu.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full border-2 border-themisx-gold flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-themisx-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm lg:text-base text-white font-poppins leading-relaxed">
                    Desenvolvimento e implementação de soluções digitais focadas em eficiência, escalabilidade e impacto organizacional.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Foto - Direita */}
            <div className="flex justify-center lg:justify-end w-full">
              <img 
                src={profileFernanda} 
                alt="Fernanda Alfonsin - Fundadora ThemisX" 
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Perfil 2 - Karoline Leal */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Foto - Esquerda */}
            <div className="flex justify-center lg:justify-start w-full order-2 lg:order-1">
              <img 
                src={profileErika} 
                alt="Karoline Leal - Fundadora ThemisX" 
                className="w-full h-auto object-contain"
              />
            </div>
            
            {/* Conteúdo - Direita */}
            <div className="space-y-6 order-1 lg:order-2">
              <h4 className="text-sm lg:text-base font-poppins font-semibold text-white uppercase tracking-[0.2em]">
                KAROLINE LEAL
              </h4>
              
              <h3 className="text-xl lg:text-2xl font-playfair font-bold text-themisx-gold leading-relaxed">
                Estrategista digital com mais de 6 anos de experiência, movida por propósito, visão de futuro e foco em performance
              </h3>
              
              <p className="text-base lg:text-lg text-white font-poppins leading-relaxed">
                À frente da ThemisX, lidera projetos com abordagem analítica, posicionamento estratégico e soluções digitais que geram impacto real. Especialista em estruturação de marcas no digital, une branding, copy e performance para transformar negócios em referências no mercado.
              </p>
              
              {/* Qualificações */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full border-2 border-themisx-gold flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-themisx-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm lg:text-base text-white font-poppins leading-relaxed">
                    Especialista em estratégias digitais para o setor da saúde com foco em performance e resultados mensuráveis.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full border-2 border-themisx-gold flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-themisx-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm lg:text-base text-white font-poppins leading-relaxed">
                    Certificada em Google Ads, Facebook Ads e estratégias avançadas de marketing digital.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full border-2 border-themisx-gold flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-themisx-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm lg:text-base text-white font-poppins leading-relaxed">
                    Especialista em SEO, Content Marketing e estruturação de marcas no ambiente digital.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full border-2 border-themisx-gold flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-themisx-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm lg:text-base text-white font-poppins leading-relaxed">
                    Consultora de mais de 200 profissionais da saúde com resultados comprovados de crescimento e autoridade.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 