# 💰 Crypto Visão

Um aplicativo mobile desenvolvido em React Native com Expo para acompanhamento de criptomoedas em tempo real.

## 📱 Sobre o Projeto

O **Crypto Visão** é um aplicativo que permite visualizar as 10 principais criptomoedas do mercado com seus valores atualizados em Real Brasileiro (R$). O app utiliza a API pública do CoinGecko para obter dados em tempo real.

## ✨ Funcionalidades

- 📊 Listagem das top 10 criptomoedas por capitalização de mercado
- 💵 Valores exibidos em Real Brasileiro (R$)
- 📈 Variação percentual dos últimos 7 dias
- 📉 Gráfico de preço das últimas 24 horas para cada moeda
- 🔄 Atualização por pull-to-refresh
- 🎯 Numeração sequencial das moedas (1-10)
- 🎨 Interface limpa e intuitiva

## 🛠️ Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento React Native
- **React Navigation** - Navegação entre telas
- **Axios** - Cliente HTTP para requisições à API
- **React Native Chart Kit** - Biblioteca para gráficos
- **CoinGecko API** - API pública de dados de criptomoedas

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Aplicativo **Expo Go** no seu smartphone (disponível na [App Store](https://apps.apple.com/app/expo-go/id982107779) e [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent))

## 🚀 Como Executar

1. **Clone o repositório** (ou navegue até a pasta do projeto):
   ```bash
   cd c:\Users\infor\Downloads\projeto\app-criptomoedas
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Inicie o servidor Expo**:
   ```bash
   npx expo start
   ```

4. **Execute o app**:
   - **Android/iOS**: Escaneie o QR code com o aplicativo Expo Go
   - **Web**: Pressione `w` no terminal para abrir no navegador

## 📁 Estrutura do Projeto

```
app-criptomoedas/
├── src/
│   ├── components/
│   │   └── CoinItem.js          # Componente de item da lista
│   ├── screens/
│   │   ├── HomeScreen.js        # Tela principal com lista
│   │   └── DetailScreen.js      # Tela de detalhes com gráfico
│   ├── services/
│   │   └── api.js               # Configuração da API
│   └── navigation/
│       └── AppNavigator.js      # Configuração de navegação
├── App.js                        # Componente raiz
├── package.json                  # Dependências do projeto
└── README.md                     # Este arquivo
```

## 🎨 Telas do Aplicativo

### Tela Principal (Home)
- Lista numerada das 10 principais criptomoedas
- Exibe: posição, nome, símbolo, variação 7d e preço em R$
- Pull-to-refresh para atualizar dados

### Tela de Detalhes
- Gráfico de linha com variação de preço das últimas 24 horas
- Valores em Real Brasileiro (R$)

## 🔌 API Utilizada

O aplicativo consome a [CoinGecko API](https://www.coingecko.com/en/api), uma API pública e gratuita que fornece:
- Dados de mercado de criptomoedas
- Histórico de preços
- Informações atualizadas em tempo real

**Endpoints utilizados:**
- `/coins/markets` - Lista de criptomoedas
- `/coins/{id}/market_chart` - Dados do gráfico

## 📝 Comandos Úteis

```bash
# Instalar dependências
npm install

# Iniciar o projeto
npx expo start

# Limpar cache e reiniciar
npx expo start -c

# Executar no Android
npx expo start --android

# Executar no iOS
npx expo start --ios

# Executar no navegador
npx expo start --web
```

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto é de código aberto e está disponível para uso educacional e pessoal.

## 👨‍💻 Autor

Desenvolvido com ❤️ usando React Native e Expo.

---

**Nota**: Este aplicativo utiliza dados da API pública do CoinGecko. Os valores exibidos são apenas para fins informativos e não devem ser utilizados como aconselhamento financeiro.
