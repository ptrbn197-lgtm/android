# Seringal Fazenda Paraíso - React Native Android

App nativo para Android desenvolvido com React Native, com funcionalidades completas para gestão de seringal, produção de borracha e controle de presença.

## Requisitos

- Node.js 16+
- Java Development Kit (JDK) 11+
- Android SDK
- Android Studio (recomendado)
- Expo CLI (opcional)

## Instalação

### Com Expo

\`\`\`bash
npm install -g expo-cli
expo init seringal-android
cd seringal-android
npm install
expo start
\`\`\`

### Com React Native CLI

\`\`\`bash
npx react-native@latest init SeringalAndroid --template react-native-template-typescript
cd SeringalAndroid
npm install
npm run android
\`\`\`

## Desenvolvimento

1. Clone ou extraia o projeto
2. Instale as dependências: `npm install`
3. Inicie o servidor: `npm start`
4. Execute no Android: `npm run android`

## Build para Android

### Debug APK

\`\`\`bash
npm run build:android:debug
\`\`\`

O APK será gerado em: `android/app/build/outputs/apk/debug/`

### Release APK

\`\`\`bash
npm run build:android
\`\`\`

O APK será gerado em: `android/app/build/outputs/apk/release/`

## Estrutura do Projeto

\`\`\`
src/
├── App.tsx                 # Componente raiz
├── screens/               # Telas da aplicação
│   ├── SplashScreen.tsx
│   ├── LoginScreen.tsx
│   ├── HomeScreen.tsx
│   ├── AttendanceScreen.tsx
│   └── ProductionScreen.tsx
├── context/              # Context API
│   ├── AuthContext.tsx
│   └── DataContext.tsx
├── navigation/           # Navegação
│   └── RootNavigator.tsx
└── types/               # TypeScript types
    └── index.ts
\`\`\`

## Funcionalidades

- Autenticação de usuários
- Registro de presença e sangria
- Registro de produção
- Inventário de árvores
- Controle de estimulação
- Monitoramento de pragas
- Ranking de desempenho
- Armazenamento local com AsyncStorage

## Compilação para Android Studio

1. Crie o projeto base com React Native CLI
2. Copie os arquivos `src/` para o projeto
3. Instale as dependências: `npm install`
4. Execute: `npm run android`

## Troubleshooting

### Erro: "android not found"

\`\`\`bash
react-native setup-android-sdk
\`\`\`

### Erro ao compilar

\`\`\`bash
npm install --legacy-peer-deps
./gradlew clean
npm run android
\`\`\`

## Licença

Proprietário - Fazenda Paraíso
