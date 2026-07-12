# Order Flow

Fluxo planejado:

1. Cliente adiciona produtos ao carrinho.
2. Cliente finaliza pedido.
3. Pedido entra como `sent`.
4. Cozinha recebe e muda para `preparing`.
5. Cozinha muda para `ready`.
6. Garcom entrega e muda para `delivered`.
7. Conta fica disponivel para pagamento.
8. Pagamento muda para `paid`.

O backoffice deve enxergar pedidos por mesa, status, observacoes e idioma original do cliente.
