import React, { useState, useEffect, useRef } from 'react';
import testemonialsProfile from '../images/testemonials-section-profile.jpg';

const DepoimentosSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const carouselRef = useRef(null);
  const containerRef = useRef(null);

  const depoimentos = [
    {
      id: 1,
      nome: "Dra. Camila Santos",
      especialidade: "Dermatologista",
      empresa: "Clínica Santos Dermatologia",
      texto: "A ThemisX revolucionou minha presença digital. Em 4 meses, aumentei minhas consultas em 60% e minha autoridade no Instagram cresceu 400%. Eles realmente entendem o mercado da saúde."
    },
    {
      id: 2,
      nome: "Dr. Ricardo Oliveira",
      especialidade: "Ortopedista",
      empresa: "Instituto de Ortopedia Oliveira",
      texto: "Profissionais excepcionais! Eles criaram uma estratégia personalizada que capturou exatamente meu público-alvo. Minha agenda está sempre lotada e os pacientes chegam muito mais qualificados."
    },
    {
      id: 3,
      nome: "Dra. Ana Paula Costa",
      especialidade: "Dentista",
      empresa: "Clínica Costa Odontologia",
      texto: "A equipe da ThemisX é incrível! Eles não só melhoraram minha presença online, mas também me ensinaram como manter essa performance. Minha clínica nunca teve tanta visibilidade."
    },
    {
      id: 4,
      nome: "Dr. Marcelo Silva",
      especialidade: "Fisioterapeuta",
      empresa: "Centro de Fisioterapia Silva",
      texto: "Investimento que valeu cada centavo. A ThemisX entendeu perfeitamente minha necessidade e criou uma estratégia que realmente funciona. Resultados impressionantes em apenas 3 meses."
    },
    {
      id: 5,
      nome: "Dra. Juliana Mendes",
      especialidade: "Ginecologista",
      empresa: "Clínica Mendes Ginecologia",
      texto: "A ThemisX transformou completamente minha abordagem digital. Agora tenho pacientes chegando com muito mais conhecimento sobre meus serviços. A estratégia deles é realmente eficaz."
    },
    {
      id: 6,
      nome: "Dr. Carlos Eduardo",
      especialidade: "Cardiologista",
      empresa: "Instituto Cardiológico Eduardo",
      texto: "Excelente trabalho! A equipe da ThemisX é muito profissional e entende profundamente o mercado da saúde. Minha autoridade médica cresceu significativamente nas redes sociais."
    }
  ];

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        // No mobile, mostra todos os slides
        const maxSlide = window.innerWidth < 768 ? depoimentos.length - 1 : Math.max(0, depoimentos.length - 3);
        return prev >= maxSlide ? 0 : prev + 1;
      });
    }, 5000); // Rotate every 5 seconds

    return () => clearInterval(interval);
  }, [depoimentos.length]);

  // Mouse drag functionality
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setCurrentX(e.clientX);
    setDragOffset(0);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    
    const x = e.clientX;
    const walk = x - startX;
    setDragOffset(walk);
    setCurrentX(x);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    
    const threshold = 100; // Minimum distance to trigger slide change
    const diff = currentX - startX;
    const maxSlide = window.innerWidth < 768 ? depoimentos.length - 1 : Math.max(0, depoimentos.length - 3);
    
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        // Swipe right - go to previous slide
        setCurrentSlide((prev) => Math.max(0, prev - 1));
      } else {
        // Swipe left - go to next slide
        setCurrentSlide((prev) => prev >= maxSlide ? 0 : prev + 1);
      }
    }
    
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      handleMouseUp();
    }
  };

  const handleTouchStart = (e) => {
    handleMouseDown(e.touches[0]);
  };

  const handleTouchMove = (e) => {
    handleMouseMove(e.touches[0]);
  };

  const handleTouchEnd = () => {
    handleMouseUp();
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1330px]">
        
        {/* Cabeçalho */}
        <div className="text-center mb-12 lg:mb-16">
          <h3 className="text-sm lg:text-base font-poppins font-semibold text-[#1C3F60] uppercase tracking-[0.2em] mb-4">
            DEPOIMENTOS
          </h3>
          
          <h2 className="text-2xl lg:text-4xl xl:text-5xl font-playfair font-bold mb-4 relative"
              style={{
                background: 'linear-gradient(135deg, #DBB65E 0%, #98702D 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            O que nossos clientes dizem
          </h2>
          
          {/* Linha decorativa */}
          <div className="w-1/4 h-0.5 bg-gradient-to-r from-themisx-gold to-themisx-gold-dark mx-auto mb-8"></div>
          
          <p className="text-lg lg:text-xl text-gray-600 font-poppins leading-relaxed max-w-4xl mx-auto">
            Profissionais da saúde que confiaram na ThemisX e transformaram suas presenças digitais com resultados reais e mensuráveis.
          </p>
        </div>

        {/* Carousel de Depoimentos */}
        <div 
          className="relative overflow-hidden"
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div 
            ref={carouselRef}
            className="flex transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(-${currentSlide * (100 / (window.innerWidth < 768 ? 1 : 3))}%)`,
              width: `${(depoimentos.length / (window.innerWidth < 768 ? 1 : 3)) * 100}%`
            }}
          >
            {depoimentos.map((depoimento) => (
              <div 
                key={depoimento.id}
                className={`flex-shrink-0 ${window.innerWidth < 768 ? 'w-full' : 'w-1/3'} px-4`}
              >
                <div className="bg-[#F2F5F7] p-8 lg:p-10 rounded-lg h-full">
                  <div className="flex items-start space-x-4 mb-6">
                    <img 
                      src={testemonialsProfile} 
                      alt={`${depoimento.nome}`}
                      className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                    />
                    <div>
                      <h4 className="text-lg font-playfair font-bold text-[#1C3F60]">
                        {depoimento.nome}
                      </h4>
                      <p className="text-sm font-poppins font-semibold text-themisx-gold">
                        {depoimento.especialidade}
                      </p>
                      <p className="text-sm font-poppins text-gray-600">
                        {depoimento.empresa}
                      </p>
                    </div>
                  </div>
                  
                  <blockquote className="text-base lg:text-lg text-gray-700 font-poppins leading-relaxed italic">
                    "{depoimento.texto}"
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DepoimentosSection; 