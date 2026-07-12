# Backoffice Esfera

O backoffice fica separado do front do cliente. A entrada tecnica criada para desenvolvimento e teste e `admin.html`, com codigo em `src/admin`.

Regra principal: o app do cliente continua intacto. Login do usuario, login do administrador no popup existente, cardapio, audio, moeda, fidelidade, QR Code e video de abertura nao devem ser alterados por telas administrativas.

## Modulos previstos

- Login e cadastro do administrador.
- Dashboard operacional.
- Restaurante e configuracoes.
- Mesas e QR Codes.
- Garcons e equipe.
- Clientes e CRM.
- Cardapio.
- Pedidos.
- Pagamentos.
- Fidelidade, premios e campanhas.
- IA para texto, imagem e video.
- Planos, limites e relatorios.

## Estrutura criada

- `src/admin/pages`: telas mockadas do backoffice.
- `src/admin/services`: servicos isolados para autenticacao, restaurante, notificacoes e IA.
- `src/admin/composables`: estados Vue do admin.
- `src/admin/data`: dados mockados.
- `src/admin/styles`: CSS isolado do admin.
- `src/shared`: contratos compartilhados entre cliente, admin e futuro backend.

## Integracao com login atual

O acesso real do administrador deve continuar vindo do botao Login do app do cliente, na opcao Administrador. A tela `admin.html` existe para evoluir e testar o painel sem mexer no fluxo visual atual.
