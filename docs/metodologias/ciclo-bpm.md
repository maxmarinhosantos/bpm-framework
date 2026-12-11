# Ciclo de vida BPM — proposta BPI

**Estado:** proposta metodológica para revisão. **Autoria da elaboração:** ChatGPT, no projeto BPI. **Licença:** CC BY 4.0 conforme LICENSING.md.

## Objetivo e aplicação

Gerenciar processos de ponta a ponta, alinhando resultados ao cliente, estratégia, controles e capacidade operacional. O ciclo abaixo é uma síntese original do BPI, não uma reprodução de um padrão nem uma metodologia empiricamente validada. Pode ser aplicado a processos existentes ou novos, ajustando a profundidade ao risco.

## Etapas e critérios de passagem

| Etapa | Entrada | Atividade | Saída e critério de passagem |
| --- | --- | --- | --- |
| Contexto | Demanda, estratégia | Delimitar escopo, clientes, responsável e objetivo | Termo de escopo aceito pelo responsável |
| Diagnóstico | Escopo e evidências | Levantar fluxo real, volumes, tempos, falhas e controles | AS-IS validado pelos executores; lacunas de dados registradas |
| Modelagem | AS-IS e requisitos | Desenhar alternativas TO-BE, responsabilidades e exceções | Modelo compreendido pelos envolvidos e riscos identificados |
| Priorização | Alternativas | Comparar impacto, esforço, risco e dependências | Plano priorizado com responsáveis e critérios de aceite |
| Implementação | Plano aprovado | Pilotar, capacitar, testar controles e preparar reversão | Aceite do piloto e autorização do responsável para expansão |
| Medição | Dados de execução | Comparar indicadores com linha de base e meta | Resultado documentado com período, fonte e limitações |
| Revisão | Resultados e incidentes | Padronizar, ajustar ou retornar à etapa necessária | Decisão registrada, responsável e próxima revisão definidos |

A passagem não é necessariamente linear. Uma hipótese rejeitada ou um risco crítico pode exigir retorno ao diagnóstico. Não automatizar um fluxo apenas por estar documentado: avaliar necessidade, estabilidade, exceções e controles.

## Registro mínimo

Identificador e versão do processo; responsável; início e fim; fornecedores, entradas, saídas e clientes; requisitos; fluxo AS-IS/TO-BE; indicadores com fórmula, fonte e periodicidade; riscos e controles; decisões e evidências; data da revisão. Dados pessoais ou comerciais devem ser minimizados e protegidos.

## Exemplo ilustrativo (dados fictícios)

Processo: triagem de solicitações de suporte. Objetivo: reduzir tempo até classificação sem aumentar encaminhamentos incorretos. Linha de base hipotética: mediana de 30 minutos em 100 solicitações classificadas, das quais 2 foram reclassificadas (2%). Meta piloto: mediana de até 20 minutos e taxa de reclassificação não superior à linha de base (2%) nem ao teto de 5%. Ambos os critérios devem ser satisfeitos em recortes comparáveis; se a linha de base ou o indicador do piloto estiver indisponível, o aceite fica pendente. Medir a diferença entre recebimento e primeira classificação, em minutos, usando o mesmo recorte de horário e critérios antes e depois. Taxa de reclassificação = solicitações reclassificadas / solicitações classificadas × 100, contando cada solicitação uma vez. Se não houver solicitações, registrar indicador indisponível. Separar casos urgentes e registrar amostra e período. Nenhum resultado real é alegado.

## Referências para aprofundamento

- Object Management Group. *Business Process Model and Notation (BPMN), Version 2.0.2*, 2014. https://www.omg.org/spec/BPMN/2.0.2/ — referência normativa para notação, não para as sete etapas propostas.
- ISO. *ISO 9001:2015 — Quality management systems — Requirements*, 2015. https://www.iso.org/standard/62085.html — referência contextual para abordagem de processos; este documento não implica conformidade ou certificação.

Os links são referências bibliográficas conhecidas; a disponibilidade online não foi verificada nesta execução. A aplicação exige validação local e revisão dos requisitos pertinentes.
