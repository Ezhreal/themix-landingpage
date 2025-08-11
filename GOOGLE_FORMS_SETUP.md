# Configuração Google Forms

## 🚀 **CONFIGURAÇÃO GOOGLE FORMS**

### 📋 **PASSO A PASSO**

#### **1. Criar Google Forms**

**Newsletter Form:**
1. Acesse [Google Forms](https://forms.google.com)
2. Clique em "Criar formulário"
3. Nome: `Newsletter ThemisX`
4. Adicione campos:
   - Nome (texto curto)
   - Email (texto curto)
5. Clique em "Enviar"
6. Copie a URL do formulário

**Contact Form:**
1. Crie outro formulário
2. Nome: `Contato ThemisX`
3. Adicione campos:
   - Nome Completo (texto curto)
   - Especialidade (texto curto)
   - Nome da Clínica (texto curto)
   - Email (texto curto)
   - WhatsApp (texto curto)
   - Cidade/Estado (texto curto)
   - Instagram/Site (texto curto)
4. Clique em "Enviar"
5. Copie a URL do formulário

#### **2. Configurar no Código**

1. Abra `src/config/google-forms.js`
2. Substitua as URLs:

```javascript
export const GOOGLE_FORMS_CONFIG = {
  // URL do formulário de newsletter
  NEWSLETTER_FORM_URL: 'https://docs.google.com/forms/d/SUA_URL_NEWSLETTER/viewform',
  
  // URL do formulário de contato/consultoria
  CONTACT_FORM_URL: 'https://docs.google.com/forms/d/SUA_URL_CONTATO/viewform'
};
```

#### **3. Configurar Notificações por Email**

**Para receber emails das submissões:**

1. No Google Forms, clique em "Respostas"
2. Clique no ícone de planilha (criar planilha)
3. Na planilha, vá em "Ferramentas" → "Notificações por email"
4. Configure para receber emails em `themisx.co@gmail.com`

### 📧 **FUNCIONALIDADES IMPLEMENTADAS**

#### **✅ Newsletter**
- ✅ **Botão** que abre Google Forms em nova aba
- ✅ **Formulário** com campos Nome e Email
- ✅ **Notificações** por email automáticas

#### **✅ Formulário de Contato**
- ✅ **Formulário local** que envia email para `themisx.co@gmail.com`
- ✅ **Botão alternativo** que abre Google Forms
- ✅ **Campos completos** para consultoria
- ✅ **Email automático** com todos os dados

### 🎯 **COMO FUNCIONA**

#### **Newsletter:**
1. Usuário clica em "ASSINAR NEWSLETTER"
2. Abre Google Forms em nova aba
3. Usuário preenche e envia
4. Email chega em `themisx.co@gmail.com`

#### **Contato:**
1. **Opção 1**: Usuário preenche formulário local
   - Envia email direto para `themisx.co@gmail.com`
2. **Opção 2**: Usuário clica em "FORMULÁRIO ONLINE"
   - Abre Google Forms em nova aba
   - Notificação por email automática

### 📊 **VANTAGENS**

- ✅ **100% GRATUITO** (sem limites)
- ✅ **Planilhas automáticas** no Google Sheets
- ✅ **Emails automáticos** de notificação
- ✅ **Backup automático** no Google Drive
- ✅ **Interface familiar** do Google
- ✅ **Sem spam** (confiável)

### 🔧 **PRÓXIMOS PASSOS**

1. **Criar os formulários** no Google Forms
2. **Copiar as URLs** dos formulários
3. **Atualizar** `src/config/google-forms.js`
4. **Testar** as funcionalidades
5. **Configurar** notificações por email

**Os formulários estarão 100% funcionais!** 🚀
