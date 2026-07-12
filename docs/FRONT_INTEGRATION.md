# Front Integration

O front do cliente deve consumir dados publicados pelo backoffice sem depender da estrutura visual do admin.

Contratos futuros:

- Lista de paises, idioma e moeda.
- Categorias e produtos.
- Disponibilidade de produto.
- Fotos e videos.
- Regras de fidelidade.
- Status de pedido.
- QR Codes de mesa e premio.

O cliente nunca deve importar paginas ou CSS do admin. O ponto compartilhado deve ser apenas `src/shared` e, futuramente, a API.

## API local criada

O front ja envia eventos principais para a API local:

- pedido enviado para cozinha;
- chamado de garcom;
- solicitacao de conta;
- resgate de premio por QR Code.

O backoffice consome `GET /api/admin/summary` para ver pedidos, mesas, notificacoes e premios.
