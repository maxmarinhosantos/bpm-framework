# Indicadores de processo — especificação e medição

**Estado:** proposta para revisão. **Elaboração:** ChatGPT, projeto BPI. **Licença:** CC BY 4.0 conforme LICENSING.md.

## Objetivo

Transformar objetivos do [ciclo BPM](ciclo-bpm.md), fronteiras do [SIPOC](sipoc.md) e eventos da [modelagem BPMN](bpmn.md) em medidas reproduzíveis. Este procedimento é original do BPI, não uma norma.

## Procedimento

1. Definir decisão que o indicador deve subsidiar, população e unidade de análise.
2. Fixar eventos de início e fim, fonte, janela, critérios de inclusão e exclusão antes da coleta.
3. Registrar fórmula, unidade, responsável, frequência, meta e contramedida de qualidade.
4. Medir linha de base, cobertura e dados ausentes; não substituir ausência por zero.
5. Comparar períodos com composição e regras equivalentes; estratificar por prioridade quando necessário.
6. Registrar decisão, hipótese, ação, responsável e data de reavaliação. Associação temporal não demonstra causalidade.

## Template de ficha

| Campo | Preenchimento |
| --- | --- |
| Identificador e versão | |
| Objetivo e decisão | |
| População e unidade | |
| Eventos e fonte | |
| Fórmula e unidade | |
| Janela e frequência | |
| Inclusões, exclusões e ausências | |
| Responsável e acesso | |
| Linha de base e meta | |
| Contramedida e critério de aceite | |
| Limitações e revisão | |

## Caso fictício: triagem de suporte

O escopo termina no encaminhamento registrado, não na resolução. Para a coorte de solicitações recebidas na janela, acompanhar até um corte de observação previamente definido e igual em duração para coortes comparadas. Não misturar solicitações recebidas com solicitações encerradas de outras coortes.

| Indicador | Definição | Critério ilustrativo |
| --- | --- | --- |
| Tempo mediano de classificação | Mediana dos minutos corridos entre recebimento da solicitação (evento E1, anterior ao registro T1 quando houver espera) e primeira classificação válida, entre solicitações classificadas até o corte | Linha de base fictícia 30 min; meta até 20 min |
| Reclassificação | Solicitações elegíveis com prazo completo de observação que exigiram ao menos uma correção de classificação dentro do prazo fixo após a primeira classificação / total de solicitações elegíveis com prazo completo de observação × 100 | Linha de base fictícia 2/100 = 2%; meta até 2% e até 5%, conforme ciclo BPM |
| Cobertura de classificação | Solicitações classificadas até o corte / solicitações recebidas na coorte × 100 | Não reduzir em relação à linha de base comparável |
| Integridade dos registros | Solicitações com campos e timestamps obrigatórios válidos / solicitações recebidas × 100 | Informar cobertura; dados insuficientes impedem aceite |

Definir prazo de observação de reclassificação e corte de classificação antes do piloto; ainda não foram estabelecidos no caso. Exibir numeradores, denominadores, contagens de pendentes, canceladas e registros inválidos. Para reclassificação, usar a mesma população elegível nos dois termos: primeira classificação válida na coorte e prazo integral transcorrido até o corte, com dados suficientes para verificar correções. Contar cada solicitação uma única vez. Casos com prazo incompleto ou observação insuficiente ficam fora de ambos os termos e são apresentados separadamente, inclusive correções já observadas nesses casos. Para tempo, usar timestamp de recebimento verificável; não substituir pelo registro quando ausente, reportando a ausência e a cobertura da medição. Denominador zero significa não calculável. Não excluir silenciosamente esperas por complementação; registrar duração e motivo, inclusive casos não classificados. A mediana dos casos classificados não representa os pendentes.

Exemplo aritmético exclusivamente ilustrativo: 100 solicitações elegíveis com observação completa, duas reclassificadas, taxa de 2%. Se houver mais dez casos com prazo incompleto, um deles já corrigido, a taxa elegível continua 2/100 = 2%; reportar separadamente 1/10 em observação, sem combinar as populações. Se a taxa elegível subir a 3%, a melhoria de tempo não satisfaz o critério de qualidade. Não há dados reais nem evidência de eficácia. Amostras pequenas e eventos raros exigem cautela; definir tamanho e duração adequados antes do piloto.

## Aceite

- [ ] Fichas versionadas e aprovadas pelo responsável do processo.
- [ ] Regras e fontes reproduzíveis, com dados mínimos e acesso autorizado.
- [ ] Coortes comparáveis e cobertura demonstrada.
- [ ] Metas de tempo e qualidade avaliadas conjuntamente.
- [ ] Lacunas de observação e incerteza registradas; sem aceite operacional enquanto faltarem dados.

Não publicar registros de clientes, identificadores pessoais ou dados internos. O exemplo é sintético. Referências metodológicas externas devem ser verificadas antes da publicação; esta ficha não reivindica conformidade normativa.
