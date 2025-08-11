import React from 'react';
import numero01 from '../images/01.png';
import numero02 from '../images/02.png';
import numero03 from '../images/03.png';
import numero04 from '../images/04.png';

const MetodologiaSection = () => {
  return (
    <section 
      className="py-16 lg:py-24"
      style={{
        background: 'linear-gradient(180deg, #F2F5F7 0%, #FFFFFF 100%)'
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1330px]">
        
        {/* Cabeçalho */}
        <div className="text-center mb-12 lg:mb-16">
          <h3 className="text-sm lg:text-base font-poppins font-semibold text-themisx-blue-dark uppercase tracking-[0.2em] mb-4">
            METODOLOGIA
          </h3>
          
          <h2 className="text-2xl lg:text-4xl xl:text-5xl font-playfair font-bold mb-6"
              style={{
                background: 'linear-gradient(135deg, #DBB65E 0%, #98702D 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            Nossa metodologia de trabalho
          </h2>
          
          <p className="text-lg lg:text-xl text-themisx-blue-dark font-poppins leading-relaxed max-w-4xl mx-auto">
            Uma abordagem estruturada e eficiente para transformar sua presença digital e gerar resultados consistentes. Tudo isso respeitando as particularidades da sua especialidade e as diretrizes do seu conselho profissional.
          </p>
        </div>

        {/* Cards da Metodologia */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Card 1 - Diagnóstico Digital */}
          <div 
            key="diagnostico-digital"
            className="bg-gradient-to-b from-themisx-gold to-themisx-gold-dark p-6 pt-28 lg:p-10 lg:pt-40 text-center relative rounded-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-lg"></div>
            <div className="relative z-10">
              <h3 className="text-lg lg:text-xl font-playfair font-bold text-white mb-2 relative z-20">
                Diagnóstico Digital
              </h3>
              
              <div className="relative">
                <div className="w-32 h-32 mx-auto flex items-center justify-center relative" 
                     style={{
                       position: 'absolute',
                       left: '50%',
                       top: '-100px',
                       transform: 'translateX(-50%)',
                       display: 'block',
                       verticalAlign: 'middle'
                     }}>
                  <img 
                    src={numero01} 
                    alt="01" 
                    className="w-full h-auto object-contain"
                    style={{ margin: '0 auto' }}
                  />
                </div>
              </div>
              
              <p className="text-sm lg:text-base text-white/90 font-poppins leading-relaxed mb-2">
                Analisamos sua presença atual, identificamos oportunidades e comparamos com os concorrentes para traçar o melhor caminho digital para sua clínica ou consultório.
              </p>
            </div>
          </div>

          {/* Card 2 - Planejamento Estratégico */}
          <div 
            key="planejamento-estrategico"
            className="bg-gradient-to-b from-themisx-gold to-themisx-gold-dark p-6 pt-28 lg:p-10 lg:pt-40 text-center relative rounded-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-lg"></div>
            <div className="relative z-10">
              <h3 className="text-lg lg:text-xl font-playfair font-bold text-white mb-2 relative z-20">
                Planejamento
              </h3>
              
              <div className="relative">
                <div className="w-32 h-32 mx-auto flex items-center justify-center relative" 
                     style={{
                       position: 'absolute',
                       left: '50%',
                       top: '-100px',
                       transform: 'translateX(-50%)',
                       display: 'block',
                       verticalAlign: 'middle'
                     }}>
                  <img 
                    src={numero02} 
                    alt="02" 
                    className="w-full h-auto object-contain"
                    style={{ margin: '0 auto' }}
                  />
                </div>
              </div>
              
              <p className="text-sm lg:text-base text-white/90 font-poppins leading-relaxed mb-2">
                Desenvolvemos um plano personalizado com objetivos claros, definição de personas e estratégias específicas para sua especialidade e público-alvo.
              </p>
            </div>
          </div>

          {/* Card 3 - Implementação */}
          <div 
            key="implementacao"
            className="bg-gradient-to-b from-themisx-gold to-themisx-gold-dark p-6 pt-28 lg:p-10 lg:pt-40 text-center relative rounded-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-lg"></div>
            <div className="relative z-10">
              <h3 className="text-lg lg:text-xl font-playfair font-bold text-white mb-2 relative z-20">
                Implementação
              </h3>
              
              <div className="relative">
                <div className="w-32 h-32 mx-auto flex items-center justify-center relative" 
                     style={{
                       position: 'absolute',
                       left: '50%',
                       top: '-100px',
                       transform: 'translateX(-50%)',
                       display: 'block',
                       verticalAlign: 'middle'
                     }}>
                  <img 
                    src={numero03} 
                    alt="03" 
                    className="w-full h-auto object-contain"
                    style={{ margin: '0 auto' }}
                  />
                </div>
              </div>
              
              <p className="text-sm lg:text-base text-white/90 font-poppins leading-relaxed mb-2">
                Colocamos o plano em prática com um calendário editorial eficiente, criação de conteúdo relevante e campanhas otimizadas para seus objetivos.
              </p>
            </div>
          </div>

          {/* Card 4 - Análise de Resultados */}
          <div 
            key="analise-resultados"
            className="bg-gradient-to-b from-themisx-gold to-themisx-gold-dark p-6 pt-28 lg:p-10 lg:pt-40 text-center relative rounded-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-lg"></div>
            <div className="relative z-10">
              <h3 className="text-lg lg:text-xl font-playfair font-bold text-white mb-2 relative z-20">
                Análise de Resultados
              </h3>
              
              <div className="relative">
                <div className="w-32 h-32 mx-auto flex items-center justify-center relative" 
                     style={{
                       position: 'absolute',
                       left: '50%',
                       top: '-100px',
                       transform: 'translateX(-50%)',
                       display: 'block',
                       verticalAlign: 'middle'
                     }}>
                  <img 
                    src={numero04} 
                    alt="04" 
                    className="w-full h-auto object-contain"
                    style={{ margin: '0 auto' }}
                  />
                </div>
              </div>
              
              <p className="text-sm lg:text-base text-white/90 font-poppins leading-relaxed mb-2">
                Monitoramos constantemente todas as ações, ajustando estratégias com base em dados para garantir o melhor retorno sobre seu investimento.
              </p>
            </div>
          </div>
        </div>

        {/* Botão CTA */}
        <div className="text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-themisx-gold to-themisx-gold-dark text-white font-poppins font-semibold uppercase tracking-[0.1em] rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            AGENDE SUA CONSULTORIA
          </button>
        </div>
      </div>
    </section>
  );
};

export default MetodologiaSection; 