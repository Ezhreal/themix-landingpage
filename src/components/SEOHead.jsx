import { useEffect } from 'react';

const SEOHead = ({ 
  title = "ThemisX - Marketing Digital Especializado para Profissionais da Saúde",
  description = "Transforme sua presença online e atraia mais pacientes com estratégias digitais feitas exclusivamente para profissionais da saúde. Conquiste autoridade e cresça com ética.",
  keywords = "marketing digital, saúde, profissionais da saúde, redes sociais, tráfego pago, sites institucionais, SEO, consultoria digital, clínicas médicas, médicos, dentistas, fisioterapeutas",
  image = "https://themisx.com.br/og-image.jpg",
  url = "https://themisx.com.br/",
  type = "website"
}) => {
  useEffect(() => {
    // Update document title
    document.title = title;
    
    // Update meta tags
    const updateMetaTag = (name, content) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = name;
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    const updatePropertyTag = (property, content) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // Update primary meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    
    // Update Open Graph tags
    updatePropertyTag('og:title', title);
    updatePropertyTag('og:description', description);
    updatePropertyTag('og:image', image);
    updatePropertyTag('og:url', url);
    updatePropertyTag('og:type', type);
    
    // Update Twitter tags
    updatePropertyTag('twitter:title', title);
    updatePropertyTag('twitter:description', description);
    updatePropertyTag('twitter:image', image);
    updatePropertyTag('twitter:url', url);
    
  }, [title, description, keywords, image, url, type]);

  return null;
};

export default SEOHead;
