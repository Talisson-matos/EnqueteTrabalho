import type { ChecklistSection, FormData } from "./types";

function dataHoraFormatada(): string {
  const agora = new Date();
  return agora.toLocaleString("pt-BR");
}

/** Monta o conteúdo textual do relatório a partir do formulário e do checklist. */
export function montarRelatorio(form: FormData, secoes: ChecklistSection[]): string {
  const linhas: string[] = [];

  linhas.push("RELATÓRIO DE CHECKLIST DE OPERAÇÃO DE FRETE");
  linhas.push(`Gerado em: ${dataHoraFormatada()}`);
  linhas.push("");
  linhas.push("DADOS DA OPERAÇÃO");
  linhas.push("-".repeat(40));
  linhas.push(`Tipo de carreteiro: ${form.tipoCarreteiro}`);
  linhas.push(`Tipo de operação: ${form.tipoOperacao}`);
  linhas.push(`Estado da filial: ${form.estadoFilial}`);
  linhas.push(`Estado do remetente: ${form.estadoRemetente}`);
  linhas.push(`Estado do destinatário: ${form.estadoDestinatario}`);
  linhas.push(`Estado do tomador do frete: ${form.estadoTomadorFrete}`);
  linhas.push(`Substituição tributária: ${form.substituicaoTributaria ? "Sim" : "Não"}`);
  linhas.push(`Pedágio de cliente: ${form.temPedagioCliente ? "Sim" : "Não"}`);
  linhas.push("");
  linhas.push("CHECKLIST");
  linhas.push("-".repeat(40));

  let totalItens = 0;
  let totalConcluidos = 0;

  secoes.forEach((secao) => {
    linhas.push("");
    linhas.push(secao.titulo.toUpperCase());
    secao.itens.forEach((it) => {
      totalItens += 1;
      if (it.concluido) totalConcluidos += 1;
      const marca = it.concluido ? "[X]" : "[ ]";
      linhas.push(`  ${marca} ${it.texto}`);
    });
  });

  linhas.push("");
  linhas.push("-".repeat(40));
  linhas.push(`Total: ${totalConcluidos} de ${totalItens} tarefas concluídas.`);
  linhas.push("");

  return linhas.join("\n");
}

/** Dispara o download de um arquivo .txt no navegador com o conteúdo informado. */
export function baixarRelatorioTxt(conteudo: string, nomeArquivo: string): void {
  const blob = new Blob([conteudo], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = nomeArquivo;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
