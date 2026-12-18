# Metodologias: guias interativos de escolha

Dois guias em HTML, sem dependências (basta abrir o `index.html` no navegador), para ajudar a escolher e a usar metodologias.

| Pasta | Guia | Conteúdo |
|---|---|---|
| `projeto-investigacao/` | Metodologias de projeto e de investigação | 66 fichas em 10 famílias (gestão preditiva e ágil, design, ideação, melhoria, educação, investigação científica, revisões de literatura, planeamento de impacto). Guia de perguntas em 3 modos (gestão de projeto, método científico, gerar ideias), comparação, referências APA 7 e, em cada ficha, as fases clicáveis com o que se faz, o que é necessário e o resultado a obter. |
| `ensino-aprendizagem/` | Metodologias de ensino-aprendizagem | 40 fichas em 9 famílias, incluindo ensino a distância, e-learning, síncrono e assíncrono. Guia de 7 perguntas, percurso sugerido para a unidade curricular, comparação e referências APA 7. |

## Como usar
Abrir `projeto-investigacao/index.html` ou `ensino-aprendizagem/index.html` no navegador. Os dois guias ligam-se entre si pelo cabeçalho (ligação relativa).

## Como editar
- Os dados de cada guia estão no `index.html`, no bloco `<script>`.
- `projeto-investigacao/fases/*.js` guarda o detalhe das fases por família (cópia de trabalho). O `index.html` já os contém embutidos; ao alterar, atualize os dois.

## Estado e limites
- As pontuações do guia de perguntas são uma proposta, ainda não validada com especialistas.
- A maioria das referências foi escrita sem confirmação fonte a fonte. Confirme DOI, páginas e edição antes de citar.
- O detalhe das fases é uma síntese. Nos métodos com guia oficial (Scrum, PMBOK, PRINCE2, PM²), confirme os termos oficiais.

## Antes de tornar o repositório público
1. Confirmar as referências APA (DOI e páginas).
2. Indicar de forma clara que a pontuação das perguntas é uma proposta (ideal: validar com especialistas).
3. Separar os dados (JSON) do código, para aceitar contribuições.
4. Escolher a licença (sugestão: MIT para o código e CC BY-SA 4.0 para o conteúdo) e acrescentar o ficheiro `LICENSE`.
5. Publicar em GitHub Pages, juntar README em inglês e depositar no Zenodo para obter um DOI.
