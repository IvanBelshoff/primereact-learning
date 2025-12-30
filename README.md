# Sistema de Organograma

Sistema de gerenciamento e visualização de organogramas empresariais, desenvolvido para administrar colaboradores, usuários e exibir a estrutura organizacional de forma hierárquica.

## 📋 Sobre o Projeto

Este é um sistema web completo para gestão de organogramas, permitindo a administração de colaboradores e usuários que gerenciam o sistema, além da visualização pública da estrutura organizacional da empresa.

## 🎯 Funcionalidades

### Telas do Sistema

1. **Página Inicial** 🏠
   - Status: *Em desenvolvimento*
   - Dashboard com visão geral do sistema

2. **Colaboradores** 👥
   - Status: *Em desenvolvimento*
   - Tela de administração dos colaboradores que participam do organograma
   - CRUD completo de colaboradores
   - Gerenciamento de informações e hierarquia

3. **Usuários** 👨‍💼
   - Status: *Em desenvolvimento*
   - Tela de administração dos usuários que gerenciam o sistema
   - Controle de permissões e acessos
   - Gestão de credenciais

4. **Overview** 📊
   - Status: *Em desenvolvimento*
   - Visualização do organograma após autenticação
   - Painel interativo com a estrutura organizacional

5. **Login** 🔐
   - Status: *Parcialmente implementada*
   - Autenticação de usuários
   - ⚠️ Pendente: Funcionalidade de recuperação de senha

6. **Organograma Público** 🌐
   - Status: *Não implementada*
   - Visualização pública do organograma
   - Exibição da estrutura de funcionários sem necessidade de login

## 🚀 Tecnologias Utilizadas

### Core
- **React 19.2.0** - Biblioteca para construção de interfaces
- **TypeScript 5.9.3** - Superset JavaScript com tipagem estática
- **Vite 7.2.4** - Build tool e dev server ultrarrápido

### Roteamento e Estado
- **TanStack Router 1.144.0** - Roteamento type-safe com file-based routing
- **TanStack Query 5.90.14** - Gerenciamento de estado assíncrono e cache
- **React Router DevTools** - Ferramentas de desenvolvimento para debugging

### UI e Estilização
- **PrimeReact 10.9.7** - Biblioteca de componentes React robusta e completa
- **PrimeIcons 7.0.0** - Conjunto de ícones do PrimeReact
- **Tailwind CSS 4.1.18** - Framework CSS utility-first
- **Tailwind Merge 3.4.0** - Utilitário para merge de classes Tailwind

### Utilitários
- **Axios 1.13.2** - Cliente HTTP para requisições à API
- **Chart.js 4.5.1** - Biblioteca para criação de gráficos

### Qualidade de Código
- **ESLint 9.39.1** - Linter para manter padrões de código
- **TypeScript ESLint 8.46.4** - Regras de lint específicas para TypeScript

## 🎨 Sistema de Temas

O projeto implementa um sistema robusto de troca de temas (claro/escuro) utilizando Context API e External Store pattern.

### Características

- **ThemeContext**: Gerenciamento global de tema usando React Context
- **ThemeStore**: Store externa com padrão Observer para sincronização de estado
- **Persistência**: Tema salvo no localStorage para manter preferência do usuário
- **Troca Dinâmica**: Alternância entre temas Material Design Light e Dark do PrimeReact
- **Performance**: Uso de `useSyncExternalStore` para otimização de re-renders
- **ThemeToggle Component**: Componente reutilizável para alternar entre temas

### Implementação

```tsx
// Uso do contexto de tema
const { theme, toggleTheme } = useTheme()

// Componente ThemeToggle disponível na navbar
<ThemeToggle />
```

O sistema carrega dinamicamente os arquivos CSS do PrimeReact baseado no tema selecionado, garantindo uma transição suave e consistente em toda a aplicação.

## 📁 Estrutura do Projeto

```
primereact-learning/
├── src/
│   ├── routes/              # Rotas do TanStack Router
│   │   ├── __root.tsx       # Layout root
│   │   ├── login.tsx        # Página de login
│   │   └── _authenticated/  # Rotas protegidas
│   │       ├── index.tsx
│   │       ├── colaboradores/
│   │       └── usuarios/
│   │
│   └── shared/              # Código compartilhado
│       ├── components/      # Componentes reutilizáveis
│       │   ├── Navbar.tsx
│       │   └── ThemeToggle.tsx
│       │
│       ├── contexts/        # Contextos React
│       │   ├── AuthContext.tsx
│       │   └── ThemeContext.tsx
│       │
│       ├── hooks/           # Custom hooks
│       │   ├── useCurrentUser.ts
│       │   └── useLogin.ts
│       │
│       ├── services/        # Serviços e API
│       │   └── api/
│       │       ├── client.ts
│       │       └── auth.service.ts
│       │
│       ├── interfaces/      # Definições TypeScript
│       ├── utils/           # Funções utilitárias
│       └── config/          # Configurações
│
├── public/                  # Arquivos estáticos
└── ...                      # Arquivos de configuração
```

## 🔧 Instalação e Uso

### Pré-requisitos
- Node.js (versão LTS recomendada)
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre no diretório
cd primereact-learning

# Instale as dependências
npm install
```

### Executando o Projeto

```bash
# Modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build de produção
npm run preview

# Lint do código
npm run lint
```

## 🔐 Autenticação

O sistema implementa autenticação completa com:
- Context de autenticação (`AuthContext`)
- Rotas protegidas (`_authenticated`)
- Hooks customizados para login e usuário atual
- Serviços de API dedicados

## 🎯 Próximos Passos

- [ ] Implementar recuperação de senha
- [ ] Finalizar CRUD de colaboradores
- [ ] Finalizar CRUD de usuários
- [ ] Implementar visualização do organograma (autenticada)
- [ ] Implementar visualização pública do organograma
- [ ] Desenvolver página inicial/dashboard

## 📝 Licença

Este projeto é privado e de uso interno.

---

Desenvolvido com ❤️ usando React + TypeScript + PrimeReact
