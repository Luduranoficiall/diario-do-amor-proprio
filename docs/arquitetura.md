# Arquitetura do Diário do Amor-Próprio

## Preço

Eu defini o preço na pesquisa de mercado de 10 de dezembro de 2026 e mantenho o mesmo valor na página, no README e nos testes:

* Português: a partir de R$ 37.
* Inglês: from US$ 8.
* Espanhol: desde 6 €.

## Decisão central

Eu construí HTML, CSS e JavaScript puros, sem framework, sem fonte externa e sem chamada de rede. O produto precisa abrir rápido, funcionar como arquivo estático e continuar fácil de auditar, ainda mais por guardar anotação pessoal.

## Camadas

1. `assets/core.js` guarda os campos, as perguntas próprias, as validações e as métricas deste produto. Ele funciona no navegador e no Node, o que permite testar a mesma lógica que a tela usa.
2. `assets/app.js` guarda estado, eventos, renderização e persistência, e monta o formulário a partir da lista de campos do núcleo.
3. `index.html` guarda estrutura semântica, aviso de limite e preço.
4. `assets/styles.css` guarda responsividade, foco visível e impressão.

## Modelo de dados

Cada registro guarda identificador e estes campos: data, pergunta, resposta, gesto, limite, qualidade, necessidade, minutos, descanso.

Eu não criei campo de diagnóstico, nota de saúde, classificação de pessoa nem promessa de resultado. Essa ausência é decisão de produto, e o aviso na tela diz o limite em palavras claras.

## Regras

* Campo obrigatório vazio não salva, e a mensagem nomeia o campo.
* A data precisa existir no calendário.
* Número respeita faixa e, quando a contagem é inteira, precisa ser inteiro.
* Opção de lista fechada fora da lista é recusada, o que protege dado antigo ou editado à mão.
* A semana começa na segunda e termina no domingo, quando a métrica usa semana.
* A sugestão do dia, quando o produto tem perguntas, sai da data por cálculo simples, sem sorteio e sem rede, e a pessoa pode editar ou ignorar.

## Segurança

A página declara Content Security Policy restritiva em meta. Todo texto da pessoa passa por escape de HTML antes da renderização. O CSV usa aspas, dobra aspas internas e neutraliza campo iniciado por sinal de fórmula. Não há `eval`, script externo ou envio de dados.

A CSP em meta não substitui cabeçalhos do servidor em uma publicação futura. Eu registro esse limite para a etapa de publicação. O localStorage não é cofre: quem usa o mesmo aparelho e o mesmo navegador pode ler os registros.

## Acessibilidade e responsividade

Eu usei rótulo em cada campo, link para pular ao conteúdo, foco visível, mensagens com `aria-live`, contraste forte e uma coluna no celular. Os cartões quebram texto longo para evitar sobreposição.

## Persistência

A chave `luduran.diario-amor-proprio.v1` guarda a lista de registros no localStorage. A leitura inválida volta para lista vazia sem quebrar a página. Não há sincronização entre aparelhos.

## Testes

`tests/test.js` usa apenas o módulo `assert` do Node e prova validação, datas, métricas próprias, busca, ordenação, escape e CSV. A conferência visual e de teclado continua necessária antes de qualquer publicação.
