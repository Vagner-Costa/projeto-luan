# Database Models

Modelos principais previstos:

- Restaurant: dados do restaurante, pais, moeda, idioma, taxa de servico e status.
- User: administrador, funcionario, garcom e cliente.
- Table: mesa, QR Code e sessao aberta.
- MenuCategory: categoria do cardapio.
- MenuProduct: produto, preco em dolar base, traducoes, imagens e videos.
- Order: pedido, mesa, cliente, itens, status e idioma original.
- Payment: conta, taxa, forma de pagamento e status.
- LoyaltyCard: cartao, sequencia, selos, QR Code e status do premio.
- Campaign: campanhas e beneficios.
- AiAsset: textos, imagens e videos gerados.

Os contratos de dados ativos hoje estao refletidos nas APIs locais e em `data/api-db.json`.
