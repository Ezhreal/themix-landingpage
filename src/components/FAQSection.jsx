import React, { useState } from 'react';

const FAQSection = () => {
  const [openItems, setOpenItems] = useState([]);

  const faqData = [
    {
      id: 1,
      question: "A ThemisX atende apenas profissionais da saúde?",
      answer: "Sim, a ThemisX é especializada exclusivamente em marketing digital para profissionais da saúde. Nossa expertise é focada em entender as particularidades, restrições éticas e necessidades específicas do setor médico, garantindo estratégias que respeitam os códigos de ética dos conselhos profissionais."
    },
    {
      id: 2,
      question: "Como sei se realmente preciso investir em marketing digital?",
      answer: "Se você quer aumentar sua visibilidade, atrair mais pacientes qualificados, construir autoridade na sua especialidade ou modernizar sua presença online, o marketing digital é essencial. Nossa equipe faz um diagnóstico completo da sua situação atual para identificar as melhores oportunidades."
    },
    {
      id: 3,
      question: "Vou conseguir conciliar minha agenda de atendimentos com as demandas do marketing digital?",
      answer: "Absolutamente! A ThemisX foi criada pensando na rotina intensa dos profissionais da saúde. Nossa equipe gerencia toda a sua presença digital, permitindo que você foque no que realmente importa: o cuidado com seus pacientes. Você recebe relatórios mensais e pode acompanhar os resultados sem se preocupar com a execução."
    },
    {
      id: 4,
      question: "O investimento em marketing digital é alto? Como funciona o modelo de pagamento?",
      answer: "Oferecemos planos flexíveis que se adaptam ao seu orçamento e necessidades. O investimento varia conforme os serviços contratados, mas sempre com foco em ROI. Trabalhamos com pagamentos mensais e oferecemos consultoria inicial gratuita para avaliar suas necessidades específicas."
    },
    {
      id: 5,
      question: "E se eu já tiver tentado marketing digital antes e não deu resultado?",
      answer: "Entendemos que experiências anteriores podem ter sido frustrantes. A diferença da ThemisX está na nossa especialização no setor da saúde. Conhecemos as particularidades éticas, as restrições dos conselhos e as melhores práticas para profissionais médicos. Nossa abordagem é personalizada e focada em resultados reais."
    },
    {
      id: 6,
      question: "Minha área/especialidade tem muitas restrições éticas. Vocês sabem lidar com isso?",
      answer: "Sim! Este é exatamente nosso diferencial. Conhecemos profundamente as restrições éticas de cada especialidade médica e os códigos dos conselhos profissionais. Desenvolvemos estratégias que respeitam essas limitações enquanto maximizam sua visibilidade e autoridade de forma ética e profissional."
    },
    {
      id: 7,
      question: "Como posso ter certeza de que a ThemisX é a escolha certa para mim?",
      answer: "Oferecemos uma consultoria inicial gratuita onde analisamos sua situação atual, identificamos oportunidades e apresentamos um plano personalizado. Além disso, nossos resultados falam por si: clientes que aumentaram significativamente sua base de pacientes e autoridade digital. A transparência e ética são nossos pilares fundamentais."
    }
  ];

  const toggleItem = (id) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1330px]">
        
        {/* Cabeçalho */}
        <div className="text-center mb-12 lg:mb-16">
          <h3 className="text-sm lg:text-base font-poppins font-semibold text-themisx-blue-dark uppercase tracking-[0.2em] mb-4">
            DÚVIDAS
          </h3>
          
          <h2 className="text-2xl lg:text-4xl xl:text-5xl font-playfair font-bold text-themisx-gold mb-8">
            Perguntas Frequentes
          </h2>
        </div>

        {/* Lista de Perguntas */}
        <div className="max-w-4xl mx-auto">
          {faqData.map((item, index) => (
            <div key={item.id}>
              {/* Borda superior apenas para o primeiro item */}
                  
              {/* Item FAQ */}
              <div className="border-t border-[#F5F5F5] border-b border-[#F5F5F5]">
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between"
                >
                  <h4 className="text-lg lg:text-xl font-playfair font-bold text-black pr-8">
                    {item.question}
                  </h4>
                  
                  {/* Seta elegante */}
                  <div className="flex-shrink-0">
                    <svg 
                      className={`w-5 h-5 text-themisx-gold transition-transform duration-300 ${
                        openItems.includes(item.id) ? 'rotate-180' : ''
                      }`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M19 9l-7 7-7-7" 
                      />
                    </svg>
                  </div>
                </button>
                
                {/* Conteúdo expandido */}
                {openItems.includes(item.id) && (
                  <div className="px-6 pb-6">
                    <p className="text-base lg:text-lg text-themisx-blue-dark font-poppins leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection; 