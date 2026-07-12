# Payments

Fluxo planejado:

1. Cliente abre conta atual.
2. Sistema mostra consumo, taxa de servico e total.
3. Cliente escolhe chamar garcom ou pagar conta.
4. Ao pagar, futuro backend cria Pix ou link de cartao.
5. Status muda para `paid` apos confirmacao do provedor.

Moeda deve ser por pais. Idioma e moeda continuam separados.
