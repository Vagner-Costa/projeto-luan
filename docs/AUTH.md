# Auth

Perfis planejados:

- `owner`: dono do restaurante.
- `manager`: gerente.
- `waiter`: garcom.
- `kitchen`: cozinha.
- `finance`: financeiro.
- `support`: suporte da plataforma.

Fluxo inicial:

1. Usuario abre o app do cliente.
2. Clica em Login.
3. Escolhe Administrador.
4. O sistema valida credenciais.
5. Se autorizado, redireciona para a area administrativa.

Nesta etapa ainda nao existe backend real. O arquivo `src/admin/services/adminAuthService.js` apenas cria uma sessao mockada em `sessionStorage`.
