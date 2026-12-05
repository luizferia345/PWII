# PWII

Exercícios e projetos de programação web: fundamentos de PHP, um formulário de contato e o site da **G.T - Cursos**, uma escola fictícia de cursos online.

## Estrutura

| Pasta | Conteúdo |
|---|---|
| [`php_aulas/`](php_aulas/) | Exemplos e exercícios de PHP, organizados por tema |
| [`Formulario_contato/`](Formulario_contato/) | Formulário de contato em PHP com validação no servidor (em ajuste) |
| [`site/`](site/) | Site da G.T - Cursos em HTML, CSS e JavaScript |

### `php_aulas/`

| Pasta | Temas |
|---|---|
| `1_Intro/` | Primeiro script, `echo` e `phpinfo()` |
| `2_Conceitos_basicos/` | Case sensitive, instruções, espaços em branco, comentários e palavras reservadas |
| `3_Tipos_de_dados/` | Inteiros, floats, strings, booleanos e arrays |
| `4_Variaveis/` | Criação, variável de variável, referência e escopos (local, global, static e parâmetro) |
| `Objetos/` e `php 18-11/` | Introdução a classes, objetos, propriedades e métodos |
| `cookies/` | Login com MySQL e cookies |

## Site G.T - Cursos

**Acesso online (GitHub Pages):** https://luizferia345.github.io/PWII/

Páginas: início, catálogo de cursos, professores, contatos e login/área do aluno.

- Catálogo com busca, filtros por categoria e nível, ordenação e favoritos
- Cadastro, login, matrícula e acompanhamento de progresso
- Formulário de contato com validação, newsletter e perguntas frequentes

Não há back-end: os dados ficam no `localStorage`/`sessionStorage` do navegador. A autenticação é apenas uma simulação para estudo e não deve ser usada em produção.

**Conta de demonstração:** `aluno@gtcursos.com.br` / `123456`

## Como executar

Clone o repositório:

```bash
git clone https://github.com/luizferia345/PWII.git
cd PWII
```

**Site:** abra `site/index.html` no navegador.

**PHP:** com o PHP instalado, inicie o servidor embutido na raiz do projeto:

```bash
php -S localhost:8000
```

Depois acesse, por exemplo, `http://localhost:8000/php_aulas/1_Intro/index.php`.

Também é possível usar XAMPP ou similar, copiando o projeto para a pasta `htdocs`.

### Exemplo de cookies

Requer MySQL e a extensão `mysqli`:

1. Crie um banco chamado `cookies` com uma tabela `usuarios` contendo as colunas `email` e `senha`.
2. Ajuste usuário e senha do banco em `php_aulas/cookies/conecta_mysql.inc`.
3. Acesse `php_aulas/cookies/login.html` pelo servidor PHP.

## Status

Repositório de estudos, em desenvolvimento. Pendências conhecidas:

- [ ] Corrigir erros no formulário de contato em PHP
- [ ] Corrigir erro de sintaxe em `cookies/valida_cookies.inc`
- [ ] Corrigir o nome da classe em `Objetos/Ex01_obejetos.php`
- [ ] Preencher o script `cookies/createbd.mysql`
- [ ] Completar os exercícios que ainda estão vazios

## Autor

[Luiz](https://github.com/luizferia345), estudante de Desenvolvimento de Sistemas.
