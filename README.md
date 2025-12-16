# AgendaPro Front-end

Front-end do AgendaPro - Sistema de agendamento profissional online.

## 🚀 Tecnologias

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** (componentes base)

## 📦 Instalação

1. Instale as dependências:

```bash
npm install
```

2. Execute o servidor de desenvolvimento:

```bash
npm run dev
```

3. Acesse [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
AgendaProFront/
├── app/                    # App Router do Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Landing page
│   ├── cadastro/          # Página de cadastro
│   └── globals.css        # Estilos globais
├── components/
│   ├── ui/                # Componentes base (Button, Input, Card, etc.)
│   ├── landing/           # Componentes da landing page
│   └── layout/            # Componentes de layout (Header, Footer)
├── lib/
│   └── utils.ts           # Utilitários (cn helper)
└── public/                # Arquivos estáticos
```

## 🎨 Design System

O projeto utiliza uma paleta de cores neutra (preto, cinza e branco) com design moderno e minimalista, seguindo as melhores práticas de design de SaaS.

### Componentes Principais

- **Button**: Botões com variantes (default, outline, secondary, etc.)
- **Input**: Campos de entrada com validação visual
- **Card**: Cards para exibição de conteúdo
- **Section**: Seções com espaçamento consistente

## 📄 Páginas

### Landing Page (`/`)
- Hero section com CTA
- Como funciona
- Para quem é
- Benefícios
- Chamada para ação final

### Página de Cadastro (`/cadastro`)
- Formulário de acesso antecipado
- Validações de campos
- Feedback visual de sucesso/erro
- Informações sobre o desconto

## 🔌 Integração com API

O formulário de cadastro está preparado para integração com a API. No arquivo `app/cadastro/page.tsx`, há um comentário TODO indicando onde fazer a integração:

```typescript
// TODO: Integrar com API do back-end
// const response = await fetch('/api/cadastro', {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify(formData),
// })
```

## 🛠️ Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter

## 📱 Responsividade

O projeto é totalmente responsivo, com breakpoints para:
- Mobile (< 768px)
- Tablet (768px - 1024px)
- Desktop (> 1024px)

## 🎯 Próximos Passos

- [ ] Integração com API do back-end
- [ ] Adicionar testes unitários
- [ ] Implementar analytics
- [ ] Adicionar mais animações sutis
- [ ] Otimização de imagens e performance

## 📝 Licença

Este projeto é privado e proprietário do AgendaPro.

