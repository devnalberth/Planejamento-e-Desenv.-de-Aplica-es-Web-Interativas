# Planejamento e Desenvolvimento de Aplicações Web Interativas

Projeto prático da disciplina **DGT2820** com três experiências em JavaScript puro e Vue.js:

1. **Ordenando Valores**: demonstração de algoritmos (Bubble, Selection e Quick Sort) com manipulação do DOM.
2. **Catálogo de Receitas**: cards dinâmicos renderizados via JSON, utilizando Bootstrap e efeitos de glassmorphism.
3. **Usuários REST com Vue**: consumo da API [ReqRes](https://reqres.in) com filtro, estados de carregamento e tratamento de erros.

## Estrutura

```
exemplosjs/
├── ordenando.html
└── ordenando.js
receitas.html
usuarios.html
styles.css
```

## Como executar

Todas as páginas são estáticas. Basta abrir os arquivos diretamente no navegador:

```bash
open exemplosjs/ordenando.html
open receitas.html
open usuarios.html
```

> **Nota:** `usuarios.html` depende da internet para buscar os dados e envia o header `x-api-key: reqres-free-v1` conforme exigido pelo serviço.

## Destaques de UX

- Paleta consistente, tipografia Inter e componentes reutilizáveis definidos em `styles.css`.
- Estados visuais claros (contadores, badges ativos, mensagens de vazio e skeletons de carregamento).
- Acessibilidade cuidada com `aria-live`, foco guiado e textos auxiliares.
- Código organizado com funções puras e uso de `map`/`reduce`, conforme solicitado no enunciado.

Sinta-se à vontade para clonar o repositório, personalizar os dados e evoluir as interfaces! :rocket:
