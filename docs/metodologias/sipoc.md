# SIPOC — delimitação de processos

**Estado:** proposta para revisão. **Elaboração:** ChatGPT, projeto BPI. **Licença:** CC BY 4.0 conforme LICENSING.md.

## Finalidade

SIPOC (Suppliers, Inputs, Process, Outputs, Customers) é uma representação de alto nível das relações entre fornecedores, entradas, processo, saídas e clientes. No ciclo BPI, apoia a delimitação e o diagnóstico antes do detalhamento AS-IS. Não substitui BPMN, análise de riscos ou medição de desempenho.

## Procedimento BPI

1. Definir objetivo, responsável, evento inicial e condição final observável.
2. Identificar de quatro a sete macroatividades como orientação prática, não como regra normativa.
3. Identificar saídas e seus destinatários; registrar requisitos de qualidade e prazo.
4. Identificar entradas necessárias e seus fornecedores internos ou externos.
5. Validar relações com executores e destinatários; registrar divergências e lacunas.
6. Aprovar a versão de escopo ou retornar à delimitação.

## Template reutilizável

Processo: [nome]; responsável: [papel]; versão: [versão]; início: [evento]; fim: [condição]; objetivo: [resultado].

| Fornecedor | Entrada | Macroatividade | Saída | Cliente |
| --- | --- | --- | --- | --- |
| [papel] | [insumo] | [atividade] | [resultado] | [destinatário] |

As colunas são inventários relacionados, não uma obrigação de correspondência um a um. Identificar relações relevantes explicitamente quando houver múltiplas entradas ou saídas. Registrar requisitos, exceções, fontes e responsáveis em tabela complementar.

| Saída | Requisito verificável | Fonte do requisito | Evidência | Responsável |
| --- | --- | --- | --- | --- |
| [saída] | [critério] | [fonte] | [registro] | [papel] |

## Caso ilustrativo — triagem de suporte

Dados e papéis fictícios. Escopo: do recebimento da solicitação ao registro de classificação e encaminhamento. A resolução técnica está fora do escopo.

| Fornecedor | Entrada | Macroatividade | Saída | Cliente |
| --- | --- | --- | --- | --- |
| Solicitante | Descrição da demanda | Registrar solicitação | Protocolo | Solicitante |
| Equipe de suporte | Critérios de classificação | Conferir dados e classificar | Categoria e prioridade registradas | Equipe de atendimento |
| Responsável pela operação | Matriz de encaminhamento | Encaminhar e registrar destino | Solicitação encaminhada | Equipe responsável |

Solicitações incompletas exigem complementação; urgências seguem regra específica registrada. Nenhuma dessas exceções deve desaparecer do AS-IS. O tempo até primeira classificação e a taxa de reclassificação seguem as definições do [ciclo BPM](ciclo-bpm.md). O SIPOC não demonstra que as metas foram atingidas.

## Critérios de aceite

- Fronteiras e responsável definidos; entradas e saídas identificadas.
- Destinatários e requisitos críticos validados ou explicitamente pendentes.
- Divergências e exceções registradas, sem confundir hipótese com evidência.
- Versão e data de validação registradas. Sem validação dos envolvidos, manter status de proposta.

## Referência

ASQ. *SIPOC+CM Diagram*. https://asq.org/quality-resources/sipoc — referência para aprofundamento; disponibilidade e conteúdo online ainda não verificados. O procedimento, template e caso acima são elaboração original BPI, não reprodução do material da ASQ.
