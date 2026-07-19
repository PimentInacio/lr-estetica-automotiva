# LR Estética Automotiva - Landing Page

Uma landing page premium, responsiva e focada em conversão desenvolvida para a **LR Estética Automotiva**.

---

## 🚀 Stack Tecnológica

O projeto foi construído utilizando as seguintes tecnologias modernas do ecossistema frontend:
- **Core:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vite.dev/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) (integração nativa com Vite via `@tailwindcss/vite`)
- **Animações:** [Framer Motion](https://www.framer.com/motion/) (animações suaves e elegantes respeitando `prefers-reduced-motion`)
- **Ícones:** [Lucide React](https://lucide.dev/)

---

## 🛠️ Como Rodar o Projeto

Siga os passos abaixo para instalar as dependências e iniciar o servidor de desenvolvimento local:

1. **Instalar Dependências:**
   ```bash
   npm install
   ```

2. **Executar em Modo de Desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse a URL gerada no terminal (geralmente `http://localhost:5173`).

3. **Gerar Versão de Produção (Build):**
   ```bash
   npm run build
   ```

4. **Visualizar a Build Localmente:**
   ```bash
   npm run preview
   ```

---

## 🎯 Objetivo do Projeto

Esta landing page foi desenvolvida sob o conceito *mobile-first* com foco total em **conversão e valorização da marca**, trazendo uma experiência visual premium de garagem executiva:
- Fundo preto fosco de alto contraste, detalhes dourados metálicos e iluminação cinematográfica suave.
- **Sem preços visíveis:** Os serviços e detalhes são descritos de forma elegante para gerar desejo de consumo e estimular o contato direto.
- **Botão Flutuante de WhatsApp:** Centraliza o agendamento em um único popup para escolha de profissional entre **Leonir** e **Ramon**, adaptando-se como Bottom-Sheet em celulares e Card Flutuante em desktops.

---

## ⚠️ Observações de Desenvolvimento (Placeholders)

> [!IMPORTANT]
> - **Avaliações (Reviews):** Os depoimentos na seção de avaliações são placeholders simulados para fins de desenvolvimento (definidos em `src/data/reviews.ts`). **Devem ser substituídos pelas avaliações reais dos clientes** no Google Meu Negócio / WhatsApp antes do deploy oficial em produção.
> - **Galeria & Imagens:** As fotos da galeria (`src/data/gallery.ts`) e o carro do Hero (`src/assets/images/hero_car.png`) são imagens geradas por inteligência artificial simulando um estúdio premium real sem uso de marcas protegidas (como BMW, Corolla, Audi). Recomenda-se substituí-las por fotos reais do espaço físico da LR e dos serviços prestados quando estiverem disponíveis.
