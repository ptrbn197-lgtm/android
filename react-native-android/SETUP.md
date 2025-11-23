# Guia de Configuração - React Native para Android

## Passo 1: Preparar Ambiente

### Windows

1. Instale Node.js (versão LTS)
2. Instale o JDK 11+
3. Instale o Android Studio
4. Configure as variáveis de ambiente:
   - JAVA_HOME = caminho do JDK
   - ANDROID_SDK_ROOT = caminho do Android SDK

### macOS

\`\`\`bash
brew install node
brew install openjdk@11
brew install android-sdk
brew install watchman
\`\`\`

### Linux

\`\`\`bash
sudo apt install nodejs npm
sudo apt install default-jdk
sudo apt install android-sdk
\`\`\`

## Passo 2: Criar Projeto React Native

\`\`\`bash
npx react-native@latest init SeringalFazenda --template react-native-template-typescript
cd SeringalFazenda
\`\`\`

## Passo 3: Instalar Dependências

\`\`\`bash
npm install \
  react-native-gesture-handler \
  react-native-reanimated \
  react-navigation \
  react-navigation-bottom-tabs \
  react-navigation-stack \
  @react-navigation/native \
  @react-navigation/bottom-tabs \
  @react-navigation/stack \
  @react-native-async-storage/async-storage \
  react-native-vector-icons \
  axios \
  date-fns
\`\`\`

## Passo 4: Copiar Arquivos

1. Copie a pasta `src/` do projeto para a raiz do seu projeto
2. Copie `index.js` para a raiz
3. Atualize o `package.json` com os scripts

## Passo 5: Atualizar metro.config.js

\`\`\`javascript
module.exports = {
  project: {
    ios: {},
    android: {},
  },
  resolver: {
    sourceExts: ['js', 'json', 'ts', 'tsx'],
  },
};
\`\`\`

## Passo 6: Build para Android

### Debug

\`\`\`bash
npm run android
\`\`\`

### Release

\`\`\`bash
npm run build:android
\`\`\`

## Passo 7: Instalar no Dispositivo

\`\`\`bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
\`\`\`

ou abra o Android Studio e execute.

## Próximos Passos

- Adicione mais telas conforme necessário
- Configure a integração com backend
- Implemente sincronização em nuvem
- Configure notificações push
- Teste em dispositivos reais
