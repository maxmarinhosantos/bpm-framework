# BPMN — modelagem de processos

**Estado:** proposta para revisão. **Elaboração:** ChatGPT, projeto BPI. **Licença:** CC BY 4.0 conforme LICENSING.md.

## Objetivo

Representar o comportamento do processo, responsabilidades, decisões e exceções com Business Process Model and Notation (BPMN). Partir do [SIPOC](sipoc.md) validado ou registrar suas lacunas; integrar o modelo ao [ciclo BPM](ciclo-bpm.md). O procedimento BPI abaixo é original, não uma extensão normativa.

## Vocabulário mínimo

| Elemento BPMN | Uso |
| --- | --- |
| Evento de início e fim | Indicar como uma instância começa e termina |
| Tarefa | Representar trabalho executado |
| Gateway exclusivo | Selecionar uma alternativa conforme condições; na convergência, não sincroniza caminhos |
| Gateway paralelo | Abrir caminhos simultâneos ou sincronizar todos os caminhos de entrada |
| Pool | Representar participante |
| Lane | Organizar responsabilidades dentro de um participante |
| Fluxo de sequência | Ordenar elementos dentro de um processo, inclusive entre lanes do mesmo pool |
| Fluxo de mensagem | Representar comunicação entre participantes distintos, não entre lanes do mesmo pool |

Nomear tarefas com verbo e objeto; registrar condições de saída dos gateways exclusivos, incluindo caminho padrão quando apropriado. Não usar gateway paralelo para alternativas mutuamente exclusivas. Eventos intermediários e de borda exigem avaliação de sua semântica específica.

## Procedimento BPI

1. Fixar escopo, início, fim, participantes e objetivo.
2. Entrevistar executores e confrontar relatos com registros disponíveis; distinguir prática observada de procedimento prescrito.
3. Modelar AS-IS, incluindo caminhos de exceção, esperas e transferências.
4. Percorrer cenários com executores e destinatários; documentar divergências.
5. Identificar riscos, controles, gargalos e oportunidades com evidências; não inferir causalidade somente pelo desenho.
6. Elaborar TO-BE separado, registrar hipóteses e validar controles e critérios de piloto antes de implantação.

## Caso ilustrativo — triagem de suporte

Participante interno: operação de suporte; lanes: triagem e equipe responsável. Solicitante é participante externo. O escopo termina no encaminhamento registrado, não na resolução técnica.

| ID | Elemento | Responsável | Sucessor ou condição |
| --- | --- | --- | --- |
| E1 | Início por mensagem | Triagem | T1 |
| T1 | Registrar solicitação | Triagem | T2 |
| T2 | Conferir dados | Triagem | G1 |
| G1 | Exclusivo: dados suficientes? | Triagem | Sim: T4; não: T3 |
| T3 | Solicitar complementação | Triagem | E2 |
| E2 | Evento intermediário de recebimento de mensagem | Triagem | T2 |
| T4 | Classificar solicitação | Triagem | G2 |
| G2 | Exclusivo: urgente? | Triagem | Sim: T5; não: T6 |
| T5 | Encaminhar pela regra urgente | Triagem | G3 |
| T6 | Encaminhar pela regra regular | Triagem | G3 |
| G3 | Convergência exclusiva | Triagem | T7 |
| T7 | Registrar recebimento do encaminhamento | Equipe responsável | E3 |
| E3 | Fim: encaminhamento registrado | Equipe responsável | — |

O recebimento inicial e a complementação são mensagens do solicitante externo; o pedido de complementação é mensagem ao solicitante. A tabela é uma especificação textual para futura modelagem gráfica, não um arquivo BPMN XML nem um modelo executável. A espera por complementação pode ser indefinida neste exemplo simplificado: prazo, cancelamento e tratamento de ausência de resposta permanecem requisitos pendentes, impedindo aceite operacional. Dados fictícios; não há resultados medidos.

## Checklist de validação

- [ ] Fronteiras consistentes com SIPOC e responsabilidades explícitas.
- [ ] Cada caminho alcançável tem término ou espera deliberada documentada; ciclos têm condição de saída.
- [ ] Decisões possuem condições verificáveis; testar cenários suficientes, incompletos e urgentes.
- [ ] Fluxos de mensagem e sequência respeitam fronteiras de participantes.
- [ ] AS-IS e TO-BE separados, versionados e validados pelos envolvidos.
- [ ] Indicadores e controles vinculados ao modelo; lacunas registradas.
- [ ] Se houver arquivo BPMN XML, validar estrutura e semântica com ferramenta adequada antes de declarar conformidade.

## Referência

Object Management Group. *Business Process Model and Notation (BPMN), Version 2.0.2*, 2014. https://www.omg.org/spec/BPMN/2.0.2/ — referência normativa para a notação. Disponibilidade online não verificada nesta execução. Não se alega conformidade formal nem validação por ferramenta BPMN.
