var FD={};
FD["cascata"]=[
"Recolhem-se e documentam-se os requisitos com o cliente e os utilizadores. | Acesso aos interessados, tempo para entrevistas e um responsável que valide os requisitos. | Especificação de requisitos aprovada (linha de base).",
"Traduzem-se os requisitos numa arquitetura e num desenho detalhado. | Requisitos aprovados e pessoas com competência técnica de desenho. | Documento de desenho e arquitetura revisto.",
"Constrói-se o produto de acordo com o desenho. | Desenho aprovado, equipa, ferramentas e ambiente de trabalho. | Produto ou componentes construídos.",
"Testa-se e verifica-se o produto contra os requisitos. | Plano e casos de teste, ambiente de teste e critérios de aceitação. | Relatório de testes e aceitação formal.",
"Entrega-se, forma-se quem vai usar e corrige-se o que surgir depois. | Documentação, formação, canal de suporte e orçamento de manutenção. | Produto em operação com plano de manutenção."
];
FD["v-model"]=[
"Levantam-se os requisitos e planeia-se já o teste de aceitação que os vai validar. | Cliente disponível e critérios de aceitação mensuráveis. | Requisitos e plano de teste de aceitação.",
"Desenha-se o sistema e planeia-se o teste de sistema correspondente. | Requisitos aprovados e arquitetos do sistema. | Desenho do sistema e plano de teste de sistema.",
"Detalha-se o desenho dos módulos e planeia-se o teste de integração. | Desenho do sistema aprovado e interfaces definidas. | Desenho detalhado e plano de integração.",
"Programa-se e executam-se os testes unitários, subindo depois pelos níveis de teste. | Ambiente de desenvolvimento, casos de teste e rastreabilidade entre requisitos e testes. | Código testado e evidência de cada nível de verificação e validação."
];
FD["pmbok"]=[
"Autoriza-se o projeto e identificam-se os interessados. | Caso de negócio, patrocinador e objetivos gerais. | Termo de abertura e registo de interessados.",
"Definem-se âmbito, cronograma, custos, qualidade, riscos e comunicação. | Termo de abertura, requisitos e especialistas para estimar. | Plano de gestão do projeto e linha de base.",
"Realiza-se o trabalho e gerem-se equipa, comunicação e fornecedores. | Plano aprovado, equipa, recursos e orçamento. | Entregas e dados de desempenho do trabalho.",
"Acompanha-se o desempenho face ao plano e gerem-se alterações. | Indicadores, relatórios periódicos e processo de controlo de alterações. | Relatórios de progresso e alterações aprovadas.",
"Fecha-se o projeto, obtém-se a aceitação e regista-se o que se aprendeu. | Entregas aceites, contratos a encerrar e disponibilidade da equipa. | Aceitação final e lições aprendidas."
];
FD["prince2"]=[
"Verifica-se se o projeto vale a pena e escolhe-se a equipa de gestão. | Mandato do projeto e um executivo (patrocinador). | Ideia do projeto e equipa de gestão nomeada.",
"A direção autoriza cada etapa e decide nos pontos de controlo. | Comissão de projeto com autoridade e relatórios de etapa. | Autorizações de etapa e decisões da direção.",
"Prepara-se a justificação do projeto e o plano global. | Business case, análise de riscos e abordagem de qualidade. | Documento de iniciação do projeto.",
"O gestor acompanha o trabalho, os riscos e as tolerâncias em cada etapa. | Plano da etapa e registos de riscos e questões. | Relatórios de ponto de situação e exceções comunicadas.",
"Distribuem-se pacotes de trabalho às equipas e recebem-se as entregas. | Pacotes de trabalho com âmbito, prazos e critérios de qualidade. | Produtos entregues e aceites.",
"Avalia-se a etapa e planeia-se a seguinte, confirmando o business case. | Resultados da etapa e plano atualizado. | Plano da etapa seguinte e decisão de continuar.",
"Fecha-se o projeto de forma ordenada e entrega-se à operação. | Produtos aceites e lista de recomendações pós-projeto. | Relatório final e lições aprendidas."
];
FD["pm2"]=[
"Define-se o problema, os objetivos e a justificação, e nomeia-se o patrocinador. | Necessidade clara e uma pessoa que decida. | Termo de abertura e equipa inicial.",
"Detalham-se âmbito, atividades, recursos, riscos e comunicação. | Termo de abertura e especialistas para estimar. | Plano de projeto e cronograma.",
"Executa-se o plano, coordenam-se as equipas e produzem-se as entregas. | Plano aprovado, recursos e canais de comunicação. | Entregas e relatórios de progresso.",
"Valida-se a aceitação final, passa-se à operação e registam-se as lições. | Entregas concluídas e pessoas que as vão receber. | Aceitação, entrega formal e relatório final. A monitorização e o controlo decorrem ao longo de todas as fases."
];
FD["cpm-pert"]=[
"Decompõe-se o trabalho em atividades concretas. | Estrutura de decomposição do trabalho e quem conhece as tarefas. | Lista de atividades.",
"Identifica-se o que tem de acabar antes de cada atividade começar. | Conhecimento técnico da sequência do trabalho. | Diagrama de rede com dependências.",
"Estimam-se as durações, com três valores no PERT (otimista, provável, pessimista). | Dados históricos e opinião de especialistas. | Durações por atividade.",
"Calcula-se a sequência mais longa, que define a duração mínima do projeto. | Diagrama de rede e durações. | Caminho crítico e folgas das restantes atividades.",
"Acompanha-se a folga e atua-se quando uma atividade crítica derrapa. | Registo do progresso real e reuniões de acompanhamento. | Cronograma atualizado e ações corretivas."
];
FD["critical-chain"]=[
"Estimam-se as tarefas sem margens escondidas de segurança. | Equipa disposta a dar estimativas realistas. | Durações enxutas por tarefa.",
"Resolvem-se conflitos de pessoas e recursos partilhados. | Mapa de disponibilidade de recursos. | Plano sem sobrecargas de recursos.",
"Identifica-se a sequência mais longa, incluindo dependências de recursos. | Plano com recursos nivelados. | Corrente crítica.",
"Acrescentam-se reservas de tempo (buffers) no fim da corrente e nas ligações. | Regra para dimensionar buffers. | Buffer de projeto e buffers de ligação.",
"Acompanha-se o consumo dos buffers e intervém-se conforme a zona (verde, amarela, vermelha). | Registo semanal do consumo de buffer. | Decisões de ação baseadas no consumo de buffer."
];
FD["stage-gate"]=[
"Fazem-se explorações rápidas e baratas para ver se a ideia tem potencial. | Conhecimento de mercado e uma equipa pequena. | Ideia avaliada e decisão para a porta seguinte.",
"Estuda-se o mercado, a tecnologia e a viabilidade preliminar. | Dados de mercado e acesso a clientes. | Âmbito do produto e análise preliminar.",
"Constrói-se o caso de negócio: produto, custos, receitas e riscos. | Estimativas financeiras e plano de projeto. | Business case e plano de desenvolvimento.",
"Desenha-se e desenvolve-se o produto em ciclos, com revisão regular. | Equipa multifuncional e orçamento aprovado. | Produto ou protótipo avançado.",
"Testa-se com clientes e em condições reais, e valida-se o negócio. | Utilizadores de teste e critérios de sucesso. | Resultados dos testes e decisão de lançar.",
"Lança-se no mercado e acompanha-se o desempenho inicial. | Plano de produção, comercialização e suporte. | Produto lançado e revisão pós-lançamento."
];
FD["marco-logico"]=[
"Identifica-se o problema central e as suas causas e efeitos, com os interessados. | Participação dos afetados e dados sobre a situação. | Árvore de problemas.",
"Transforma-se a árvore de problemas em objetivos desejados e possíveis. | Árvore de problemas validada. | Árvore de objetivos.",
"Escolhe-se o conjunto de ações que melhor responde, com critérios explícitos. | Critérios de seleção (custo, viabilidade, impacto). | Estratégia escolhida.",
"Organiza-se a lógica da intervenção: objetivo geral, objetivo específico, resultados e atividades. | Estratégia clara e conhecimento do contexto. | Matriz do marco lógico (quadro de 4 por 4).",
"Definem-se indicadores, meios de verificação e pressupostos de risco. | Fontes de dados e capacidade de monitorização. | Indicadores e plano de monitorização."
];
FD["teoria-mudanca"]=[
"Define-se com precisão a mudança de longo prazo que se quer alcançar. | Conhecimento do problema e participação de quem é afetado. | Declaração do impacto desejado.",
"Parte-se do impacto e descobrem-se, para trás, as condições necessárias. | Quadro de pensamento sobre causas e condições. | Mapa de resultados encadeados.",
"Escrevem-se os pressupostos que ligam cada passo ao seguinte. | Evidência existente e conhecimento do contexto. | Lista de pressupostos a testar.",
"Escolhem-se indicadores para cada resultado e para os pressupostos mais críticos. | Fontes de dados e meios de medição. | Quadro de indicadores.",
"Revê-se a teoria com a evidência recolhida e ajusta-se. | Dados de monitorização e momentos de reflexão. | Teoria de mudança revista."
];
