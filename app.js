"use strict";
const form=document.getElementById('diagnostico-form'),output=document.getElementById('diagnostico-resultado');
const actions=['Pactue o dono e os limites de início e fim.', 'Valide o mapa As-Is com os executores e registre exceções.', 'Defina fonte, responsável e período; registre a linha de base.', 'Observe filas e devoluções; diferencie causa de hipótese.'];
form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const gaps=actions.flatMap((action,i)=>{const value=document.getElementById('q'+i).value;return value==='sim'?[]:[(value==='incerto'?'Informação a levantar: ':'Lacuna observada: ')+action];});output.textContent=gaps.length?gaps.join('\n'):'Fundamentos declarados presentes. Confirme as evidências, delimite um piloto e acompanhe qualidade e desempenho. Este diagnóstico não certifica maturidade.';});
form.addEventListener('reset',()=>{output.textContent='Responda às perguntas para gerar os próximos passos.';});
