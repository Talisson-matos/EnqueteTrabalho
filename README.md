# Checklist de Operação de Frete

Ferramenta simples e rápida para gerar, em poucos cliques, o checklist de
tarefas de uma operação de frete (Frota, Terceiro ou Agregado), de acordo
com a tributação de ICMS e o tipo de operação selecionados.

## Como rodar o projeto

Pré-requisito: ter o [Node.js](https://nodejs.org/) instalado (versão 18 ou
superior).

1. Abra um terminal dentro desta pasta.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o projeto em modo de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra no navegador o endereço que aparecer no terminal
   (geralmente `http://localhost:5173`).

## Gerar uma versão de produção

Caso queira gerar os arquivos finais (HTML/CSS/JS) para hospedar em algum
servidor:

```bash
npm run build
```

Os arquivos prontos ficarão na pasta `dist`.

## Como usar

1. Preencha o formulário inicial: tipo de carreteiro, estados envolvidos na
   operação, se há substituição tributária, se há pedágio de cliente e o
   tipo de operação.
2. Clique em **Gerar Checklist**. Um modal será aberto com todas as tarefas
   da operação, já organizadas na ordem correta (CTe, com a tributação de
   ICMS e as tarefas do tipo de operação embutidas, depois MDFe e as etapas
   finais).
3. Clique em cada tarefa para marcá-la como concluída (fica verde). Clique
   novamente para desmarcar, caso tenha clicado por engano.
4. Use o botão **Gerar Relatório (.txt)** para baixar um arquivo de texto
   com todas as tarefas da operação e o status de cada uma.
5. Use o botão **Nova Operação** para reiniciar o formulário e começar uma
   nova consulta, sem precisar recarregar a página.

## Estrutura do projeto

```
src/
  types.ts              -> Tipos TypeScript usados em todo o app
  constants.ts           -> Lista de estados e tipos de operação
  checklistRules.ts       -> Lógica/regras de geração do checklist
  relatorio.ts            -> Geração e download do relatório .txt
  App.tsx / App.css       -> Componente raiz da aplicação
  index.css               -> Estilos globais (paleta e base)
  main.tsx                -> Ponto de entrada do React
  components/
    FormularioInicial.tsx/.css -> Formulário inicial
    ModalChecklist.tsx/.css    -> Modal com o checklist gerado
```
