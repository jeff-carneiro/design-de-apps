# Plataforma UFPE

Aplicação web moderna com identidade institucional da **Universidade Federal de Pernambuco (UFPE)**, combinando design de plataformas de alto nível (Notion, Linear, Apple Developer Tools).

## Funcionalidades

- **Autenticação**: Login com Google OAuth; acesso restrito a contas **@ufpe.br**
- **Design System**: Tokens de cor (bordeaux UFPE), tipografia Trebuchet MS, temas claro/escuro (padrão: preferência do sistema)
- **Telas**: Login, tela principal (dashboard) e perfil do usuário
- **Componentes**: Botões, cards, navegação, inputs e estados de feedback

## Pré-requisitos

- Node.js 18+
- Conta Google (para desenvolvimento) e conta @ufpe.br (para testar o acesso restrito)

## Configuração

### 1. Instalar dependências

```bash
cd ufpe-platform
npm install
```

### 2. Firebase (Google OAuth)

1. Acesse [Firebase Console](https://console.firebase.google.com) e crie um projeto (ou use um existente).
2. Em **Authentication** > **Sign-in method**, ative **Google** e configure a tela de consentimento OAuth se necessário.
3. Copie as credenciais do projeto em **Configurações do projeto** > **Seus apps** > **Configuração do SDK**.

### 3. Variáveis de ambiente

Copie o arquivo de exemplo e preencha com os dados do Firebase:

```bash
cp .env.example .env
```

Edite `.env` e preencha:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

### 4. Logo da UFPE

O logo é exibido como placeholder (texto "UFPE"). Para usar o logo oficial:

- Coloque o arquivo do logo em `public/` (por exemplo `logo-ufpe.svg`).
- No componente `src/components/Logo.tsx`, substitua o placeholder pela tag `<img src="/logo-ufpe.svg" alt="UFPE" />`.

## Desenvolvimento

```bash
npm run dev
```

Acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Build para produção

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```
ufpe-platform/
├── public/           # Assets estáticos e favicon
├── src/
│   ├── components/   # Componentes reutilizáveis (botões, cards, navegação, inputs, feedback)
│   ├── config/       # Configuração (Firebase)
│   ├── contexts/     # AuthContext (estado de autenticação)
│   ├── hooks/        # useTheme (tema claro/escuro)
│   ├── pages/        # LoginPage, MainPage, ProfilePage
│   ├── styles/       # Design tokens e CSS global
│   └── utils/        # Constantes e helpers (ex.: domínio @ufpe.br)
├── .env.example      # Exemplo de variáveis de ambiente
└── README.md
```

## Acesso restrito

Apenas contas com e-mail **@ufpe.br** podem acessar a plataforma após o login com Google. Caso o usuário entre com outro domínio, é exibida a mensagem:

> Acesso restrito a contas institucionais da UFPE (@ufpe.br).

O login é então desfeito automaticamente.

## Tecnologias

- **React 18** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Router**
- **Firebase Authentication** (Google OAuth 2.0)

---

Desenvolvido com foco em clareza de código e acessibilidade para desenvolvedores iniciantes. Comentários e nomes descritivos estão presentes em componentes e funções principais.
