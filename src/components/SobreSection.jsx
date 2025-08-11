import React from 'react';
import iconDiamond from '../images/icon-diamond.png';
import iconBuild from '../images/icon-build.png';
import lowAngleStatues from '../images/low-angle-view-statues.jpg';

export default function SobreSection() {
  return (
    <>
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1330px]">
          
          {/* Cabeçalho */}
          <div className="text-center mb-12 lg:mb-16">
            <h3 className="text-sm lg:text-base font-poppins font-semibold text-themisx-blue-dark uppercase tracking-[0.2em] mb-4">
              SOBRE A THEMISX
            </h3>
            
            <h2 className="text-2xl lg:text-4xl xl:text-5xl font-playfair font-bold mb-8 relative"
                style={{
                  background: 'linear-gradient(135deg, #DBB65E 0%, #98702D 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
              Somos uma agência especializada em marketing digital para profissionais da saúde.
              <div className="w-1/4 h-0.5 bg-gradient-to-r from-themisx-gold to-themisx-gold-dark mx-auto mt-4"></div>
            </h2>
            
            <p className="text-base lg:text-lg text-gray-600 font-poppins leading-relaxed">
              Entendemos que sua rotina é intensa e seu tempo é valioso. Para isso, combinamos a experiência em marketing com profundo conhecimento das particularidades do setor da saúde.
            </p>
          </div>

          {/* Cards de Serviços */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-16">
            
            {/* Card 1 - Diamante */}
            <div className="text-center">
              {/* Ícone */}
              <div className="mb-6">
                <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-2 border-themisx-gold flex items-center justify-center bg-white mx-auto">
                  <img 
                    src={iconDiamond} 
                    alt="Ícone Diamante" 
                    className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
                  />
                </div>
              </div>
              
              {/* Texto */}
              <div className="max-w-xs lg:max-w-sm mx-auto">
                <p className="text-base lg:text-lg text-black font-poppins leading-relaxed text-center">
                  Construímos sua autoridade digital com estratégias exclusivas, transformando sua presença online em uma poderosa ferramenta de captação e fidelização de pacientes.
                </p>
              </div>
            </div>

            {/* Card 2 - Edifício */}
            <div className="text-center">
              {/* Ícone */}
              <div className="mb-6">
                <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-2 border-themisx-gold flex items-center justify-center bg-white mx-auto">
                  <img 
                    src={iconBuild} 
                    alt="Ícone Edifício" 
                    className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
                  />
                </div>
              </div>
              
              {/* Texto */}
              <div className="max-w-xs lg:max-w-sm mx-auto">
                <p className="text-base lg:text-lg text-black font-poppins leading-relaxed text-center">
                  Estabelecemos sua clínica como referência no mercado através de um posicionamento digital estratégico, respeitando os códigos de ética e destacando seu diferencial profissional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Transição com Imagem Parallax */}
      <section className="relative h-96 lg:h-[500px] overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${lowAngleStatues})`,
            backgroundAttachment: 'fixed'
          }}
        >
          {/* Overlay sutil */}
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
      </section>
    </>
  );
} 