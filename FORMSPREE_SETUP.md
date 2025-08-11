# Configuração do Formspree

## 📋 **PASSO A PASSO PARA CONFIGURAR OS FORMULÁRIOS**

### 1. **Criar conta no Formspree**
1. Acesse [https://formspree.io](https://formspree.io)
2. Clique em "Sign Up" e crie uma conta gratuita
3. Faça login na sua conta

### 2. **Criar formulário para Newsletter**
1. No dashboard do Formspree, clique em "New Form"
2. Nome do formulário: `Newsletter ThemisX`
3. Copie o ID gerado (exemplo: `xrgjabrg`)

### 3. **Criar formulário para Contato**
1. Clique em "New Form" novamente
2. Nome do formulário: `Contato ThemisX`
3. Copie o ID gerado (exemplo: `xrgjabrg`)

### 4. **Configurar no código**
1. Abra o arquivo `src/config/formspree.js`
2. Substitua os IDs pelos reais:

```javascript
export const FORMSPREE_CONFIG = {
  // ID para o formulário de newsletter
  NEWSLETTER_FORM_ID: 'SEU_ID_NEWSLETTER_AQUI',
  
  // ID para o formulário de contato/consultoria
  CONTACT_FORM_ID: 'SEU_ID_CONTATO_AQUI'
};
```

### 5. **Testar os formulários**
1. Preencha o formulário de newsletter
2. Preencha o formulário de contato
3. Verifique se os emails estão chegando

## 📧 **CONFIGURAÇÕES ADICIONAIS**

### **Notificações por Email**
- Os formulários enviarão emails para o email da conta Formspree
- Você pode configurar emails adicionais nas configurações do Formspree

### **Limites Gratuitos**
- **100 submissões por mês** no plano gratuito
- **Spam protection** incluído
- **Email notifications** incluído

### **Planos Pagos**
- Se precisar de mais de 100 submissões/mês, considere um plano pago
- Planos começam em $8/mês

## 🔧 **TROUBLESHOOTING**

### **Formulário não envia**
1. Verifique se os IDs estão corretos
2. Verifique se a conta Formspree está ativa
3. Verifique o console do navegador para erros

### **Emails não chegam**
1. Verifique a pasta de spam
2. Verifique as configurações de email no Formspree
3. Teste com um email diferente

## 📞 **SUPORTE**

- **Formspree Docs**: [https://formspree.io/docs](https://formspree.io/docs)
- **Formspree Support**: [https://formspree.io/support](https://formspree.io/support)

