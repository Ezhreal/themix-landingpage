// Configuração do Google Forms
// URLs dos formulários Google Forms

export const GOOGLE_FORMS_CONFIG = {
  // URL do formulário de newsletter
  NEWSLETTER_FORM_URL: 'https://docs.google.com/forms/d/YOUR_NEWSLETTER_FORM_ID/viewform',
  
  // URL do formulário de contato/consultoria
  CONTACT_FORM_URL: 'https://docs.google.com/forms/d/YOUR_CONTACT_FORM_ID/viewform'
};

// Função para abrir Google Forms em nova aba
export const openGoogleForm = (formType) => {
  const url = formType === 'newsletter' 
    ? GOOGLE_FORMS_CONFIG.NEWSLETTER_FORM_URL
    : GOOGLE_FORMS_CONFIG.CONTACT_FORM_URL;
  
  window.open(url, '_blank');
};

// Função para enviar email via mailto
export const sendEmail = (subject, body) => {
  const mailtoLink = `mailto:themisx.co@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.open(mailtoLink);
};
