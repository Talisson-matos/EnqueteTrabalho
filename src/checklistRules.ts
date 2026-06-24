import type { ChecklistSection, FormData, TipoOperacao, UF } from "./types";

let contadorId = 0;
function novoId(): string {
  contadorId += 1;
  return `item-${contadorId}-${Date.now()}`;
}

function item(texto: string) {
  return { id: novoId(), texto, concluido: false };
}

/**
 * Itens de tributação de ICMS que entram DENTRO do bloco CTe,
 * antes dos itens específicos do Tipo de Operação.
 */
function gerarItensTributacaoICMS(form: FormData): ReturnType<typeof item>[] {
  const itens: ReturnType<typeof item>[] = [];

  const {
    estadoFilial,
    estadoRemetente,
    estadoDestinatario,
    estadoTomadorFrete,
    substituicaoTributaria,
  } = form;

  if (!estadoFilial || !estadoRemetente || !estadoDestinatario || !estadoTomadorFrete) {
    return itens;
  }

  const parIgual = (a: UF, b: UF, uf: UF) => a === uf && b === uf;
  const remetenteDestinatarioIsento =
    parIgual(estadoRemetente, estadoDestinatario, "GO") ||
    parIgual(estadoRemetente, estadoDestinatario, "PE") ||
    parIgual(estadoRemetente, estadoDestinatario, "MG");

  const remetenteFilialETomadorMG =
    estadoRemetente === "MG" && estadoTomadorFrete === "MG";

  // 1) Substituição Tributária -> Isenção de ICMS
  if (substituicaoTributaria) {
    itens.push(item("Isenção de ICMS"));
  }

  // 2) Remetente == Filial, e não se aplica nenhuma das isenções específicas
  //    (rem=MG+tomador=MG, ou rem/dest GOxGO, PExPE, MGxMG) -> Guia de ICMS para final do mês
  const condicaoGuiaFinalMes =
    estadoRemetente === estadoFilial &&
    !remetenteFilialETomadorMG &&
    !remetenteDestinatarioIsento;

  if (condicaoGuiaFinalMes) {
    itens.push(item("Guia de ICMS para final do mês"));
  }

  // 3) Remetente x Destinatário = GOxGO, PExPE ou MGxMG -> Isenção de ICMS
  if (remetenteDestinatarioIsento) {
    itens.push(item("Isenção de ICMS"));
  }

  // 4) Remetente MG e Tomador do frete MG -> Isenção de ICMS
  //    (evita duplicar o item caso a regra anterior já tenha adicionado a isenção)
  if (remetenteFilialETomadorMG && !remetenteDestinatarioIsento) {
    itens.push(item("Isenção de ICMS"));
  }

  // 5) Remetente diferente da Filial, e nenhuma das regras anteriores se aplicou
  //    -> observações de guia no CTe + pagamento antecipado + duplicata
  const algumaRegraAnteriorAplicada =
    substituicaoTributaria ||
    condicaoGuiaFinalMes ||
    remetenteDestinatarioIsento ||
    remetenteFilialETomadorMG;

  if (estadoRemetente !== estadoFilial && !algumaRegraAnteriorAplicada) {
    itens.push(item("Acrescentar observações de guia no CTe"));
    itens.push(item("Pagamento antecipado de guia de ICMS"));
    itens.push(item("Duplicata de pagamento de guia"));
  }

  return itens;
}

/** Itens específicos de cada Tipo de Operação. */
function gerarItensTipoOperacao(tipoOperacao: TipoOperacao | ""): ReturnType<typeof item>[] {
  switch (tipoOperacao) {
    case "Unidocs":
      return [item("Fazer importação")];

    case "Heineken":
      return [item("Fazer importação"), item("Conferir espelho de frete")];

    case "Nestlé":
      return [
        item("Adicionar nº de pedido B100 na observação"),
        item("Adicionar peso bruto na observação"),
        item("Adicionar nota de paletes na observação"),
        item("Gerar monitoramento"),
        item("Enviar documentações ao e-mail da unidade"),
      ];

    case "Café LDC":
      return [
        item("Verificar valor para efeito seguro em portal LDC"),
        item("Verificar informações de nota e planilha em portal LDC"),
        item("Adicionar nº pedido em observação e valor para efeito seguro da nota"),
      ];

    case "Café Três Corações":
      return [
        item("Adicionar nº pedido em observação e valor para efeito seguro da nota"),
        item("Gerar monitoramento na Trafeguss"),
      ];

    case "Café Varginha":
      return [item("Adicionar nº pedido em observação e valor para efeito seguro da nota")];

    case "Café Uberlândia":
      return [item("Adicionar nº pedido em observação e valor para efeito seguro da nota")];

    case "Sygenta":
      return [
        item("Adicionar observação final da planilha"),
        item("Considerar peso líquido"),
        item("Gerar SM"),
      ];

    case "Arcelormittal":
      return [
        item("Gerar CTes conforme nº de notas do custo"),
        item("Valor de peso e frete conforme custo"),
      ];

    case "Gerdau":
      return [item("Adicionar nº pedido em observação")];

    case "Jolaz":
      return [
        item("Verificar ANTT do cavalo"),
        item("Se for Samid: gerar pedágio e contrato pela Jolaz"),
      ];

    case "Garrafa de Insumos":
    default:
      return [];
  }
}

/**
 * Monta o checklist completo, seguindo a ordem:
 * CTe (contendo Tributação de ICMS + Tipo de Operação) -> MDFe -> demais
 * etapas específicas do Tipo de Carreteiro.
 */
export function gerarChecklist(form: FormData): ChecklistSection[] {
  const secoes: ChecklistSection[] = [];

  const itensTributacao = gerarItensTributacaoICMS(form);
  const itensOperacao = gerarItensTipoOperacao(form.tipoOperacao);

  // Bloco CTe: tributação de ICMS + tarefas do tipo de operação, nessa ordem.
  const itensCTe = [item("Emitir CTe"), ...itensTributacao, ...itensOperacao];
  secoes.push({ id: "cte", titulo: "CTe", itens: itensCTe });

  // MDFe é comum a todos os tipos de carreteiro.
  secoes.push({ id: "mdfe", titulo: "MDFe", itens: [item("Emitir MDFe")] });

  const itensFinais: ReturnType<typeof item>[] = [];

  // Operações cujo "Gerar monitoramento" já é tratado dentro das tarefas
  // específicas do Tipo de Operação (bloco CTe), para não duplicar a tarefa.
  const monitoramentoJaTratadoNaOperacao =
    form.tipoOperacao === "Garrafa de Insumos" ||
    form.tipoOperacao === "Nestlé" ||
    form.tipoOperacao === "Café Três Corações";

  if (form.tipoCarreteiro === "Frota") {
    if (form.temPedagioCliente) {
      itensFinais.push(item("Atrelar pedágio de cliente no MDFe"));
    }
    if (!monitoramentoJaTratadoNaOperacao) {
      itensFinais.push(item("Gerar monitoramento"));
    }
    itensFinais.push(item("Liberar documentações"));
  }

  if (form.tipoCarreteiro === "Terceiro") {
    if (!form.temPedagioCliente) {
      itensFinais.push(item("Gerar vale pedágio"));
    }
    itensFinais.push(item("Contrato"));
    if (!monitoramentoJaTratadoNaOperacao) {
      itensFinais.push(item("Gerar monitoramento"));
    }
    itensFinais.push(item("Liberar documentações"));
    itensFinais.push(item("Liberar adiantamento"));
  }

  if (form.tipoCarreteiro === "Agregado") {
    if (!form.temPedagioCliente) {
      itensFinais.push(item("Gerar vale pedágio"));
    }
    itensFinais.push(item("Contrato"));
    itensFinais.push(item("Conferir frete agregado no site"));
    itensFinais.push(item("Liberar adiantamento"));
    if (!monitoramentoJaTratadoNaOperacao) {
      itensFinais.push(item("Gerar monitoramento"));
    }
    itensFinais.push(item("Liberar documentações"));
  }

  if (itensFinais.length > 0) {
    secoes.push({
      id: "etapas-finais",
      titulo: "Etapas Finais",
      itens: itensFinais,
    });
  }

  return secoes;
}
