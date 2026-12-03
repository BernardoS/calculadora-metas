---
name: projeto-calculadora-metas
description: Orienta mudanças na aplicação Calculadora de Metas, com atenção às regras de cálculo e aos padrões existentes no repositório.
---

# Trabalhar na Calculadora de Metas

## Antes de alterar

- Leia o `AGENTS.md`, o README e os arquivos de configuração relevantes para a tarefa.
- Localize a implementação do fluxo afetado e identifique como os dados são recebidos, calculados e exibidos.
- Confirme no código o significado das metas e das fórmulas existentes; não infira regras de negócio apenas pelos nomes de variáveis ou telas.

## Ao implementar

- Mantenha a mudança compatível com as tecnologias, convenções e organização já existentes.
- Preserve o comportamento atual fora do escopo pedido.
- Considere entradas vazias, inválidas e limites numéricos ao mexer em cálculos.
- Evite adicionar dependências quando a estrutura existente já atende à necessidade.

## Ao concluir

- Use os comandos de validação definidos pela configuração do projeto quando a tarefa pedir validação.
- Resuma os arquivos alterados e o resultado das verificações executadas.
