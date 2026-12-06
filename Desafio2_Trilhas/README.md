# Formulário de inscrição

Projeto front-end em HTML, CSS e JavaScript puro. A interface combina um formulário convencional e profissional com uma direção visual editorial: tipografia serifada de destaque, contraste entre carvão, vinho e dourado envelhecido, texturas discretas e animações ambientes no fundo.

## Como executar
1. Extraia o ZIP.
2. Abra `index.html` em um navegador atualizado.
3. Não é necessário instalar dependências nem iniciar servidor.

## Estrutura
- `index.html` — estrutura semântica do formulário.
- `style.css` — identidade visual, animações de fundo e responsividade.
- `script.js` — máscaras e validações.

## Campos e validações
O formulário contém nome completo, data de nascimento, CPF, sexo, e-mail, telefone e aceite da Política de Privacidade. A validação JavaScript é aplicada aos quatro campos exigidos:
- Data de nascimento: verifica se a data existe e impede datas futuras.
- CPF: verifica os dígitos e calcula os verificadores.
- E-mail: verifica o formato.
- Telefone: exige 10 ou 11 dígitos, incluindo DDD.

As mensagens aparecem abaixo dos campos. CPF e telefone recebem máscaras durante a digitação.

## Direção visual e responsividade
A interface não utiliza cobra, logotipo ou imagens de artista. A inspiração estética é interpretada de forma sutil por meio de tipografia editorial, serifas expressivas, paleta carvão/vinho/dourado, textura de impressão e movimentos lentos de luz e partículas. O formulário continua convencional, legível e apropriado para um contexto profissional.

O layout adapta-se a telas a partir de 320 px, celulares, tablets e desktops. Em telas estreitas, os painéis empilham-se e os campos passam para uma única coluna. As animações respeitam a preferência `prefers-reduced-motion`.

## Observação
A validação ocorre no navegador. A mensagem de sucesso confirma a validação dos campos, mas não envia nem armazena dados em servidor. As fontes externas são carregadas pelo Google Fonts; sem internet, serão usadas fontes alternativas locais.
