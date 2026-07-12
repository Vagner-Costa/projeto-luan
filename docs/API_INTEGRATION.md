# API Integration

O servidor local `server.js` agora serve o front, o backoffice e uma API JSON simples.

## Base

- `GET /api/health`
- `GET /api/admin/summary`

## Restaurante

- `GET /api/restaurant`
- `PUT /api/restaurant`

## Mesas

- `GET /api/tables`
- `POST /api/tables`
- `POST /api/tables/:id/open`

## Cardapio

- `GET /api/menu`
- `POST /api/menu/items`

## Pedidos

- `GET /api/orders`
- `POST /api/orders`
- `PATCH /api/orders/:id/status`

## Eventos do cliente

- `POST /api/waiter-calls`
- `POST /api/bill-requests`

## Clientes e fidelidade

- `GET /api/customers`
- `POST /api/customers`
- `POST /api/loyalty/stamps`
- `POST /api/rewards/:ticket/redeem`

## Fluxo integrado atual

1. Cliente envia pedido no front.
2. Front chama `POST /api/orders`.
3. Backoffice le `GET /api/admin/summary`.
4. Dashboard mostra pedido e notificacao.
5. Admin pode mudar status do pedido por `PATCH /api/orders/:id/status`.

O armazenamento atual e JSON local em `data/api-db.json`. Na etapa de backend real, esse arquivo deve ser substituido por banco de dados.
