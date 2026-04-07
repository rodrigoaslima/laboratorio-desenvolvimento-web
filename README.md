# Laboratorio de Desenvolvimento Web

Repositorio da disciplina para organizar os projetos desenvolvidos ao longo da materia.

## Estrutura

Atualmente o repositorio possui:

- `revisao-avaliacao`: projeto React + TypeScript + Vite com Redux Toolkit

Novos trabalhos da materia podem ser adicionados depois em pastas separadas, no mesmo nivel de `revisao-avaliacao`.

## O que precisa instalar

Para rodar o projeto atual, voce precisa ter instalado:

- `Git`
- `Bun` 1.3 ou superior

Se preferir, tambem e recomendavel ter `Node.js` 20 ou superior instalado no ambiente.

## Como clonar

```bash
git clone https://github.com/rodrigoaslima/laboratorio-desenvolvimento-web.git
cd laboratorio-desenvolvimento-web
```

## Como rodar o projeto atual

Entre na pasta do projeto:

```bash
cd revisao-avaliacao
```

Instale as dependencias:

```bash
bun install
```

Inicie o servidor de desenvolvimento:

```bash
bun dev
```

Depois disso, abra no navegador o endereco mostrado no terminal, normalmente:

```bash
http://localhost:5173
```

## Scripts uteis

Dentro da pasta `revisao-avaliacao`, voce pode usar:

- `bun dev`: inicia o projeto em modo desenvolvimento
- `bun run build`: gera a versao de producao
- `bun run lint`: verifica o codigo com ESLint

## Projeto atual

O projeto `revisao-avaliacao` e um painel simples com:

- gerenciamento global de estado com Redux Toolkit
- cadastro e listagem de usuarios
- cadastro e filtro de habitos
- interface web feita com React e Vite
