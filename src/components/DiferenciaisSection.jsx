import React from 'react';
import diferenciaisDuo from '../images/diferencial-section-img.jpg';
import diferenciaisBg from '../images/diferencial-section-bg.jpg';

const DiferenciaisSection = () => {
  return (
    <section className="relative py-16 lg:pt-24 lg:pb-18 overflow-hidden bg-white">
      {/* Background image apenas no desktop */}
      <div 
        className="hidden lg:block absolute inset-0"
        style={{
          backgroundImage: `url(${diferenciaisBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1330px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          
          {/* Conteúdo - Primeira coluna */}
          <div className="space-y-8">
            <div>
              <h3 className="text-sm lg:text-base font-poppins font-semibold text-themisx-blue-dark uppercase tracking-[0.2em] mb-4">
                DIFERENCIAIS
              </h3>
              
              <h2 className="text-2xl lg:text-4xl xl:text-5xl font-playfair font-bold mb-6"
                  style={{
                    background: 'linear-gradient(135deg, #DBB65E 0%, #98702D 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                Por que escolher a ThemisX
              </h2>
            </div>
            
            <div className="space-y-6">
              <p className="text-base lg:text-lg text-gray-600 font-poppins leading-relaxed">
                Nossa metodologia exclusiva combina análise de dados, criatividade estratégica e conhecimento profundo do setor da saúde para entregar resultados mensuráveis e sustentáveis.
              </p>
            </div>
          </div>
          
          {/* Imagem - Segunda coluna */}
          <div className="flex justify-center">
            <img 
              src={diferenciaisDuo} 
              alt="Sócias ThemisX - Fernanda e Erika" 
              className="w-full h-auto object-cover rounded-lg shadow-lg"
            />
          </div>
          
          {/* Lista de diferenciais - Terceira coluna */}
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <span className="text-lg lg:text-xl font-poppins font-bold text-themisx-blue-dark">01</span>
              </div>
              <div>
                <h4 className="text-lg lg:text-xl font-playfair font-bold text-themisx-gold mb-2">
                  Presença digital estratégica
                </h4>
                <p className="text-sm lg:text-base text-themisx-blue-dark font-poppins leading-relaxed">
                  Desenvolvimento de conteúdo relevante e estratégico que fortalece sua autoridade e credibilidade profissional no ambiente digital.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <span className="text-lg lg:text-xl font-poppins font-bold text-themisx-blue-dark">02</span>
              </div>
              <div>
                <h4 className="text-lg lg:text-xl font-playfair font-bold text-themisx-gold mb-2">
                  Atração de mais Leads
                </h4>
                <p className="text-sm lg:text-base text-themisx-blue-dark font-poppins leading-relaxed">
                  Campanhas otimizadas que atraem pacientes qualificados para sua clínica, com foco em conversão e retorno sobre investimento.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <span className="text-lg lg:text-xl font-poppins font-bold text-themisx-blue-dark">03</span>
              </div>
              <div>
                <h4 className="text-lg lg:text-xl font-playfair font-bold text-themisx-gold mb-2">
                  Equipe especializada em saúde
                </h4>
                <p className="text-sm lg:text-base text-themisx-blue-dark font-poppins leading-relaxed">
                  Profissionais que entendem as particularidades e restrições do setor da saúde, garantindo comunicação ética e eficiente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiferenciaisSection; 