# Ajustes solicitados

## Saldo do Caixa a partir de dezembro
- [x] Definir abertura interna de R$ 372,83 em dezembro de 2026 e carregar a correção para os meses seguintes, sem lançamento visível.
- [x] Validar o Caixa e o extrato antes e depois da virada do mês, preservando novembro e os movimentos existentes (77 testes e conferência autenticada).

## Reativação das alterações
- [x] Desativar a suspensão temporária pela chave única, preservando dados e permissões.
- [x] Verificar criação, edição, exclusão, importações e uploads sem aviso de manutenção nos testes (38 testes aprovados; verificação de compilação sem erros).

## Suspensão temporária de alterações
- [x] Bloquear criação, edição, exclusão, baixas, importações e uploads em todas as páginas, com aviso e sem apagar dados.
- [x] Preservar consultas e login e verificar bloqueios e reativação por chave única (31 testes e navegação autenticada, sem gravações enviadas).

## Caixa mensal
- [x] Exibir mês atual por padrão, saldo anterior, entradas/saídas mensais e consulta do histórico por mês.
- [x] Validar cálculos mensais e consulta autenticada sem alterar saldos de abertura/fechamento.

## Recebimentos PagBank
- [x] Importar PDF/CSV/Excel com prévia, empresa, conta identificada ou selecionada e cliente padrão, sem duplicar transações.
- [x] Preservar bruto/taxa/líquido, integrar saldo líquido e DRE com Receita de Serviços e Taxa maquininha.
- [x] Criar Contas Recebidas com filtros, tabela e PDF/Excel; testar importação e persistência.

## Identidade e login
- [x] Criar ícone do ControlClinic e atualizar nome no navegador.
- [x] Melhorar a apresentação do login e verificar computador e celular, preservando os acessos existentes.

## Aviso ao entrar
- [x] Mostrar valores de parcelas de hoje e vencidas, abrir Parcelas com filtros e permitir fechar ou ocultar hoje.

## Controle de comissões
- [ ] Corrigir lista de vendedores e executores e validar cadastros existentes.
- [ ] Apurar vendas, metas e bonificações por mês e empresa.
- [ ] Gerar contas a pagar auditadas sem duplicar a apuração.
- [ ] Testar cálculos e fluxo completo com persistência.

- [ ] Numerar credores, clientes e empresas a partir de 1, com continuidade automática e códigos permanentes.
- [ ] Padronizar campos de código, nome e lupa nas consultas e seletores e validar persistência.

- [ ] Exibir apenas o cadastro selecionado no menu, sem todas as abas na tela.
- [ ] Remover empresa duplicada em Contas a Pagar.
- [ ] Adicionar código, nome e lupa à busca de empresa e validar seleção.

- [x] Comparar layout, menu, cadastros, campos e busca com o projeto projetbase disponibilizado.
- [x] Aplicar o padrão visual de referência sem alterar dados, permissões e regras financeiras.
- [x] Validar navegação, cadastro e busca nas telas atualizadas, incluindo persistência e remoção do registro temporário.

- [x] Compartilhar credores e categorias nos lançamentos de Caixa e validar persistência.
- [x] Excluir somente contas e empresas criadas nos testes, incluindo dependências de teste.

- [x] Exigir empresa em contas correntes e procedimentos, preservando registros antigos.
- [x] Filtrar procedimentos e contas de baixa pela empresa do lançamento.
- [x] Controle de Caixa independente por empresa e conta do tipo Caixa, com entradas/saídas auditadas.
- [x] Validar cadastro e movimentação de caixa com persistência e isolamento.