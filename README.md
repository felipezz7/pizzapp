# Pizzaria Delivery

## Descrição

Pizzaria é um aplicativo mobile de delivery de pizzas, inspirado no iFood, feito com React Native e Expo. A tela inicial apresenta um banner de oferta especial, as categorias (Tradicionais, Doces e Bebidas) e os produtos mais pedidos. O cliente adiciona os produtos a um carrinho de compras, vê o total e finaliza o pedido.

## Objetivo

Facilitar o pedido de pizzas pelo celular. O aplicativo permite visualizar os produtos disponíveis, montar o pedido em um carrinho, remover itens que não quer mais, acompanhar a quantidade de itens e o valor total, e finalizar a compra de forma simples.

## Tecnologias utilizadas

- React Native
- Expo (SDK 57) e Expo Router
- TypeScript
- NativeWind (Tailwind CSS para React Native)
- Git
- GitHub

## Funcionalidades

- ✓ Visualização de produtos
- ✓ Categorias de produtos (Tradicionais, Doces e Bebidas)
- ✓ Adição ao carrinho
- ✓ Remoção de produtos
- ✓ Contagem de itens
- ✓ Cálculo do valor total
- ✓ Finalização da compra com mensagem de confirmação

## Estrutura do projeto

```
src/
├── app/
│   ├── _layout.tsx      # layout com a navegação por abas
│   ├── index.tsx        # tela inicial (banner, categorias, produtos e carrinho)
│   └── explore.tsx      # segunda aba (exemplo do template do Expo)
├── components/
│   ├── Carrinho.tsx     # lista do carrinho, remover item, total e finalizar compra
│   ├── FoodCards.tsx    # card de produto com o botão Adicionar
│   └── app-tabs.tsx     # abas de navegação
├── constants/
│   ├── foods.ts         # dados dos produtos
│   └── theme.ts         # cores e espaçamentos
└── global.css           # estilos do Tailwind
```

## Como executar

Requisitos: Node.js instalado e o app Expo Go no celular, em uma versão compatível com o SDK 57 (disponível em [expo.dev/go](https://expo.dev/go)). O celular e o computador devem estar na mesma rede Wi-Fi.

```bash
npm install
npx expo start
```

Depois, abra o Expo Go e leia o QR code que aparece no terminal.

## Desenvolvedor

Felipe Viegas da Silva
